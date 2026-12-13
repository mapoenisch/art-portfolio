import argparse
import io
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageOps


SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"}


def order_points(pts: np.ndarray) -> np.ndarray:
    """Sortiert 4 Eckpunkte in die Reihenfolge: oben-links, oben-rechts, unten-rechts, unten-links."""
    rect = np.zeros((4, 2), dtype="float32")
    s = pts.sum(axis=1)
    rect[0] = pts[np.argmin(s)]
    rect[2] = pts[np.argmax(s)]

    diff = np.diff(pts, axis=1)
    rect[1] = pts[np.argmin(diff)]
    rect[3] = pts[np.argmax(diff)]
    return rect


def expand_points(pts: np.ndarray, padding_ratio: float, img_shape: tuple[int, int]) -> np.ndarray:
    """Erweitert die 4 Eckpunkte um einen prozentualen Außenrand (z. B. für Büttenränder)."""
    if padding_ratio <= 0:
        return pts

    h, w = img_shape[:2]
    center = pts.mean(axis=0)
    expanded = center + (pts - center) * (1.0 + padding_ratio * 2.0)

    # Auf Bildgrenzen beschränken
    expanded[:, 0] = np.clip(expanded[:, 0], 0, w - 1)
    expanded[:, 1] = np.clip(expanded[:, 1], 0, h - 1)
    return expanded.astype("float32")


def detect_artwork_corners(image_bgr: np.ndarray) -> np.ndarray | None:
    """Erkennt die 4 Ecken des Kunstwerks vor dem Hintergrund."""
    orig_h, orig_w = image_bgr.shape[:2]
    detect_max_dim = 1000
    scale = min(1.0, detect_max_dim / max(orig_h, orig_w))

    resized = cv2.resize(
        image_bgr,
        (int(orig_w * scale), int(orig_h * scale)),
        interpolation=cv2.INTER_AREA,
    )

    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)

    # Kanten erkennen und Lücken schließen
    edges = cv2.Canny(blurred, 30, 120)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 5))
    closed = cv2.morphologyEx(edges, cv2.MORPH_CLOSE, kernel, iterations=2)

    contours, _ = cv2.findContours(closed, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return None

    contours = sorted(contours, key=cv2.contourArea, reverse=True)
    min_area = (resized.shape[0] * resized.shape[1]) * 0.10  # Mindestens 10 % der Bildfläche

    for cnt in contours[:5]:
        if cv2.contourArea(cnt) < min_area:
            continue

        peri = cv2.arcLength(cnt, True)
        approx = cv2.approxPolyDP(cnt, 0.02 * peri, True)
        if len(approx) == 4:
            pts = approx.reshape(4, 2).astype("float32") / scale
            return order_points(pts)

    # Fallback: minimal umschließendes Rechteck der größten Kontur
    largest = contours[0]
    if cv2.contourArea(largest) >= min_area:
        rect = cv2.minAreaRect(largest)
        box = cv2.boxPoints(rect).astype("float32") / scale
        return order_points(box)

    return None


def perspective_warp(image_bgr: np.ndarray, padding_ratio: float = 0.02) -> tuple[np.ndarray, bool]:
    """Führt die Perspektivkorrektur durch. Gibt (Bild, Erfolg) zurück."""
    corners = detect_artwork_corners(image_bgr)
    if corners is None:
        return image_bgr, False

    corners = expand_points(corners, padding_ratio, image_bgr.shape)
    tl, tr, br, bl = corners

    width_top = np.linalg.norm(tr - tl)
    width_bottom = np.linalg.norm(br - bl)
    max_width = int(round(max(width_top, width_bottom)))

    height_right = np.linalg.norm(tr - br)
    height_left = np.linalg.norm(tl - bl)
    max_height = int(round(max(height_right, height_left)))

    if max_width < 100 or max_height < 100:
        return image_bgr, False

    dst = np.array(
        [
            [0, 0],
            [max_width - 1, 0],
            [max_width - 1, max_height - 1],
            [0, max_height - 1],
        ],
        dtype="float32",
    )

    matrix = cv2.getPerspectiveTransform(corners, dst)
    warped = cv2.warpPerspective(
        image_bgr,
        matrix,
        (max_width, max_height),
        flags=cv2.INTER_CUBIC,
    )
    return warped, True


def gentle_white_balance(image_bgr: np.ndarray, strength: float = 0.45) -> np.ndarray:
    """
    Sanfter Weißabgleich im CIELAB-Farbraum.
    Korrigiert Farbstiche (a/b-Kanäle), ohne die Sättigung aggressiv zu verzerren.
    strength: 0.0 (aus) bis 1.0 (vollständiger Gray-World-Abgleich).
    """
    if strength <= 0:
        return image_bgr

    lab = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)
    l_channel, a_channel, b_channel = cv2.split(lab)

    avg_a = np.mean(a_channel)
    avg_b = np.mean(b_channel)

    # Gewichtung nach Helligkeit schützt tiefe Schatten vor Farbstichen
    l_weight = l_channel / 255.0
    a_channel = a_channel - ((avg_a - 128.0) * l_weight * strength)
    b_channel = b_channel - ((avg_b - 128.0) * l_weight * strength)

    balanced_lab = cv2.merge([
        np.clip(l_channel, 0, 255),
        np.clip(a_channel, 0, 255),
        np.clip(b_channel, 0, 255),
    ]).astype(np.uint8)

    return cv2.cvtColor(balanced_lab, cv2.COLOR_LAB2BGR)


def save_under_filesize(
    pil_img: Image.Image,
    output_path: Path,
    img_format: str,
    max_kb: int = 600,
    min_quality: int = 45,
    max_quality: int = 92,
) -> int:
    """Speichert ein Bild mit der höchstmöglichen Qualität unterhalb von max_kb (Binärsuche)."""
    max_bytes = max_kb * 1024
    low, high = min_quality, max_quality
    best_bytes = None
    best_quality = min_quality

    save_kwargs = {"optimize": True}
    if img_format == "JPEG":
        save_kwargs["progressive"] = True
    elif img_format == "WEBP":
        save_kwargs["method"] = 6  # Beste Kompression

    while low <= high:
        mid = (low + high) // 2
        buffer = io.BytesIO()
        pil_img.save(buffer, format=img_format, quality=mid, **save_kwargs)
        data = buffer.getvalue()

        if len(data) <= max_bytes:
            best_bytes = data
            best_quality = mid
            low = mid + 1
        else:
            high = mid - 1

    # Falls selbst min_quality noch über max_bytes liegt, trotzdem speichern
    if best_bytes is None:
        buffer = io.BytesIO()
        pil_img.save(buffer, format=img_format, quality=min_quality, **save_kwargs)
        best_bytes = buffer.getvalue()

    output_path.write_bytes(best_bytes)
    return best_quality


def process_folder(
    input_dir: Path,
    output_dir: Path,
    padding: float = 0.02,
    wb_strength: float = 0.45,
    max_edge: int = 2400,
    max_kb: int = 600,
) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    files = sorted(
        p for p in input_dir.iterdir()
        if p.is_file() and p.suffix.lower() in SUPPORTED_EXTENSIONS
    )

    if not files:
        print(f"Keine unterstützten Bilder in {input_dir} gefunden.")
        return

    for img_path in files:
        # 1. Laden mit korrekter EXIF-Ausrichtung
        with Image.open(img_path) as pil_raw:
            pil_rgb = ImageOps.exif_transpose(pil_raw).convert("RGB")
            img_bgr = cv2.cvtColor(np.array(pil_rgb), cv2.COLOR_RGB2BGR)

        # 2. Perspektivkorrektur inkl. optionalem Außenrand
        warped_bgr, warped_ok = perspective_warp(img_bgr, padding_ratio=padding)

        # 3. Sanfter Weißabgleich
        balanced_bgr = gentle_white_balance(warped_bgr, strength=wb_strength)

        # 4. Zurück zu Pillow & proportional skalieren
        final_pil = Image.fromarray(cv2.cvtColor(balanced_bgr, cv2.COLOR_BGR2RGB))
        final_pil.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)

        # 5. Als WebP und JPG unter 600 KB speichern
        stem = img_path.stem
        jpg_path = output_dir / f"{stem}.jpg"
        webp_path = output_dir / f"{stem}.webp"

        q_jpg = save_under_filesize(final_pil, jpg_path, "JPEG", max_kb=max_kb)
        q_webp = save_under_filesize(final_pil, webp_path, "WEBP", max_kb=max_kb)

        status = "Warp OK" if warped_ok else "Warp übersprungen (keine klare Kontur)"
        jpg_kb = jpg_path.stat().st_size / 1024
        webp_kb = webp_path.stat().st_size / 1024
        print(
            f"[{img_path.name}] {status} | {final_pil.size[0]}x{final_pil.size[1]}px | "
            f"JPG: {jpg_kb:.0f} KB (Q{q_jpg}) | WebP: {webp_kb:.0f} KB (Q{q_webp})"
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Optimiert Rohfotos von Kunstwerken für Web-Portfolios.")
    parser.add_argument("input_dir", type=Path, help="Ordner mit Rohfotos")
    parser.add_argument("output_dir", type=Path, help="Zielordner für optimierte Bilder")
    parser.add_argument("--padding", type=float, default=0.02, help="Außenrand-Anteil (Standard: 0.02 = 2 %%)")
    parser.add_argument("--wb", type=float, default=0.45, help="Weißabgleich-Stärke 0.0–1.0 (Standard: 0.45)")
    parser.add_argument("--max-edge", type=int, default=2400, help="Max. Kantenlänge in Pixeln (Standard: 2400)")
    parser.add_argument("--max-kb", type=int, default=600, help="Max. Dateigröße in KB (Standard: 600)")
    args = parser.parse_args()

    process_folder(
        input_dir=args.input_dir,
        output_dir=args.output_dir,
        padding=args.padding,
        wb_strength=args.wb,
        max_edge=args.max_edge,
        max_kb=args.max_kb,
    )