(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;

  // Opened from the folder (file://): folder links need index.html to open the page.
  if (location.protocol === 'file:') {
    $$('a[href]').forEach((a) => {
      const h = a.getAttribute('href');
      if (!/^[a-z]+:|^#/.test(h) && (/\/(#.*)?$/.test(h) || h === '.' || h === '..')) a.setAttribute('href', h.replace(/^(\.\.?)$/, '$1/').replace(/\/(#.*)?$/, '/index.html$1'));
    });
  }

  /* email: assembled here so scrapers reading the HTML don't get it */
  const email = ['hollowbitstudio', 'gmail.com'].join('@');
  $$('[data-email]').forEach((el) => { el.textContent = email; });
  $$('[data-email-link]').forEach((a) => { a.href = 'mailto:' + email; });
  $$('[data-copy-email]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(email); } catch { const t = document.createElement('textarea'); t.value = email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    const label = $('span', b), old = label.textContent;
    b.classList.add('copied'); label.textContent = (window.HB && HB.copied) || 'Copied';
    b.querySelector('use').setAttribute('href', '#check');
    setTimeout(() => { b.classList.remove('copied'); label.textContent = old; b.querySelector('use').setAttribute('href', '#copy'); }, 1800);
  }));

  /* language: first visit opens the visitor's own language once; a manual choice always wins */
  const HB = window.HB || { lang: 'en', langs: ['en'] };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  if (!store.get('hb-lang') && HB.lang === 'en' && !HB.enOnly) {
    const pref = (navigator.languages || [navigator.language || 'en']).map((l) => l.toLowerCase().slice(0, 2)).find((l) => HB.langs.includes(l));
    store.set('hb-lang', pref || 'en');
    if (pref && pref !== 'en') { location.replace(`/${pref}${location.pathname}${location.hash}`); return; }
  }
  $$('[data-set-lang]').forEach((a) => a.addEventListener('click', () => store.set('hb-lang', a.dataset.setLang)));
  document.addEventListener('click', (e) => { const open = $('details.lang[open]'); if (open && !open.contains(e.target)) open.removeAttribute('open'); });

  /* your OS: highlight the matching download */
  const os = html.dataset.os;
  if (os === 'mac' || os === 'win') {
    $$(`.plat[data-plat="${os}"]`).forEach((p) => p.classList.add('is-rec'));
    const note = $('[data-os-note]');
    if (note) note.textContent = ' ' + ((window.HB && HB.osNote && HB.osNote[os]) || (os === 'mac' ? 'Looks like you’re on a Mac.' : 'Looks like you’re on Windows.'));
  }

  /* sticky nav + mobile menu */
  const nav = $('[data-nav]');
  const menuBtn = $('.nav-menu');
  const setNav = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', setNav, { passive: true }); setNav();
  menuBtn?.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) menuBtn.click(); });
  // A menu link to a section of this same page doesn't load anything, so close the menu to show it.
  $$('.sheet a').forEach((l) => l.addEventListener('click', () => { if (l.hash && l.pathname === location.pathname && nav.classList.contains('open')) menuBtn.click(); }));

  /* headlines: words blur in (hero at once, others when scrolled to) */
  const wordsIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('go'); wordsIO.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  for (const el of $$('[data-words]')) {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    // Chinese has no spaces: animate it character by character.
    const cjk = /[\u3000-\u9fff]/.test(text) && !/\s/.test(text);
    const words = cjk ? text.match(/.[。，！？：]?/gu) : text.split(/\s+/);
    const hl = cjk ? [...(el.dataset.hl || '')] : (el.dataset.hl || '').split(/\s+/).filter(Boolean);
    const at = hl.length ? words.findIndex((w, i) => hl.every((h, k) => words[i + k] === h)) : -1;
    let out = words.map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`);
    const gap = cjk ? '' : ' ';
    if (at >= 0) out = [...out.slice(0, at), `<span class="hlg">${out.slice(at, at + hl.length).join(gap)}</span>`, ...out.slice(at + hl.length)];
    // App icons after the first sentence ("Simple apps. ▢▢▢▢ Beautifully made.")
    if (el.dataset.icons) {
      const end = words.findIndex((w) => /[.。!]$/.test(w));
      if (end >= 0) out.splice(end + 1, 0, `<span class="h-icons" aria-hidden="true">${el.dataset.icons.split(' ').map((k) => `<img src="/assets/img/${k}-icon.png" alt="" width="64" height="64">`).join('')}</span>${cjk ? '' : '<br>'}`);
    }
    el.innerHTML = out.join(gap);
    if (el.dataset.words === 'scroll') wordsIO.observe(el); else el.classList.add('go');
  }

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  $$('.reveal, [data-wipe], .foot-word').forEach((el) => io.observe(el));

  /* product cards: tilt toward the pointer, light follows */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    for (const c of $$('[data-tilt-card]')) {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--rx', `${(x - 0.5) * 6}deg`);
        c.style.setProperty('--ry', `${(0.5 - y) * 5}deg`);
        c.style.setProperty('--mx', `${x * 100}%`);
        c.style.setProperty('--my', `${y * 100}%`);
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    }
  }

  /* principles light up as you scroll past */
  const rules = $$('.rules li');
  let tick = false;
  function onScroll() {
    tick = false;
    const vh = innerHeight;
    for (const li of rules) { const r = li.getBoundingClientRect(); li.classList.toggle('lit', r.top + r.height / 2 < vh * 0.66); }
  }
  if (rules.length) { addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll(); }

  /* ---------- demos ---------- */
  const sleep = (ms, sig) => new Promise((res, rej) => {
    const t = setTimeout(res, ms);
    sig?.addEventListener('abort', () => { clearTimeout(t); rej(new DOMException('stop', 'AbortError')); }, { once: true });
  });
  const tween = (ms, fn, sig) => new Promise((res, rej) => {
    const t0 = performance.now();
    let raf;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      fn(p);
      if (p < 1) raf = requestAnimationFrame(step); else res();
    };
    raf = requestAnimationFrame(step);
    sig?.addEventListener('abort', () => { cancelAnimationFrame(raf); rej(new DOMException('stop', 'AbortError')); }, { once: true });
  });
  const ease = (p) => 1 - Math.pow(1 - p, 3);

  const DX = {
    // Show one game: its hero and logo layers crossfade in (all preloaded in the markup), tint follows.
    art(d, k, tint) {
      $$('.dx-bg, .dx-logo', d).forEach((x) => x.classList.toggle('on', x.dataset.k === k));
      d.style.setProperty('--dxt', tint);
    },
    kind(d, text) { $('.dx-kind span', d).textContent = text; },
  };
  const DEMOS = {

    'demo-cl': {
      length: 10200,
      words: ['Nobody', 'tells', 'you', 'this', 'part.', 'The', 'first', 'year', 'is', 'the', 'hardest.'],
      groups: [[0, 3], [3, 5], [5, 8], [8, 11]],
      setup(d) {
        const wave = $('.cl-wave', d);
        let seed = 11;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 90; i++) { const b = document.createElement('b'); b.style.setProperty('--h', `${20 + rnd() * 75}%`); wave.appendChild(b); }
      },
      reset(d, final) {
        d.classList.remove('scanning', 'cropping', 'phoned', 'done');
        $$('.cl-card', d).forEach((c) => c.classList.toggle('on', final));
        $$('.cl-card', d).forEach((c, i) => c.classList.toggle('sel', final && i === 0));
        $$('.cl-seg', d).forEach((s) => s.classList.toggle('on', final));
        $('.cl-status em', d).textContent = final ? '4 clips found' : 'Finding moments…';
        $('.cl-crop', d).style.setProperty('--cx', '0px');
        $('.cl-head', d).style.setProperty('--x', '0px');
        const cap = $('.cl-cap', d);
        cap.innerHTML = final ? this.words.slice(0, 3).map((w, i) => `<span class="${i === 1 ? 'now' : ''}">${w}</span>`).join(' ') : '';
        const [wv, pv] = $$('video', d);
        wv.pause(); pv.pause();
        if (final) { d.classList.add('phoned'); }
      },
      // Crop centre (0..1 of the wide frame) at time t, from Clipshaper's real path.
      cx(keys, t) {
        if (t <= keys[0].t) return keys[0].cx;
        for (let i = 1; i < keys.length; i++) if (t < keys[i].t) { const a = keys[i - 1], b = keys[i], u = (t - a.t) / (b.t - a.t); return a.cx + (b.cx - a.cx) * u; }
        return keys[keys.length - 1].cx;
      },
      async run(d, sig) {
        const segs = $$('.cl-seg', d), cards = $$('.cl-card', d), head = $('.cl-head', d), tl = $('.cl-tl', d);
        await sleep(300, sig);
        // 1. scan the timeline; moments light up and land in the list
        d.classList.add('scanning');
        const W = tl.clientWidth;
        const marks = segs.map((s) => parseFloat(s.style.left) / 100);
        let next = 0;
        await tween(3000, (p) => {
          head.style.setProperty('--x', `${p * W}px`);
          while (next < marks.length && p >= marks.slice().sort((a, b) => a - b)[next]) {
            const at = marks.slice().sort((a, b) => a - b)[next];
            const i = marks.indexOf(at);
            segs[i].classList.add('on'); cards[i].classList.add('on');
            next++;
          }
        }, sig);
        d.classList.remove('scanning');
        $('.cl-status em', d).textContent = '4 clips found';
        cards[0].classList.add('sel');
        await sleep(500, sig);
        // 2. the 9:16 window follows the speaker as the video plays (Clipshaper's real crop path)
        const wide = $('.cl-wide', d), [wv, pv] = $$('video', d), keys = JSON.parse(wide.dataset.keys);
        try { wv.currentTime = 0; await wv.play(); } catch { /* autoplay blocked: the poster stays */ }
        d.classList.add('cropping');
        let follow = true;
        const step = () => { if (!follow) return; $('.cl-crop', d).style.setProperty('--cx', `${(this.cx(keys, wv.currentTime) - 0.5) * wide.clientWidth}px`); requestAnimationFrame(step); };
        requestAnimationFrame(step);
        sig.addEventListener('abort', () => { follow = false; wv.pause(); pv.pause(); }, { once: true });
        await sleep(2300, sig);
        // 3. it becomes a phone: the real vertical clip, with word-by-word captions
        try { pv.currentTime = wv.currentTime; await pv.play(); } catch { /* poster */ }
        d.classList.add('phoned');
        follow = false;
        await sleep(400, sig);
        const cap = $('.cl-cap', d);
        for (const [a, b] of this.groups) {
          cap.innerHTML = this.words.slice(a, b).map((w) => `<span>${w}</span>`).join(' ');
          const spans = $$('span', cap);
          for (let i = 0; i < spans.length; i++) { spans.forEach((s, j) => s.classList.toggle('now', j === i)); await sleep(330, sig); }
        }
        d.classList.add('done');
        await sleep(900, sig);
        wv.pause(); pv.pause();
      },
    },
    'demo-ls': {
      length: 9000,
      setup(d) { return d; },
      reset(d, final) {
        const sl = $$('.ls-sl', d);
        sl.forEach((r) => { r.classList.toggle('on', final); $('em', r).textContent = final ? $('em', r).dataset.v : '0'; $('b', r).style.setProperty('--p', final ? r.dataset.to : 50); });
        const after = $('.ls-after', d); after.style.opacity = final ? 1 : 0; after.style.clipPath = 'inset(0 0 0 0)';
        d.classList.toggle('lit', final); d.classList.remove('wiping');
      },
      async run(d, sig) {
        const sl = $$('.ls-sl', d), after = $('.ls-after', d), photo = $('.ls-photo', d), wipe = $('.ls-wipe', d);
        await sleep(500, sig);
        let shown = 0;
        for (let i = 0; i < sl.length; i++) {
          const r = sl[i], to = Number(r.dataset.to), em = $('em', r), target = em.dataset.v, num = parseFloat(target.replace('−', '-'));
          r.classList.add('on');
          const from = shown, goal = (i + 1) / sl.length;
          await tween(620, (p) => {
            const e = ease(p);
            $('b', r).style.setProperty('--p', 50 + (to - 50) * e);
            em.textContent = (num > 0 ? '+' : num < 0 ? '−' : '') + (Math.abs(num) * e).toFixed(target.includes('.') ? 2 : 0);
            after.style.opacity = from + (goal - from) * e;
          }, sig);
          em.textContent = target; shown = goal;
          if (i === 1) d.classList.add('lit');
          await sleep(160, sig);
        }
        await sleep(700, sig);
        // Wipe: before on the left, after on the right.
        d.classList.add('wiping');
        const W = photo.clientWidth;
        const set = (f) => { after.style.clipPath = `inset(0 0 0 ${f * 100}%)`; wipe.style.setProperty('--x', `${f * W}px`); };
        await tween(900, (p) => set(.5 * ease(p)), sig);
        await sleep(500, sig);
        await tween(700, (p) => set(.5 + .25 * ease(p)), sig);
        await tween(1100, (p) => set(.75 - .5 * ease(p)), sig);
        await tween(700, (p) => set(.25 * (1 - ease(p))), sig);
        d.classList.remove('wiping');
        await sleep(1200, sig);
      },
    },
    'demo-mv': {
      length: 10400,
      setup(d) { return d; },
      reset(d, final) {
        d.dataset.step = final ? '3' : '1';
        $$('.mv-code i', d).forEach((i) => i.classList.toggle('on', final));
        $$('.mv-row', d).forEach((r) => r.classList.toggle('on', final));
        $$('.mv-apps span', d).forEach((a) => { a.classList.remove('run'); a.classList.toggle('ok', final); });
        const b = $('.mv-btn', d); b.classList.toggle('ready', final); b.classList.toggle('done', final); b.classList.remove('press');
        $('.mv-ring', d).style.setProperty('--p', final ? 100 : 0);
        $('.mv-pct', d).textContent = final ? '100%' : '0%';
        d.classList.toggle('linked', final); d.classList.remove('flow'); d.classList.toggle('done', final);
      },
      async run(d, sig) {
        await sleep(400, sig);
        // 1. type the code shown on the new computer
        for (const i of $$('.mv-code i', d)) { i.classList.add('on'); await sleep(130, sig); }
        await sleep(250, sig);
        d.classList.add('linked'); d.dataset.step = '2';
        // 2. everything is ticked
        for (const r of $$('.mv-row', d)) { r.classList.add('on'); await sleep(170, sig); }
        const b = $('.mv-btn', d); b.classList.add('ready');
        await sleep(700, sig);
        b.classList.add('press'); await sleep(170, sig); b.classList.remove('press'); b.classList.add('done');
        // 3. files stream across while apps install one by one
        d.dataset.step = '3'; d.classList.add('flow');
        const ring = $('.mv-ring', d), pct = $('.mv-pct', d), apps = $$('.mv-apps span', d);
        let shown = -1;
        await tween(4600, (p) => {
          ring.style.setProperty('--p', p * 100); pct.textContent = Math.floor(p * 100) + '%';
          const k = Math.floor(p * apps.length * 1.05);
          while (shown < k && shown < apps.length - 1) { if (shown >= 0) { apps[shown].classList.remove('run'); apps[shown].classList.add('ok'); } shown++; apps[shown].classList.add('run'); }
        }, sig);
        apps.forEach((a) => { a.classList.remove('run'); a.classList.add('ok'); });
        pct.textContent = '100%';
        d.classList.remove('flow'); d.classList.add('done');
        await sleep(2300, sig);
      },
    },
    'demo-pa': {
      length: 8400,
      setup(d) { return d; },
      reset(d, final) { $('.pd', d).pauseDemo?.set(final && reduce, true); },
      async run(d, sig) {
        const pd = $('.pd', d), hint = $('.pd-hint', d), api = pd.pauseDemo;
        const tap = async (on) => { hint.classList.add('press'); await sleep(160, sig); hint.classList.remove('press'); api?.set(on); };
        try {
          api?.start();
          await sleep(2300, sig); await tap(true);
          await sleep(2800, sig); await tap(false);
          await sleep(2900, sig);
        } finally { hint.classList.remove('press'); }
      },
    },
    'demo-dx': {
      length: 11000,
      setup(d) { return d; },
      reset(d, final) {
        d.classList.add('snap'); // jump straight to the start state, no transitions running backwards
        d.classList.remove('drag', 'over', 'dropped', 'press', 'toast', 'ready');
        ['slot', 'filled', 'launch', 'hud'].forEach((c) => d.classList.toggle(c, final));
        $$('.dx-c', d).forEach((c, i) => c.classList.toggle('sel', i === (final ? 0 : 1)));
        DX.art(d, final ? 'celeste' : 'hk', final ? '#c27bff' : '#9fb4d8');
        DX.kind(d, final ? 'Windows .exe, dropped in' : 'Steam, Windows version');
        void d.offsetWidth; d.classList.remove('snap');
      },
      async run(d, sig) {
        const cs = $$('.dx-c', d), sel = (i) => cs.forEach((c, j) => c.classList.toggle('sel', j === i));
        await sleep(1100, sig);
        sel(2); DX.art(d, 'hades', '#ff6a3d'); await sleep(1500, sig);
        sel(3); DX.art(d, 'stardew', '#5fc8ff'); await sleep(1400, sig);
        d.classList.add('drag'); await sleep(750, sig);
        d.classList.add('over', 'slot'); sel(-1); await sleep(1050, sig);
        d.classList.add('dropped'); await sleep(380, sig);
        DX.kind(d, 'Windows .exe, dropped in');
        d.classList.remove('over'); d.classList.add('filled'); sel(0); DX.art(d, 'celeste', '#c27bff');
        await sleep(250, sig); d.classList.add('toast', 'ready'); await sleep(1450, sig);
        d.classList.remove('toast'); d.classList.add('press'); await sleep(170, sig);
        d.classList.remove('press', 'ready'); d.classList.add('launch'); await sleep(650, sig);
        d.classList.add('hud'); await sleep(2300, sig);
      },
    },
    'demo-ms': {
      length: 10000,
      setup(d) { return d; },
      reset(d, final) {
        d.classList.remove('listen', 'moving');
        $$('.ms-n, .ms-c, .ms-opt', d).forEach((x) => { x.classList.toggle('on', final); x.classList.remove('press'); });
        $$('.ms-opt', d).forEach((x, i) => x.classList.toggle('pick', final && i === 0));
        $('.ms-head', d).style.transform = 'translateX(0)';
        $('.ms-status', d).textContent = final ? 'Chords added' : 'Ready';
      },
      async run(d, sig) {
        const head = $('.ms-head', d), status = $('.ms-status', d), notes = $$('.ms-n', d), chords = $$('.ms-c', d), opts = $$('.ms-opt', d);
        await sleep(400, sig);
        // 1. the hummed tune appears on the grid as it is heard
        d.classList.add('listen', 'moving'); status.textContent = 'Listening…';
        await tween(3800, (p) => {
          head.style.transform = `translateX(${p * 100}%)`;
          for (const n of notes) if (p * 64 >= Number(n.dataset.step)) n.classList.add('on');
        }, sig);
        d.classList.remove('listen', 'moving');
        status.textContent = `${notes.length} notes, all in key`;
        await sleep(450, sig);
        // 2. three chord options that fit it
        for (const o of opts) { o.classList.add('on'); await sleep(120, sig); }
        await sleep(600, sig);
        opts[0].classList.add('press'); await sleep(150, sig);
        opts[0].classList.remove('press'); opts[0].classList.add('pick');
        for (let i = 0; i < chords.length; i += 3) { chords.slice(i, i + 3).forEach((c) => c.classList.add('on')); await sleep(90, sig); }
        status.textContent = 'Chords added';
        await sleep(250, sig);
        // 3. it plays back as a song
        d.classList.add('moving');
        await tween(2600, (p) => { head.style.transform = `translateX(${p * 100}%)`; }, sig);
        d.classList.remove('moving');
        await sleep(800, sig);
      },
    },
    'demo-ss': {
      length: 8600,
      setup(d) { return d; },
      reset(d, final) {
        $$('.ss-row', d).forEach((r) => { r.classList.toggle('on', final); r.classList.remove('off'); $('.ss-sw', r).classList.add('on'); });
        $$('.ss-bar i', d).forEach((s) => { s.classList.toggle('on', final); s.classList.remove('gone'); });
        $('.ss-secs', d).textContent = '94';
        $('.ss-after', d).classList.remove('on');
        $('.ss-btn', d).classList.remove('done', 'press');
        d.classList.remove('done');
      },
      async run(d, sig) {
        const rows = $$('.ss-row', d), segs = $$('.ss-bar i', d), secs = $('.ss-secs', d);
        await sleep(350, sig);
        for (let i = 0; i < rows.length; i++) { rows[i].classList.add('on'); segs[i].classList.add('on'); await sleep(230, sig); }
        await sleep(1100, sig);
        const btn = $('.ss-btn', d); btn.classList.add('press'); await sleep(170, sig); btn.classList.remove('press');
        let left = 94;
        for (let i = 0; i < rows.length; i++) {
          if (rows[i].dataset.safe !== '1') continue;
          const sec = Number(segs[i].style.getPropertyValue('--w')), from = left;
          left -= sec;
          $('.ss-sw', rows[i]).classList.remove('on'); rows[i].classList.add('off'); segs[i].classList.add('gone');
          await tween(300, (p) => { secs.textContent = Math.round(from - (from - left) * ease(p)); }, sig);
          await sleep(90, sig);
        }
        btn.classList.add('done'); d.classList.add('done');
        $('.ss-after', d).classList.add('on');
        await sleep(2700, sig);
      },
    },
    'demo-ds': {
      length: 9200,
      setup(d) { return d; },
      reset(d, final) {
        const rows = $$('.ds-row', d), segs = $$('.ds-bar i', d);
        rows.forEach((r) => { r.classList.toggle('on', final); r.classList.remove('gone'); $('strong', r).textContent = final ? `${r.dataset.gb} GB` : '0 GB'; });
        segs.forEach((s) => { s.classList.toggle('on', final); s.classList.remove('gone'); });
        const total = rows.reduce((a, r) => a + Number(r.dataset.gb), 0), safe = segs.reduce((a, s, i) => a + (s.classList.contains('s') ? Number(rows[i].dataset.gb) : 0), 0);
        $('.ds-found', d).textContent = final ? total.toFixed(1) : '0';
        $('.ds-safe', d).textContent = final ? `${safe.toFixed(1)} GB` : '0 GB';
        $('.ds-sel', d).textContent = final ? `${safe.toFixed(1)} GB` : '0 GB';
        $('.ds-dock', d).classList.toggle('on', final);
        $('.ds-done', d).classList.remove('on');
      },
      async run(d, sig) {
        const rows = $$('.ds-row', d), segs = $$('.ds-bar i', d), found = $('.ds-found', d), safeEl = $('.ds-safe', d), sel = $('.ds-sel', d);
        let total = 0, safe = 0;
        await sleep(400, sig);
        for (let i = 0; i < rows.length; i++) {
          const gb = Number(rows[i].dataset.gb), from = total, sfrom = safe;
          rows[i].classList.add('on'); segs[i].classList.add('on');
          total += gb; if (segs[i].classList.contains('s')) safe += gb;
          const strong = $('strong', rows[i]);
          await tween(380, (p) => { const e = ease(p); strong.textContent = `${(gb * e).toFixed(1)} GB`; found.textContent = (from + (total - from) * e).toFixed(1); safeEl.textContent = `${(sfrom + (safe - sfrom) * e).toFixed(1)} GB`; }, sig);
        }
        await sleep(400, sig);
        $('.ds-dock', d).classList.add('on'); sel.textContent = `${safe.toFixed(1)} GB`;
        await sleep(1000, sig);
        const btn = $('.ds-btn', d); btn.classList.add('press'); await sleep(170, sig); btn.classList.remove('press');
        for (let i = 0; i < rows.length; i++) {
          if (!segs[i].classList.contains('s')) continue;
          rows[i].classList.add('gone'); segs[i].classList.add('gone');
          total -= Number(rows[i].dataset.gb); found.textContent = total.toFixed(1);
          await sleep(120, sig);
        }
        sel.textContent = '0 GB'; safeEl.textContent = '0 GB';
        await sleep(350, sig);
        $('.ds-done', d).classList.add('on');
        await sleep(2600, sig);
      },
    },
    'demo-ws': {
      length: 9000,
      // The fix as segments: [kind, text]; '=' kept, '-' removed, '+' added. Real output from Writeshaper.
      segs: [['-', 'hi sarah'], ['+', 'Hi Sarah'], ['=', ', sorry for the late reply, '], ['-', 'i'], ['+', 'I'], ['=', ' was '], ['-', 'abit'], ['+', 'a bit'], ['=', ' busy this week. '], ['-', 'i'], ['+', 'I'], ['=', ' will send you the report by '], ['-', 'friday, let'], ['+', 'Friday. Let'], ['=', ' me know if '], ['-', 'theres'], ['+', 'there’s'], ['=', ' anything else you need'], ['+', '.']],
      setup(d) { return d; },
      text(segs, keep) { return segs.filter(([k]) => k !== keep).map(([, t]) => t).join(''); },
      reset(d, final) {
        const def = DEMOS['demo-ws'];
        d.className = 'demo demo-ws' + (final ? ' fixed' : '');
        $('.ws-line', d).textContent = final ? def.text(def.segs, '-') : def.text(def.segs, '+');
        $('.ws-out', d).innerHTML = ''; $('.ws-count', d).textContent = ''; $('.ws-st', d).textContent = 'Fixing…';
      },
      async run(d, sig) {
        const def = DEMOS['demo-ws'];
        const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
        await sleep(700, sig);
        d.classList.add('sel'); await sleep(650, sig);
        d.classList.add('keys'); await sleep(420, sig);
        d.classList.add('press'); await sleep(260, sig);
        d.classList.add('open', 'work'); await sleep(450, sig);
        // Stream: removed text shows first, then the new text types in after it.
        const out = $('.ws-out', d);
        const total = def.segs.reduce((n, [k, t]) => n + (k === '-' ? 0 : t.length), 0);
        await tween(2100, (p) => {
          let left = Math.round(total * p), html = '';
          for (const [k, t] of def.segs) {
            if (k === '-') { html += `<s>${esc(t)}</s>`; continue; }
            if (left <= 0) break;
            const part = t.slice(0, left); left -= part.length;
            html += k === '+' ? `<b>${esc(part)}</b>` : esc(part);
          }
          const rest = def.text(def.segs, '+').slice(def.text(def.segs, '+').length * p | 0);
          out.innerHTML = html + (p < 1 ? `<i class="ws-caret"></i><span class="ws-ghost">${esc(rest)}</span>` : '');
        }, sig);
        d.classList.remove('work'); d.classList.add('done');
        $('.ws-st', d).textContent = 'Done'; $('.ws-count', d).innerHTML = '<b>7</b> fixes';
        await sleep(1300, sig);
        d.classList.add('click'); await sleep(220, sig);
        d.classList.remove('open', 'sel', 'keys', 'press', 'click');
        $('.ws-line', d).textContent = def.text(def.segs, '-');
        d.classList.add('fixed', 'flash');
        await sleep(2200, sig);
      },
    },
    'demo-fs': {
      length: 8200,
      setup(d) { return d; },
      reset(d, final) {
        const field = $('.fs-field', d), typed = $('.fs-typed', d);
        typed.textContent = final ? 'compress video' : '';
        field.classList.toggle('typing', final);
        field.classList.remove('focus');
        $$('.fs-list li', d).forEach((li, i) => { li.classList.remove('hl', 'press'); li.classList.toggle('gone', final && i > 0); });
        if (final) $('.fs-list li', d).classList.add('hl');
        $('.fs-job', d).classList.toggle('on', final);
        $('.fs-bar', d).style.setProperty('--p', final ? 1 : 0);
        $('.fs-done', d).classList.toggle('on', final);
        $('.fs-status', d).textContent = final ? 'Saved next to the original' : 'Encoding, pass 1 of 2';
        $('.fs-size', d).textContent = final ? '9.6 MB' : '214 MB';
      },
      async run(d, sig) {
        const field = $('.fs-field', d), typed = $('.fs-typed', d), items = $$('.fs-list li', d);
        await sleep(500, sig);
        field.classList.add('focus');
        await sleep(350, sig);
        const q = 'compress video';
        for (let i = 1; i <= q.length; i++) {
          const s = q.slice(0, i);
          typed.textContent = s;
          field.classList.add('typing');
          let first = true;
          for (const li of items) {
            const show = li.dataset.k.includes(s);
            li.classList.toggle('gone', !show);
            li.classList.toggle('hl', show && first);
            if (show) first = false;
          }
          await sleep(55 + Math.random() * 45, sig);
        }
        await sleep(450, sig);
        items[0].classList.add('press');
        await sleep(160, sig);
        items[0].classList.remove('press');
        field.classList.remove('focus');
        $('.fs-job', d).classList.add('on');
        await sleep(350, sig);
        const bar = $('.fs-bar', d), status = $('.fs-status', d), size = $('.fs-size', d);
        await tween(2600, (p) => {
          bar.style.setProperty('--p', ease(p).toFixed(4));
          status.textContent = p < 0.5 ? 'Encoding, pass 1 of 2' : 'Encoding, pass 2 of 2';
        }, sig);
        status.textContent = 'Saved next to the original';
        size.textContent = '9.6 MB';
        $('.fs-done', d).classList.add('on');
        await sleep(2400, sig);
      },
    },

    'demo-cs': {
      length: 8600,
      groups: [['Nothing', 'gets'], ['uploaded,'], ['and', 'it', 'works'], ['without'], ['the', 'internet.'], ['After', 'that,'], ['you', 'can', 'fix'], ['any', 'mistakes.']],
      start: 12.9,
      setup(d) {
        const wave = $('.cs-wave', d);
        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 96; i++) {
          const b = document.createElement('b');
          const speech = (i % 23) > 3;
          b.style.setProperty('--h', `${speech ? 18 + rnd() * 72 : 6 + rnd() * 8}%`);
          wave.insertBefore(b, $('.cs-head', wave));
        }
        const list = $('.cs-list', d);
        list.innerHTML = '<div class="cs-rows"></div>';
      },
      fmt(t) { const m = Math.floor(t / 60), s = (t % 60).toFixed(1).padStart(4, '0'); return `${m}:${s}`; },
      row(rows, t0, t1, text) {
        const r = document.createElement('div');
        r.className = 'cs-row';
        r.innerHTML = `<small>${this.fmt(t0)}<br>${this.fmt(t1)}</small><span>${text}</span>`;
        rows.appendChild(r);
        return r;
      },
      reset(d, final) {
        const rows = $('.cs-rows', d);
        rows.innerHTML = '';
        rows.style.transform = '';
        this.row(rows, 9.7, 10.4, 'then it listens');
        this.row(rows, 10.4, 11.0, 'to every');
        this.row(rows, 11.0, 11.6, 'word, right');
        this.row(rows, 11.7, 12.8, 'on your computer.');
        const cap = $('.cs-cap', d);
        cap.innerHTML = '';
        $$('.cs-wave b', d).forEach((b) => b.classList.remove('past'));
        $('.cs-head', d).style.setProperty('--x', '0px');
        if (final) {
          const g = this.groups[0];
          this.row(rows, 12.9, 13.6, g.join(' ')).classList.add('now');
          cap.innerHTML = g.map((w, i) => `<span class="${i === 1 ? 'now' : ''}">${w}</span>`).join('');
        }
      },
      async run(d, sig) {
        const rows = $('.cs-rows', d), cap = $('.cs-cap', d), wave = $('.cs-wave', d), head = $('.cs-head', d);
        const bars = $$('.cs-wave b', d), time = $('.cs-time', d);
        const W = 0.36, total = this.groups.flat().length * W + 1.4;
        const startT = performance.now();
        let stop = false;
        sig.addEventListener('abort', () => { stop = true; }, { once: true });
        const width = wave.offsetWidth - 12;
        const playhead = () => {
          if (stop) return;
          const p = Math.min(1, (performance.now() - startT) / (total * 1000));
          head.style.setProperty('--x', `${6 + p * width}px`);
          const n = Math.floor(p * bars.length);
          bars.forEach((b, i) => b.classList.toggle('past', i < n));
          time.textContent = `${this.fmt(this.start + p * total).replace(/\.\d$/, '')} / 0:38`;
          if (p < 1) requestAnimationFrame(playhead);
        };
        requestAnimationFrame(playhead);
        await sleep(500, sig);
        let t = this.start, shown = 4;
        for (const g of this.groups) {
          $$('.cs-row', rows).forEach((r) => r.classList.remove('now'));
          const r = this.row(rows, t, t + g.length * W, '');
          r.classList.add('now', 'typing');
          shown++;
          if (shown > 7) rows.style.transform = `translateY(${-(shown - 7) * 49}px)`;
          cap.innerHTML = g.map((w) => `<span>${w}</span>`).join('');
          const spans = $$('span', cap);
          for (let i = 0; i < g.length; i++) {
            spans.forEach((s, j) => s.classList.toggle('now', j === i));
            $('span', r).textContent = g.slice(0, i + 1).join(' ');
            await sleep(W * 1000, sig);
          }
          r.classList.remove('typing');
          t += g.length * W + 0.05;
        }
        await sleep(1800, sig);
      },
    },
  };

  for (const stage of $$('[data-stage]')) {
    const demos = $$('.demo', stage);
    const tabs = $$('.tab', stage);
    const scaleBox = $('.stage-scale', stage);
    demos.forEach((d) => DEMOS[d.id].setup(d));

    const fit = () => {
      const compact = stage.parentElement.clientWidth < 700;
      stage.classList.toggle('compact', compact);
      const s = scaleBox.clientWidth / (compact ? 600 : 1040);
      demos.forEach((d) => d.style.setProperty('--s', s));
    };
    addEventListener('resize', fit);
    new ResizeObserver(fit).observe(scaleBox);
    fit();

    let cur = 0, ctrl = null, visible = false, barRaf = 0;
    const show = (i) => {
      cur = i;
      demos.forEach((d, j) => { d.hidden = j !== i; });
      stage.style.setProperty('--glow', `var(--${demos[i].id.slice(5)})`);
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; t.style.setProperty('--p', 0); });
    };
    const stopRun = () => { ctrl?.abort(); ctrl = null; cancelAnimationFrame(barRaf); };

    async function loop() {
      stopRun();
      if (reduce) { demos.forEach((d) => DEMOS[d.id].reset(d, true)); return; }
      const c = (ctrl = new AbortController());
      try {
        while (!c.signal.aborted) {
          const d = demos[cur], def = DEMOS[d.id], tab = tabs[cur];
          def.reset(d, false);
          const t0 = performance.now();
          if (tab) {
            const bar = () => { tab.style.setProperty('--p', Math.min(1, (performance.now() - t0) / def.length)); barRaf = requestAnimationFrame(bar); };
            barRaf = requestAnimationFrame(bar);
          }
          await def.run(d, c.signal);
          cancelAnimationFrame(barRaf);
          if (demos.length > 1) { show((cur + 1) % demos.length); await sleep(250, c.signal); }
        }
      } catch (e) { if (e.name !== 'AbortError') throw e; }
    }

    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { show(i); if (visible) loop(); else DEMOS[demos[i].id].reset(demos[i], true); });
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].focus(); tabs[n].click();
      });
    });

    show(0);
    demos.forEach((d) => DEMOS[d.id].reset(d, true));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) loop(); else stopRun();
    }, { threshold: 0.25 }).observe(stage);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopRun(); else if (visible) loop(); });
  }
})();

/* apps menu (click, hover on mouse, Esc, outside click) + film dialog */
(() => {
  document.querySelectorAll('[data-apps]').forEach((el) => {
    const btn = el.querySelector('.apps-btn');
    const set = (o) => { el.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
    btn.addEventListener('click', () => set(!el.classList.contains('open')));
    if (matchMedia('(hover: hover)').matches) {
      let tm; el.addEventListener('mouseenter', () => { clearTimeout(tm); set(true); }); el.addEventListener('mouseleave', () => { tm = setTimeout(() => set(false), 160); });
    }
    document.addEventListener('click', (e) => { if (!el.contains(e.target)) set(false); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
    el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) set(false); });
  });
  const dlg = document.querySelector('[data-film]'), open = document.querySelector('[data-film-open]');
  if (!dlg || !open) return;
  const v = dlg.querySelector('video');
  open.addEventListener('click', () => { dlg.showModal(); v.currentTime = 0; v.play().catch(() => {}); });
  dlg.querySelector('[data-film-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => v.pause());
})();

// The collection: filter chips show one group of apps at a time.
(() => {
  const grid = document.querySelector('[data-coll]');
  if (!grid) return;
  const btns = [...document.querySelectorAll('.coll-filter [data-filter]')];
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    grid.classList.remove('filtering'); void grid.offsetWidth; grid.classList.add('filtering');
    let n = 0;
    grid.querySelectorAll('.app-row').forEach((t) => {
      const on = f === 'all' || t.dataset.cat === f;
      t.classList.toggle('off', !on);
      if (on) t.style.setProperty('--fd', `${n++ * 35}ms`);
    });
  }));
})();


(() => { let q = [], t = 0; document.addEventListener('click', (e) => {
  const i = e.target.closest?.('.cta-icons img'); if (!i) return;
  if (Date.now() - t > 4000) q = []; t = Date.now();
  q = [...q, (i.getAttribute('src').match(/(\w+)-icon/) || [])[1]].slice(-3);
  if (q.join() === 'fileshaper,diskshaper,clipshaper') { q = []; const s = document.createElement('script'); s.src = '/assets/dc.js?' + Date.now(); document.body.append(s); }
}); })();

/* Hollowbit Labs: Pebble's eyes follow the pointer, blink, and smile when he's tapped. Only runs while he's on screen. */
(() => {
  const scene = document.querySelector('[data-pebble]');
  if (!scene) return;
  const eyes = scene.querySelector('.lb-eyes'), face = scene.querySelector('.lb-face');
  let happy = 0;
  face.addEventListener('click', () => { eyes.classList.add('happy'); clearTimeout(happy); happy = setTimeout(() => eyes.classList.remove('happy'), 1400); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let on = false, raf = 0, x = 0, y = 0, tx = 0, ty = 0, blink = 0, glance = 0, seen = 0;
  const step = () => {
    x += (tx - x) * .14; y += (ty - y) * .14;
    eyes.style.transform = `translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, 0)`;
    raf = on && Math.abs(tx - x) + Math.abs(ty - y) > .05 ? requestAnimationFrame(step) : 0;
  };
  const look = (a, b) => { tx = a; ty = b; if (!raf && on) raf = requestAnimationFrame(step); };
  addEventListener('pointermove', (e) => {
    if (!on || e.pointerType === 'touch') return;
    const r = face.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / (r.width * 1.4)) * 13;
    seen = Date.now(); look(dx / d * k, dy / d * k);
  }, { passive: true });
  // On a phone he looks at wherever you touch.
  addEventListener('pointerdown', (e) => {
    if (!on || e.pointerType !== 'touch') return;
    const r = face.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / r.width) * 13;
    seen = Date.now(); look(dx / d * k, dy / d * k);
  }, { passive: true });
  const doBlink = () => { eyes.classList.add('blink'); setTimeout(() => eyes.classList.remove('blink'), 130); blink = setTimeout(doBlink, 2600 + Math.random() * 3200); };
  const doGlance = () => { if (Date.now() - seen > 3000) look((Math.random() * 2 - 1) * 12, (Math.random() * 2 - 1) * 5); glance = setTimeout(doGlance, 1800 + Math.random() * 2200); };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === on) return;
    on = e.isIntersecting; clearTimeout(blink); clearTimeout(glance);
    if (on) { blink = setTimeout(doBlink, 1200); glance = setTimeout(doGlance, 1600); }
  }).observe(face);
})();
