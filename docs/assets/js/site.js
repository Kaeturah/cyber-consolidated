(() => {
  const viewer = document.querySelector('[data-image-viewer]');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('[data-viewer-image]');
  const title = viewer.querySelector('#image-viewer-title');
  const fit = viewer.querySelector('[data-image-fit]');
  const actual = viewer.querySelector('[data-image-actual]');
  const original = viewer.querySelector('[data-image-original]');
  let trigger = null;
  function setMode(isActual) {
    viewer.classList.toggle('is-actual', isActual);
    fit.setAttribute('aria-pressed', String(!isActual));
    actual.setAttribute('aria-pressed', String(isActual));
    viewer.querySelector('.image-scroll').scrollTo(0, 0);
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-evidence-image]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    const source = link.querySelector('img');
    title.textContent = link.closest('figure').querySelector('.fig-title').textContent;
    image.alt = source.alt;
    image.src = link.href;
    for (const dimension of ['width', 'height']) {
      if (source.hasAttribute(dimension)) image.setAttribute(dimension, source.getAttribute(dimension));
      else image.removeAttribute(dimension);
    }
    original.href = link.href;
    setMode(false);
    viewer.showModal();
    document.body.classList.add('image-open');
    viewer.querySelector('[data-image-close]').focus();
  });
  fit.addEventListener('click', () => setMode(false));
  actual.addEventListener('click', () => setMode(true));
  viewer.querySelector('[data-image-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    document.body.classList.remove('image-open');
    if (trigger) trigger.focus();
  });
})();
