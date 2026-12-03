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

  /* ---------- split script titles into letters ---------- */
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
  $$('.script-title').forEach((el) => {
    splitScript(el);
    // keep the styled first letter glued to the rest of its word (no mid-word wrap)
    $$('.red-first', el).forEach((rf) => {
      const b = rf.nextSibling;
      if (b && b.nodeType === 1 && b.style.display === 'inline-block') b.prepend(rf);
    });
  });

  /* ribbon: duplicate the track content for a seamless loop */
  const track = $('.ribbon-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------- loader ---------- */
  const loader = $('#loader');
  const bar = $('.loader-bar i');
  let loaded = false;
  const started = performance.now();
  function finishLoad() {
    if (loaded) return;
    loaded = true;
    bar.style.transform = 'scaleX(1)';
    const wait = Math.max(0, 1000 - (performance.now() - started));
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('ready');
      requestAnimationFrame(onScroll);
      setTimeout(() => loader.remove(), 1600);
    }, wait + 250);
  }
  bar.style.transform = 'scaleX(.3)';
  setTimeout(() => (bar.style.transform = 'scaleX(.65)'), 400);
  if (document.readyState === 'complete') finishLoad();
  else addEventListener('load', finishLoad);
  setTimeout(finishLoad, 4500);

  /* ---------- count-up ---------- */
  $$('.stats b, .metric b').forEach((b) => { b.dataset.final = b.textContent.trim(); });
  function countUp(b) {
    if (!b || b.hasAttribute('data-static')) return;
    const text = b.dataset.final || b.textContent.trim();
    const m = text.match(/^([^\d]*)(\d[\d,.]*)(.*)$/);
    cancelAnimationFrame(+b.dataset.raf || 0);
    if (!m || reduce) { b.textContent = text; return; }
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
    const dur = target > 1000 ? 1900 : 1400;
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      b.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) b.dataset.raf = requestAnimationFrame(step); else b.textContent = text;
    };
    b.textContent = fmt(0);
    b.dataset.raf = requestAnimationFrame(step);
  }
  const runCounts = (scope) => $$('.metric b', scope).forEach(countUp);

  /* ---------- about: experience / education / certification switch ---------- */
  (() => {
    const seg = $('#seg'); if (!seg) return;
    const btns = $$('button', seg), panes = $$('.seg-panel'), ind = $('#segInd');
    const place = () => { const b = btns.find((x) => x.getAttribute('aria-selected') === 'true'); ind.style.left = b.offsetLeft + 'px'; ind.style.width = b.offsetWidth + 'px'; };
    btns.forEach((b, i) => b.addEventListener('click', () => {
      btns.forEach((x, k) => x.setAttribute('aria-selected', k === i));
      panes.forEach((q, k) => { q.hidden = k !== i; q.classList.toggle('on', k === i); });
      place();
    }));
    place(); addEventListener('load', place); addEventListener('resize', place);
    document.fonts?.ready.then(place);
  })();

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add('in');
      if (t.matches('.stats')) $$('b', t).forEach(countUp);
      if (t.matches('.pj-card')) setTimeout(() => runCounts(t), 350);
      if (t.matches('.pm')) setTimeout(() => t.classList.add('set'), 2200);
      io.unobserve(t);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.pj-grp').forEach((g) => g.classList.add('armed'));
  $$('.reveal, .script-title, .stats, .pj-grp .rv').forEach((el) => io.observe(el));

  /* ---------- progress, active nav, theme colour ---------- */
  const progress = $('#progress i');
  const sections = $$('[data-theme-color]');
  const navLinks = $$('[data-nav]');
  const ind = $('#navInd');
  const toTop = $('#toTop');
  const groups = $$('.pj-grp');
  let activeNav = null, activeSec = null, ticking = false;

  function moveInd() {
    const a = $('.nav-links a.on');
    if (!a) { ind.style.width = '0px'; return; }
    ind.style.width = a.offsetWidth + 'px';
    ind.style.left = a.offsetLeft + 'px';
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
      ind.style.background = cur.dataset.themeColor;
    }
    if (!reduce) groups.forEach((g) => { const r = g.getBoundingClientRect(); if (r.bottom > -400 && r.top < innerHeight + 400) g.style.setProperty('--sy', (r.top + r.height / 2 - innerHeight / 2).toFixed(0)); });
    if (cur.id !== activeNav) {
      activeNav = cur.id;
      navLinks.forEach((a) => a.classList.toggle('on', a.dataset.nav === cur.id));
      moveInd();
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { moveInd(); onScroll(); });
  onScroll();
  toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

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
      const link = e.target.closest('a,button');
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

  /* shared loop: cursor + mouse/scroll parallax */
  const floaters = $$('.badge[data-depth], .orbit li[data-depth]');
  const blobs = $$('.blob[data-depth], .pink-blob[data-depth]');
  function loop() {
    m.rx = lerp(m.rx, m.x, 0.18); m.ry = lerp(m.ry, m.y, 0.18);
    if (root.classList.contains('has-cursor')) {
      dot.style.transform = `translate(${m.x}px,${m.y}px)`;
      ring.style.transform = `translate(${m.rx}px,${m.ry}px)`;
    }
    if (!reduce) {
      m.sx = lerp(m.sx, m.nx, 0.06); m.sy = lerp(m.sy, m.ny, 0.06);
      floaters.forEach((el) => {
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

  /* ---------- 3D tilt ---------- */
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
          el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) scale(1.012)${extra}`;
        });
      });
      el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.transform = ''; });
    });
  }

  /* ---------- mockups: tilt, glare, depth parallax, lightbox ---------- */
  (() => {
    const mks = $$('.pm');
    if (finePointer && !reduce) {
      mks.forEach((el) => {
        let raf = 0;
        el.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = el.getBoundingClientRect();
          const x = clamp((e.clientX - r.left) / r.width, 0, 1), y = clamp((e.clientY - r.top) / r.height, 0, 1);
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            el.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
            el.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
            el.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
            el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
            el.style.setProperty('--gl', '1');
          });
        });
        el.addEventListener('pointerleave', () => {
          cancelAnimationFrame(raf);
          ['--rx', '--ry'].forEach((k) => el.style.removeProperty(k));
          el.style.setProperty('--gl', '0');
        });
      });
      // glass cards: soft spotlight that follows the pointer
      $$('.pj-card').forEach((c) => {
        c.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = c.getBoundingClientRect();
          c.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
          c.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
        });
      });
      // depth parallax: every mockup drifts by its own depth as the pointer moves over its project
      $$('.pj-grp').forEach((st) => {
        st.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = st.getBoundingClientRect();
          st.style.setProperty('--nx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
          st.style.setProperty('--ny', clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1).toFixed(3));
        });
        st.addEventListener('pointerleave', () => { st.style.setProperty('--nx', 0); st.style.setProperty('--ny', 0); });
      });
    }

    const lb = $('#lb'), frame = $('#lbFrame'), img = $('#lbImg'), cap = $('#lbCap');
    let list = [], idx = 0, lastFocus = null;
    const show = (i) => {
      idx = (i + list.length) % list.length;
      const f = list[idx], src = $('img', f);
      img.src = src.currentSrc || src.src;
      img.alt = src.alt; frame.classList.add('clear');
      cap.textContent = src.alt + (list.length > 1 ? `  ·  ${idx + 1} / ${list.length}` : '');
      $('#lbPrev').hidden = $('#lbNext').hidden = list.length < 2;
    };
    const open = (f) => {
      list = $$('.pm', f.closest('.pj-grp'));
      lastFocus = f;
      show(list.indexOf(f));
      lb.classList.add('open'); document.body.classList.add('lb-open');
      $('#lbClose').focus();
    };
    const close = () => { lb.classList.remove('open'); document.body.classList.remove('lb-open'); lastFocus?.focus({ preventScroll: true }); };
    mks.forEach((f) => {
      f.addEventListener('click', (e) => { open(f); if (finePointer && !reduce) burst(e.clientX, e.clientY, 10, 100); });
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(f); } });
    });
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', () => show(idx - 1));
    $('#lbNext').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  })();

  /* ---------- magnetic ---------- */
  if (finePointer && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      let anim;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        if (anim) { anim.cancel(); anim = null; }
        el.style.translate = `${clamp(dx, -12, 12)}px ${clamp(dy, -12, 12)}px`;
      });
      el.addEventListener('pointerleave', () => {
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
  const pol = $('#polaroid');
  pol?.addEventListener('click', (e) => {
    pol.classList.remove('wobble'); void pol.offsetWidth; pol.classList.add('wobble');
    burst(e.clientX, e.clientY, 14, 130);
  });
  pol?.addEventListener('animationend', (e) => { if (e.animationName === 'wobble') pol.classList.remove('wobble'); });
  $$('.tool-btn').forEach((b) => b.addEventListener('click', (e) => {
    b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin');
    burst(e.clientX, e.clientY, 8, 90);
  }));
  $$('.skill-pills span').forEach((s) => s.addEventListener('click', (e) => burst(e.clientX, e.clientY, 6, 70)));
  $('#thankTitle')?.addEventListener('click', (e) => burst(e.clientX, e.clientY, 34, 260));
  $('.badge')?.addEventListener('click', (e) => burst(e.clientX, e.clientY, 12, 110));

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
})();
