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

// Inline definitions use hover, keyboard focus, and a persistent touch/click state.
(() => {
  const notes = Array.from(document.querySelectorAll('.term-note'));
  let active = null;
  function close(note) {
    if (!note) return;
    note.removeAttribute('data-open');
    note.querySelector('.term-trigger').setAttribute('aria-expanded', 'false');
    if (active === note) active = null;
  }
  function position(note) {
    const trigger = note.querySelector('.term-trigger');
    const panel = note.querySelector('.term-panel');
    const anchor = trigger.getBoundingClientRect();
    const { width, height } = panel.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, anchor.left + anchor.width / 2 - width / 2));
    let top = anchor.bottom + 7;
    if (top + height > window.innerHeight - 8) top = Math.max(8, anchor.top - height - 7);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  }
  function open(note) {
    if (active && active !== note) close(active);
    active = note;
    note.setAttribute('data-open', '');
    note.querySelector('.term-trigger').setAttribute('aria-expanded', 'true');
    position(note);
  }
  notes.forEach(note => {
    const button = note.querySelector('.term-trigger');
    note.setAttribute('data-tooltip-enhanced', '');
    let pinned = false;
    note.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') open(note);
    });
    note.addEventListener('pointerleave', () => {
      if (!pinned && !note.contains(document.activeElement)) close(note);
    });
    button.addEventListener('focus', () => open(note));
    button.addEventListener('blur', () => { pinned = false; close(note); });
    button.addEventListener('click', () => {
      pinned = !pinned;
      if (pinned) open(note);
      else close(note);
    });
    button.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); pinned = false; close(note); }
    });
    document.addEventListener('pointerdown', e => {
      if (!note.contains(e.target)) { pinned = false; close(note); }
    });
  });
  window.addEventListener('resize', () => { if (active) position(active); });
  window.addEventListener('scroll', () => { if (active) position(active); }, { passive: true });
})();

// The theme preference and native disclosures are progressively enhanced.
(() => {
  const theme = document.querySelector('[data-theme-toggle]');
  if (theme) {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let saved = null;
    try { saved = localStorage.getItem('cc-theme'); } catch (_) {}
    if (saved !== 'dark' && saved !== 'light') saved = null;
    function setTheme(dark, persist) {
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      const action = dark ? 'Light mode' : 'Dark mode';
      theme.querySelector('[data-theme-label]').textContent = action;
      theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      if (persist) {
        saved = dark ? 'dark' : 'light';
        try { localStorage.setItem('cc-theme', saved); } catch (_) {}
      }
    }
    setTheme(saved ? saved === 'dark' : media.matches, false);
    theme.hidden = false;
    theme.addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'dark', true));
    media.addEventListener?.('change', event => { if (!saved) setTheme(event.matches, false); });
  }
  document.documentElement.classList.add('js');
  document.querySelectorAll('.case-study').forEach(study => {
    study.querySelectorAll('.definition').forEach(button => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      function update(open) { panel.hidden = !open; button.setAttribute('aria-expanded', String(open)); }
      update(false);
      button.addEventListener('click', () => update(panel.hidden));
      button.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.hidden) { update(false); event.preventDefault(); }
      });
    });
    const button = study.querySelector('[data-technical-all]');
    const panels = Array.from(study.querySelectorAll('details.tech'));
    if (button && panels.length) {
      button.setAttribute('aria-controls', panels.map(panel => panel.id).join(' '));
      const sync = () => {
        const expanded = panels.every(panel => panel.open);
        button.setAttribute('aria-expanded', String(expanded));
        button.textContent = expanded ? 'Collapse technical details' : 'Expand technical details';
      };
      button.addEventListener('click', () => {
        const open = !panels.every(panel => panel.open);
        panels.forEach(panel => { panel.open = open; });
        sync();
      });
      panels.forEach(panel => panel.addEventListener('toggle', sync));
      sync();
    }
    const links = Array.from(study.querySelectorAll('.rail a[href^="#"]'));
    const highlight = () => links.forEach(link => {
      if (link.getAttribute('href') === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    window.addEventListener('hashchange', highlight);
    highlight();
  });
})();
