(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (q) => document.querySelector(q);

  // Smooth scroll to a section. Any wheel, touch or key press hands control back.
  let frame = 0;
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, stop, { passive: true });
  window.hyGo = (id, push = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    stop();
    if (push) history.pushState(null, '', `#${id}`);
    const end = () => el.focus({ preventScroll: true });
    const goal = () => Math.min(el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), document.documentElement.scrollHeight - innerHeight);
    if (still.matches) { scrollTo({ top: goal(), behavior: 'instant' }); end(); return; }
    const from = scrollY;
    const time = Math.min(1500, 700 + Math.abs(goal() - from) * 0.16);
    let t0 = 0;
    const step = (t) => {
      t0 = t0 || t;
      const k = Math.min(1, (t - t0) / time);
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      scrollTo({ top: from + (goal() - from) * e, behavior: 'instant' });
      if (k < 1) frame = requestAnimationFrame(step); else end();
    };
    frame = requestAnimationFrame(step);
  };
  const links = [...document.querySelectorAll('.hy-nav a')];
  links.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); window.hyGo(a.hash.slice(1));
  }));

  // The section being read lights up in the bar.
  const part = (a) => document.getElementById(a.hash.slice(1));
  const strip = $('.hy-nav > div');
  let on = null; let queued = false;
  const mark = () => {
    queued = false;
    const parts = links.map(part);
    let now = parts.filter((p) => p && p.getBoundingClientRect().top < innerHeight * 0.45).pop();
    if (scrollY > 100 && innerHeight + scrollY > document.documentElement.scrollHeight - 40) now = parts[parts.length - 1];
    if (now === on) return;
    on = now;
    links.forEach((a, i) => { if (parts[i] === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const a = links[parts.indexOf(now)];
    if (a) strip.scrollTo({ left: a.offsetLeft - strip.clientWidth / 2 + a.offsetWidth / 2, behavior: still.matches ? 'instant' : 'smooth' });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();

  if (location.hash) setTimeout(() => window.hyGo(location.hash.slice(1), false), 400);
  addEventListener('popstate', () => { const id = location.hash.slice(1); if (id) window.hyGo(id, false); else scrollTo({ top: 0, behavior: 'instant' }); });
})();
