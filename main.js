/* Ánh Nguyệt — Portfolio 2026 · micro-interactions */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  document.body.classList.add('is-loading');

  /* ---------- split text helpers ---------- */
  function splitScript(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.append(' '); return; }
            const w = document.createElement('span');
            w.style.cssText = 'display:inline-block;white-space:nowrap';
            for (const c of tok) {
              const s = document.createElement('span');
              s.className = 'ch';
              s.setAttribute('aria-hidden', 'true');
              const inner = document.createElement('i');
              inner.textContent = c;
              s.append(inner);
              s.style.setProperty('--i', i++);
              w.append(s);
            }
            frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  }
  $$('.script-title').forEach(splitScript);

  function fillHero(el, text, start) {
    [...text].forEach((c, k) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      s.style.setProperty('--i', start + k);
      el.append(s);
    });
  }
  fillHero($('.hw1'), 'port', 0);
  fillHero($('.hw2'), 'folio', 4);
  // jelly on hover / tap
  $$('.hw .ch').forEach((ch) => {
    const go = () => {
      if (ch.classList.contains('jelly')) return;
      ch.classList.add('jelly');
      ch.addEventListener('animationend', () => ch.classList.remove('jelly'), { once: true });
    };
    ch.addEventListener('pointerenter', go);
    ch.addEventListener('pointerdown', go);
  });

  /* ---------- loader ---------- */
  const loader = $('#loader');
  const bar = $('.loader-bar i');
  let loaded = false;
  const started = performance.now();
  function finishLoad() {
    if (loaded) return;
    loaded = true;
    bar.style.transform = 'scaleX(1)';
    const wait = Math.max(0, 1100 - (performance.now() - started));
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('ready');
      if (window.scrollY < 10) requestAnimationFrame(onScroll);
      setTimeout(() => loader.remove(), 1600);
    }, wait + 250);
  }
  bar.style.transform = 'scaleX(.3)';
  setTimeout(() => (bar.style.transform = 'scaleX(.65)'), 400);
  if (document.readyState === 'complete') finishLoad();
  else addEventListener('load', finishLoad);
  setTimeout(finishLoad, 4500);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.matches('.metric')) countUp($('b', e.target));
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .script-title, .rule, .metric').forEach((el) => io.observe(el));

  /* ---------- count-up ---------- */
  function countUp(b) {
    if (!b || b.dataset.done) return;
    b.dataset.done = '1';
    const text = b.textContent.trim();
    const m = text.match(/^([^\d]*)(\d[\d,.]*)(.*)$/);
    if (!m || reduce) return;
    const [, pre, numStr, suf] = m;
    const dec = (numStr.split('.')[1] || '').length;
    const comma = numStr.includes(',');
    const target = parseFloat(numStr.replace(/,/g, ''));
    const fmt = (v) => {
      let s = v.toFixed(dec);
      if (comma) { const [i, d] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); }
      return pre + s + suf;
    };
    b.setAttribute('aria-label', text);
    const dur = 1500 + Math.min(1000, target > 1000 ? 600 : 0);
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      b.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step); else b.textContent = text;
    };
    b.textContent = fmt(0);
    requestAnimationFrame(step);
  }

  /* ---------- progress, active section, theme colour ---------- */
  const progress = $('#progress i');
  const dots = $('#dots');
  const sections = $$('[data-theme-color]');
  const navLinks = $$('[data-nav]');
  const ind = $('#navInd');
  const dotLinks = $$('[data-dot]');
  let activeNav = null, activeSec = null, ticking = false;

  function moveInd() {
    const a = $('.nav-links a.on');
    if (!a) { ind.style.width = '0px'; return; }
    ind.style.width = a.offsetWidth + 'px';
    ind.style.left = a.offsetLeft + 'px';
  }
  function navKey(sec) {
    const id = sec.id;
    if (id === 'top') return 'top';
    if (id === 'about') return 'about';
    if (id === 'contact') return 'contact';
    return 'projects';
  }
  function onScroll() {
    ticking = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? clamp(scrollY / h, 0, 1) : 0})`;
    const line = innerHeight * 0.4;
    let cur = sections[0];
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) cur = s; });
    if (cur !== activeSec) {
      activeSec = cur;
      root.style.setProperty('--ac', cur.dataset.themeColor);
      ind.style.background = cur.dataset.themeColor === '#7cd0ac' ? '#3f9f7b' : (cur.id === 'top' ? '#e93b53' : cur.dataset.themeColor);
      dotLinks.forEach((d) => d.classList.toggle('on', d.dataset.dot === cur.id));
      const inCases = /^p\d$/.test(cur.id);
      dots.classList.toggle('show', inCases);
    }
    const k = navKey(cur);
    if (k !== activeNav) {
      activeNav = k;
      navLinks.forEach((a) => a.classList.toggle('on', a.dataset.nav === k));
      moveInd();
    }
    toTop && toTop.classList.toggle('on', scrollY > innerHeight);
  }
  const toTop = $('#toTop');
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { moveInd(); onScroll(); });
  onScroll();
  toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* clicking a project card: scroll + little arrive pulse on the case */
  $$('[data-go]').forEach((a) => a.addEventListener('click', () => {
    const t = document.getElementById(a.dataset.go);
    if (!t) return;
    a.classList.add('flash');
    setTimeout(() => a.classList.remove('flash'), 800);
    setTimeout(() => { t.classList.remove('arrive'); void t.offsetWidth; t.classList.add('arrive'); }, 650);
  }));

  /* ---------- custom cursor ---------- */
  const dot = $('#cursorDot'), ring = $('#cursorRing');
  const ringLabel = $('span', ring);
  const m = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2, nx: 0, ny: 0, sx: 0, sy: 0 };
  if (finePointer && !reduce) {
    root.classList.add('has-cursor');
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      m.x = e.clientX; m.y = e.clientY;
      m.nx = e.clientX / innerWidth - 0.5; m.ny = e.clientY / innerHeight - 0.5;
    }, { passive: true });
    document.addEventListener('pointerover', (e) => {
      const lab = e.target.closest('[data-cursor]');
      const link = e.target.closest('a,button,[data-tilt="6"].polaroid');
      ring.classList.toggle('label', !!lab);
      ring.classList.toggle('link', !!link && !lab);
      dot.classList.toggle('hide', !!lab);
      ringLabel.textContent = lab ? lab.dataset.cursor : '';
    });
    document.addEventListener('pointerdown', () => ring.classList.add('down'));
    document.addEventListener('pointerup', () => ring.classList.remove('down'));
    document.addEventListener('mouseleave', () => { dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = ''; ring.style.opacity = ''; });
  }

  /* one shared animation loop: cursor + mouse parallax */
  const heroItems = $$('.hero-stage > span[data-depth]');
  const blobs = $$('.blob[data-depth], .pink-blob[data-depth]');
  function loop() {
    m.rx = lerp(m.rx, m.x, 0.18); m.ry = lerp(m.ry, m.y, 0.18);
    if (root.classList.contains('has-cursor')) {
      dot.style.transform = `translate(${m.x}px,${m.y}px)`;
      ring.style.transform = `translate(${m.rx}px,${m.ry}px)`;
    }
    if (!reduce) {
      m.sx = lerp(m.sx, m.nx, 0.06); m.sy = lerp(m.sy, m.ny, 0.06);
      heroItems.forEach((el) => {
        const d = +el.dataset.depth;
        el.style.translate = `${(-m.sx * d * 1.6).toFixed(2)}px ${(-m.sy * d * 1.6).toFixed(2)}px`;
      });
      blobs.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const d = +el.dataset.depth;
        const sy = (r.top + r.height / 2 - innerHeight / 2) * d / 260;
        el.style.transform = `translate3d(${(m.sx * d * 1.8).toFixed(1)}px,${(m.sy * d * 1.2 - sy).toFixed(1)}px,0)`;
      });
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------- 3D tilt + glare ---------- */
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach((el) => {
      const max = +el.dataset.tilt || 6;
      const extra = el.id === 'polaroid' ? ' rotate(0.8deg)' : '';
      let raf = 0;
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) scale(1.015)${extra}`;
        });
      });
      el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.transform = ''; });
    });
  }
  $$('.glass').forEach((g) => g.addEventListener('pointermove', (e) => {
    const r = g.getBoundingClientRect();
    g.style.setProperty('--gx', e.clientX - r.left + 'px');
    g.style.setProperty('--gy', e.clientY - r.top + 'px');
  }));

  /* ---------- magnetic ---------- */
  if (finePointer && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      const pull = el.matches('.notch-btn') ? 0.25 : 0.35;
      let anim;
      const host = el.matches('.notch-btn') ? el.closest('.pcard') : el;
      host.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * pull;
        const dy = (e.clientY - (r.top + r.height / 2)) * pull;
        if (anim) { anim.cancel(); anim = null; }
        el.style.translate = `${clamp(dx, -14, 14)}px ${clamp(dy, -14, 14)}px`;
      });
      host.addEventListener('pointerleave', () => {
        const from = el.style.translate || '0px 0px';
        anim = el.animate([{ translate: from }, { translate: '0px 0px' }], { duration: 650, easing: 'cubic-bezier(.34,1.56,.64,1)' });
        el.style.translate = '';
      });
    });
  }

  /* ---------- ripple ---------- */
  $$('[data-ripple]').forEach((el) => el.addEventListener('pointerdown', (e) => {
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.append(s);
    s.addEventListener('animationend', () => s.remove());
  }));

  /* ---------- sparkle burst ---------- */
  const PALETTE = ['#fe455e', '#ff8fa0', '#ffd24d', '#ffffff', '#e93b53', '#7cd0ac'];
  function burst(x, y, n = 16, spread = 150) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      b.className = 'burst';
      const size = 10 + Math.random() * 18;
      b.style.setProperty('--s', size + 'px');
      b.style.setProperty('--c', PALETTE[(Math.random() * PALETTE.length) | 0]);
      b.innerHTML = '<svg><use href="#spark"/></svg>';
      document.body.append(b);
      const ang = Math.random() * Math.PI * 2, dist = spread * (0.45 + Math.random() * 0.75);
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 30;
      const rot = (Math.random() - 0.5) * 540;
      const a = b.animate([
        { transform: `translate(${x}px,${y}px) scale(0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${x + dx * 0.7}px,${y + dy * 0.7}px) scale(1.1) rotate(${rot * 0.6}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${x + dx}px,${y + dy + 50}px) scale(.2) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' });
      a.onfinish = () => b.remove();
    }
  }

  /* polaroid: wobble + hearts */
  const pol = $('#polaroid');
  pol?.addEventListener('click', (e) => {
    pol.classList.remove('wobble'); void pol.offsetWidth; pol.classList.add('wobble');
    burst(e.clientX, e.clientY, 14, 130);
  });
  pol?.addEventListener('animationend', (e) => { if (e.animationName === 'wobble') pol.classList.remove('wobble'); });
  /* software tiles: spin */
  $$('.tools button').forEach((b) => b.addEventListener('click', (e) => {
    b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin');
    burst(e.clientX, e.clientY, 8, 90);
  }));
  /* skill pills: tiny pop on click */
  $$('.skill-pills span').forEach((s) => s.addEventListener('click', (e) => burst(e.clientX, e.clientY, 6, 70)));
  /* thank you */
  $('#thankTitle')?.addEventListener('click', (e) => burst(e.clientX, e.clientY, 34, 260));
  /* cover: click anywhere on the stage */
  $('#heroStage')?.addEventListener('click', (e) => burst(e.clientX, e.clientY, 18, 180));

  /* ---------- copy to clipboard + toast ---------- */
  const toast = $('#toast');
  let tt;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => toast.classList.remove('show'), 1900);
  }
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async (e) => {
    e.preventDefault(); e.stopPropagation();
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch { const t = document.createElement('textarea'); t.value = v; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove(); }
    showToast(`Copied ${v}`);
    burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 8, 80);
  }));

  /* ---------- keyboard: ←/→ jump between projects ---------- */
  const caseIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  addEventListener('keydown', (e) => {
    if (e.target.matches('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!activeSec || !/^p\d$/.test(activeSec.id)) return;
    const i = caseIds.indexOf(activeSec.id);
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null || next < 0 || next >= caseIds.length) return;
    document.getElementById(caseIds[next]).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
})();
