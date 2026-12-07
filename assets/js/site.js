const root = document.documentElement;
const save = (k, v) => { root.dataset[k] = v; try { localStorage[k] = v; } catch {} };
const sizes = document.querySelectorAll('[data-set-size]');
const markSize = () => sizes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setSize === (root.dataset.size || ''))));
sizes.forEach((b) => b.addEventListener('click', () => { save('size', b.dataset.setSize); markSize(); }));
markSize();
const contrast = document.querySelector('[data-contrast-toggle]');
const markContrast = () => contrast.setAttribute('aria-pressed', String(root.dataset.contrast === 'high'));
contrast.addEventListener('click', () => { save('contrast', root.dataset.contrast === 'high' ? '' : 'high'); markContrast(); });
markContrast();
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true')));
document.querySelector('[data-print]')?.addEventListener('click', () => print());

// The site has no server: the form prepares an email in the visitor's own mail app.
const form = document.querySelector('[data-mail-form]');
if (form) {
  const wanted = new URLSearchParams(location.search).get('type');
  if (wanted && [...form.elements.type.options].some((o) => o.value === wanted)) form.elements.type.value = wanted;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lines = [...form.querySelectorAll('[name]')].filter((f) => f.name !== 'type' && f.value.trim())
      .map((f) => `${form.querySelector(`label[for="${f.id}"]`).firstChild.textContent.trim()}: ${f.value.trim()}`);
    const subject = form.elements.type.selectedOptions[0].textContent;
    location.href = `mailto:${form.dataset.mailForm}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    form.querySelector('[role=status]').hidden = false;
  });
}
