/* Ánh Nguyệt, Portfolio 2026: interactions */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const stacked = matchMedia('(max-width:1100px)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- nav: colour of the band underneath, hides on the way down ---------- */
  const nav = $('#nav');
  const groups = $$('.pj-grp');
  const bands = $$('[data-band], .pj-grp').map((el) => ({ el, bg: el.dataset.band || getComputedStyle(el).getPropertyValue('--bg').trim() }));
  const spots = ['about', 'projects', 'contact'].map((id) => $('#' + id));
  let lastY = scrollY, queued = false;
  function onScroll() {
    queued = false;
    const y = scrollY;
    if (Math.abs(y - lastY) > 6) { nav.classList.toggle('away', y > lastY && y > 200); lastY = y; }
    let bg = bands[0].bg;
    bands.forEach((b) => { if (b.el.getBoundingClientRect().top <= 30) bg = b.bg; });
    nav.style.setProperty('--band', bg);
    nav.classList.toggle('dark', bg === '#d9213f');
    let cur = '';
    spots.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === cur));
    if (!reduce && !stacked.matches) groups.forEach((g) => {
      const r = g.getBoundingClientRect();
      if (r.bottom > -400 && r.top < innerHeight + 400) g.style.setProperty('--sy', (r.top + r.height / 2 - innerHeight / 2).toFixed(0));
    });
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  /* ---------- drag and throw ---------- */
  let top = 20;
  $$('[data-drag]').forEach((el) => {
    const throws = el.hasAttribute('data-throw');
    let x = 0, y = 0, vx = 0, vy = 0, last = null, raf = 0, box = null;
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
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp }; vx = vy = 0;
      if (throws) measure();
      el.classList.add('held'); el.style.zIndex = ++top;
    });
    el.addEventListener('pointermove', (e) => {
      if (!last) return;
      const dx = e.clientX - last.x, dy = e.clientY - last.y, dt = Math.max(8, e.timeStamp - last.t) / 16;
      x += dx; y += dy;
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

  /* ---------- experience: the work itself follows the pointer ---------- */
  if (mouse && !reduce) {
    const peek = $('#peek');
    $$('.job').forEach((j) => {
      const head = $('h4', j);
      head.addEventListener('pointerenter', () => { peek.src = j.dataset.peek; peek.classList.add('on'); });
      head.addEventListener('pointermove', (e) => { peek.style.translate = `${e.clientX + 24}px ${clamp(e.clientY - 150, 70, innerHeight - 370)}px`; });
      head.addEventListener('pointerleave', () => peek.classList.remove('on'));
    });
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
  groups.forEach((g) => g.classList.add('armed'));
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
    const r = m.getBoundingClientRect(), a = alpha.get(m);
    const px = (cx - r.left) / r.width, py = (cy - r.top) / r.height;
    if (px < 0 || py < 0 || px >= 1 || py >= 1) return false;
    return !a || a.d[(Math.floor(py * a.h) * a.w + Math.floor(px * a.w)) * 4 + 3] > 140;
  }
  const byDepth = [...mocks].sort((p, q) => (+q.style.getPropertyValue('--z') || 1) - (+p.style.getPropertyValue('--z') || 1) || mocks.indexOf(q) - mocks.indexOf(p));
  const under = (e) => e.target.closest('.tx,.res,.pj-sw,.pj-title,.pj-sub,.nav,.lightbox') ? null : byDepth.find((m) => solid(m, e.clientX, e.clientY));
  const pj = $('.pj');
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
    const g = m ? m.closest('.pj-grp') : e.target.closest('.pj-grp');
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
