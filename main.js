/* Ánh Nguyệt, Portfolio 2026: interactions */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const stacked = matchMedia('(max-width:1100px), (max-height:599px)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- nav: colour of the band underneath, hides on the way down ---------- */
  const nav = $('#nav');
  const pj = $('.pj'), stage = $('#stage'), dock = $('#dock');
  const groups = $$('.pj-grp');
  const bands = $$('[data-band], .pj-grp').map((el) => ({ el, bg: el.dataset.band || getComputedStyle(el).getPropertyValue('--bg').trim() }));
  const spots = ['about', 'projects', 'contact'].map((id) => $('#' + id));
  let lastY = scrollY, queued = false;

  /* ---------- the stage: scroll position decides which project is on and how far it has come in ----------
     pos -1 is the opening title, 0 to 5 the projects, 6 the red cloth that the contact section lands on. */
  const dockLinks = $$('a', dock);
  let current = -1;
  const pos = () => (scrollY - pj.offsetTop) / innerHeight - 1;
  function play() {
    if (stacked.matches) return;
    const p = clamp(pos(), -1, 6);
    stage.style.setProperty('--i', clamp((p + 1) * 1.5, 0, 1).toFixed(3));
    stage.style.setProperty('--f', clamp((p - 5) * 1.1 - 0.08, 0, 1).toFixed(3));
    groups.forEach((g, i) => {
      const d = p - i, live = d > -1 && d < 1;
      g.classList.toggle('live', live);
      if (!live) return;
      g.style.zIndex = i + 1;
      g.style.setProperty('--e', reduce ? 1 : clamp(d + 1, 0, 1).toFixed(3));
      g.style.setProperty('--o', reduce ? 0 : clamp(d * 2.1, 0, 1).toFixed(3));
      const t = clamp((d + 0.92) / 0.72, 0, 1);
      g.style.setProperty('--iris', (reduce ? +(d > -0.5) : t * t).toFixed(3));
    });
    current = Math.round(p);
    dock.classList.toggle('on', p > -0.4 && p < 5.5);
    dock.style.setProperty('--show', clamp(p < 0 ? 1 + p * 2.5 : 1 - (p - 5) * 2.5, 0, 1).toFixed(2));
    dockLinks.forEach((a, i) => {
      a.classList.toggle('on', i === current);
      a.style.setProperty('--l', clamp(1 - Math.abs(p - i), 0, 1).toFixed(3));
      a.style.setProperty('--from', p > i ? '100%' : '0%');
      if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    dock.style.setProperty('--dc', current === 2 ? '#fff' : '#241519');
    const scene = groups[clamp(current, 0, 5)];
    stage.parentElement.style.backgroundColor = current < 0 ? '' : getComputedStyle(scene).getPropertyValue('--bg');
  }
  function onScroll() {
    queued = false;
    const y = scrollY;
    if (Math.abs(y - lastY) > 6) { nav.classList.toggle('away', y > lastY && y > 200); lastY = y; }
    let bg = bands[0].bg;
    bands.forEach((b) => { if (b.el.getBoundingClientRect().top <= 30) bg = b.bg; });
    nav.classList.toggle('cloth', bg === 'cloth');
    nav.classList.toggle('top', y < 20);
    if (bg !== 'cloth') nav.style.setProperty('--band', bg);
    const pinned = !stacked.matches && y >= pj.offsetTop - 30 && y < pj.offsetTop + 7 * innerHeight - 30;
    nav.classList.toggle('clear', pinned);
    if (pinned) nav.classList.remove('cloth');
    nav.classList.toggle('dark', !pinned && bg === '#c91c39');
    let cur = '';
    spots.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === cur));
    play();
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  /* ---------- one scroll, one project ---------- */
  const stop = (k) => pj.offsetTop + (k + 1) * innerHeight;
  let moving = 0, lastWheel = 0, lastSize = 0, freeAt = 0;
  function go(y, ms = 1150) {
    cancelAnimationFrame(moving);
    const from = scrollY, t0 = performance.now();
    if (reduce) ms = 1;
    const step = (t) => {
      const q = clamp((t - t0) / ms, 0, 1);
      scrollTo({ top: from + (y - from) * (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2), behavior: 'instant' });
      if (q < 1) moving = requestAnimationFrame(step); else { moving = 0; freeAt = t + 380; }
    };
    moving = requestAnimationFrame(step);
  }
  /* where a push in this direction leads, or null when the page should scroll by itself */
  function next(dir) {
    if (stacked.matches) return null;
    const p = pos();
    if (dir > 0) return p < -1.5 || p >= 5.99 ? null : stop(clamp(Math.floor(p + 0.01) + 1, 0, 6));
    if (p <= -1.01 || p > 6.01) return null;
    const k = Math.ceil(p - 0.01) - 1;
    return k < 0 ? stop(-1) - innerHeight : stop(k);
  }
  addEventListener('wheel', (e) => {
    if (e.ctrlKey || $('#lb').classList.contains('open') || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    const now = performance.now(), size = Math.abs(e.deltaY);
    // the tail of a trackpad flick keeps sending ever smaller events: those are not a new push
    const tail = now - lastWheel < 120 && size <= lastSize;
    lastWheel = now; lastSize = size;
    if (moving) { e.preventDefault(); return; }
    const y = next(Math.sign(e.deltaY));
    if (y === null) return;
    e.preventDefault();
    if (size < 4 || (tail && now < freeAt)) return;
    go(y);
  }, { passive: false });
  addEventListener('keydown', (e) => {
    if ($('#lb').classList.contains('open') || e.target.closest('input') || e.altKey || e.ctrlKey || e.metaKey) return;
    const onButton = e.target.closest('button,a,[role=button]');
    const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key] || (e.key === ' ' && !onButton ? (e.shiftKey ? -1 : 1) : 0);
    const y = dir && next(dir);
    if (!dir || y === null) return;
    e.preventDefault();
    if (!moving) go(y);
  });
  /* scrollbar and touch: settle on the nearest project once the movement stops */
  let rest = 0, touching = false;
  addEventListener('touchstart', () => { touching = true; cancelAnimationFrame(moving); moving = 0; }, { passive: true });
  addEventListener('touchend', () => { touching = false; settle(); }, { passive: true });
  function settle() {
    clearTimeout(rest);
    rest = setTimeout(() => {
      const p = pos();
      if (moving || touching || stacked.matches || p <= -0.75 || p >= 6) return;
      if (Math.abs(p - Math.round(p)) * innerHeight > 2) go(stop(Math.round(p)), 700);
    }, 170);
  }
  addEventListener('scroll', settle, { passive: true });
  /* links into the stage: a pinned scene has no scroll position of its own */
  function jump(hash) {
    const k = { '#projects': 0, '#contact': 6 }[hash] ?? (/^#p[1-6]$/.test(hash) ? +hash[2] - 1 : null);
    if (k === null || stacked.matches) return false;
    const far = Math.abs(pos() - k) > 1.6;
    if (far && !reduce) { scrollTo({ top: stop(k) - Math.sign(k - pos()) * innerHeight * 0.95, behavior: 'instant' }); }
    go(stop(k));
    return true;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && !e.defaultPrevented && jump(a.hash)) { e.preventDefault(); history.replaceState(null, '', a.hash); }
  });
  addEventListener('load', () => { if (location.hash) jump(location.hash); });
  addEventListener('hashchange', () => jump(location.hash));

  /* ---------- drag and throw ---------- */
  let top = 20;
  $$('[data-drag]').forEach((el) => {
    const throws = el.hasAttribute('data-throw');
    let x = 0, y = 0, travel = 0, vx = 0, vy = 0, last = null, raf = 0, box = null;
    const put = () => { el.style.setProperty('--dx', x + 'px'); el.style.setProperty('--dy', y + 'px'); };
    const measure = () => {
      const p = el.offsetParent.getBoundingClientRect();
      box = { l: -el.offsetLeft, t: -el.offsetTop, r: p.width - el.offsetLeft - el.offsetWidth, b: p.height - el.offsetTop - el.offsetHeight };
    };
    const glide = () => {
      x += vx; y += vy; vx *= 0.95; vy *= 0.95;
      if (x < box.l || x > box.r) { x = clamp(x, box.l, box.r); vx *= -0.7; }
      if (y < box.t || y > box.b) { y = clamp(y, box.t, box.b); vy *= -0.7; }
      put();
      if (Math.hypot(vx, vy) > 0.2) raf = requestAnimationFrame(glide);
    };
    el.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      cancelAnimationFrame(raf); el.setPointerCapture(e.pointerId);
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp }; vx = vy = travel = 0;
      if (throws) measure();
      el.classList.add('held'); el.style.zIndex = ++top;
    });
    el.addEventListener('pointermove', (e) => {
      if (!last) return;
      const dx = e.clientX - last.x, dy = e.clientY - last.y, dt = Math.max(8, e.timeStamp - last.t) / 16;
      x += dx; y += dy; travel += Math.hypot(dx, dy);
      vx = vx * 0.4 + (dx / dt) * 0.6; vy = vy * 0.4 + (dy / dt) * 0.6;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      put();
    });
    const drop = (e) => {
      if (!last) return;
      const still = e.timeStamp - last.t > 90;
      last = null; el.classList.remove('held');
      if (throws && !reduce && !still) glide();
    };
    // a drag is not a click: only follow the link when the thing was not moved
    el.addEventListener('click', (e) => { if (travel > 6) e.preventDefault(); });
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
  });

  /* ---------- polaroid: leans to the pointer, turns over on click ---------- */
  const pol = $('#polaroid');
  pol.addEventListener('click', () => {
    pol.classList.remove('live');
    const on = pol.getAttribute('aria-pressed') !== 'true';
    pol.setAttribute('aria-pressed', on);
  });
  if (mouse && !reduce) {
    pol.addEventListener('pointermove', (e) => {
      const r = pol.parentElement.getBoundingClientRect();
      pol.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(1) + 'deg');
      pol.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(1) + 'deg');
    });
    pol.addEventListener('pointerleave', () => { pol.style.removeProperty('--rx'); pol.style.removeProperty('--ry'); });
  }

  /* ---------- vouchers: click to tear one off, a fresh one is printed ---------- */
  $$('.cp').forEach((c) => c.addEventListener('click', () => {
    const p = $('.cp-in', c);
    if (reduce || c.dataset.busy) return;
    c.dataset.busy = '1'; c.style.zIndex = 9;
    const side = Math.random() < 0.5 ? -1 : 1;
    p.animate([
      { transform: 'rotate(0)', opacity: 1 },
      { transform: `translate(${side * 12}px,10px) rotate(${side * 9}deg)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${side * 90}px,${innerHeight * 0.7}px) rotate(${side * 70}deg)`, opacity: 0 }
    ], { duration: 900, easing: 'cubic-bezier(.5,0,.8,.6)' }).onfinish = () => {
      p.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 500, easing: 'steps(9)' });
      c.style.zIndex = ''; delete c.dataset.busy;
    };
  }));

  /* ---------- mockups: entrance, tilt, depth, lightbox ---------- */
  const mocks = $$('.pm');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1 });
  mocks.forEach((m) => io.observe(m));

  /* Mockup files have wide transparent margins, so hit-test the drawn pixels instead of the box. */
  const alpha = new Map();
  function solid(m, cx, cy) {
    const img = $('img', m);
    if (!img.complete || !img.naturalWidth) return false;
    if (!alpha.has(m)) {
      const c = document.createElement('canvas'); c.width = 120; c.height = Math.round(120 * img.naturalHeight / img.naturalWidth);
      const x = c.getContext('2d', { willReadFrequently: true });
      try { x.drawImage(img, 0, 0, c.width, c.height); alpha.set(m, { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data }); }
      catch { alpha.set(m, null); }
    }
    const r = img.getBoundingClientRect(), a = alpha.get(m);
    const px = (cx - r.left) / r.width, py = (cy - r.top) / r.height;
    if (px < 0 || py < 0 || px >= 1 || py >= 1) return false;
    return !a || a.d[(Math.floor(py * a.h) * a.w + Math.floor(px * a.w)) * 4 + 3] > 140;
  }
  const byDepth = [...mocks].sort((p, q) => (+q.style.getPropertyValue('--z') || 1) - (+p.style.getPropertyValue('--z') || 1) || mocks.indexOf(q) - mocks.indexOf(p));
  const under = (e) => e.target.closest('.tx,.res,.pj-sw,.pj-title,.dock,.nav,.lightbox') ? null : byDepth.find((m) => m.closest('.pj-grp') === groups[current] && solid(m, e.clientX, e.clientY));
  let hot = null;
  const cool = () => { if (!hot) return; hot.classList.remove('hot'); hot.style.removeProperty('--rx'); hot.style.removeProperty('--ry'); hot = null; pj.style.cursor = ''; };
  if (mouse) pj.addEventListener('pointermove', (e) => {
    if (stacked.matches) return;
    const m = under(e);
    if (m !== hot) { cool(); hot = m; if (m) { m.classList.add('hot'); pj.style.cursor = 'zoom-in'; } }
    if (reduce) return;
    if (m) {
      const r = m.getBoundingClientRect();
      m.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 14).toFixed(1) + 'deg');
      m.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(1) + 'deg');
    }
    const g = groups[current];
    if (g) {
      const r = g.getBoundingClientRect();
      g.style.setProperty('--nx', clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1).toFixed(2));
      g.style.setProperty('--ny', clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1).toFixed(2));
    }
  });
  pj.addEventListener('pointerleave', cool);

  const lb = $('#lb'), lbImg = $('#lbImg'), cap = $('#lbCap');
  let list = [], at = 0, back = null;
  const show = (i) => {
    at = (i + list.length) % list.length;
    const s = $('img', list[at]);
    lbImg.src = s.src; lbImg.alt = s.alt; cap.textContent = s.alt;
  };
  const open = (m, x, y) => {
    const g = m.closest('.pj-grp');
    list = $$('.pm', g); back = m;
    lb.style.setProperty('--lbg', getComputedStyle(g).getPropertyValue('--bg'));
    lb.style.setProperty('--ox', x + 'px'); lb.style.setProperty('--oy', y + 'px');
    const many = list.length > 1; $('#lbPrev').hidden = $('#lbNext').hidden = !many;
    show(list.indexOf(m));
    lb.classList.add('open'); document.body.classList.add('lb-open');
    $('#lbClose').focus({ preventScroll: true });
  };
  const close = () => { lb.classList.remove('open'); document.body.classList.remove('lb-open'); back?.focus({ preventScroll: true }); back?.blur(); };
  pj.addEventListener('click', (e) => { const m = e.target.closest('.pm') || under(e); if (m) open(m, e.clientX, e.clientY); });
  mocks.forEach((m) => m.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); open(m, innerWidth / 2, innerHeight / 2);
  }));
  $('#lbClose').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => show(at - 1));
  $('#lbNext').addEventListener('click', () => show(at + 1));
  lbImg.addEventListener('click', close);
  addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'Tab') {
      const f = $$('button:not([hidden])', lb), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- parcel: the company name goes into the letter and the email ---------- */
  const co = $('#co'), out = $('#coOut'), stamp = $('#stamp');
  co.addEventListener('input', () => { out.textContent = co.value.trim() || 'your company'; });
  $('#parcel').addEventListener('submit', (e) => {
    e.preventDefault();
    const n = co.value.trim();
    location.href = 'mailto:Nanhnguyet960@gmail.com?subject=' + encodeURIComponent(n ? `Hello from ${n}` : 'Hello Nguyệt');
  });

  /* ---------- copy ---------- */
  const toast = $('#toast');
  let tt;
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { ok = false; }
    if (ok && b.closest('.parcel')) { stamp.classList.remove('hit'); void stamp.offsetWidth; stamp.classList.add('hit'); }
    toast.textContent = ok ? `Copied ${b.dataset.copy}` : `Copy this: ${b.dataset.copy}`;
    toast.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2200);
  }));
})();
