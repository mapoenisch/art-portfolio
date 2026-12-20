document.querySelectorAll('.mailadresse[data-name][data-domain]').forEach(mail => {
  const { name, domain } = mail.dataset;
  const link = document.createElement('a');
  link.textContent = `${name}@${domain}`;
  link.href = `mailto:${link.textContent}`;
  mail.replaceChildren(link);
});
