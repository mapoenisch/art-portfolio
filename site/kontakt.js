document.querySelectorAll('.mailadresse[data-name][data-domain]').forEach(mail => {
  const { name, domain } = mail.dataset;
  const link = document.createElement('a');
  link.textContent = `${name}@${domain}`;
  link.href = `mailto:${encodeURIComponent(name)}@${encodeURIComponent(domain)}`;
  mail.replaceChildren(link);
});
