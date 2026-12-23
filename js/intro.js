// Animasi pembuka
{
  const G = window.gsap;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.getElementById('intro');
  const fx = document.getElementById('fxi'), c = fx.getContext('2d');
  const sig = document.getElementById('sigil');
  const flash = intro.querySelector('.flash');
  const skipBtn = document.getElementById('skip');
  const { star4 } = window.ART;
  const bell = x => 40 - 92 * Math.exp(-x * x / 1800);

  const st = { beacon: 0, line: 0, open: 0, stars: 0, pts: 0, ptsOut: 0, link: 0, linkOut: 0, gather: 0, shock: 0, burst: 0 };
  let W = 0, H = 0, dpr = 1, tl = null, running = false, swapped = false;
  let starsI = [], P = [], GP = [], B = [], curve = [], star = { x: 0, y: 0 }, ctr = { x: 0, y: 0 };
  const clamp = x => Math.max(0, Math.min(1, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = seed => { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${a})`;

  function buildSigil() {
    let ticks = '';
    for (let k = 0; k < 72; k++) { const a = k * 5 * Math.PI / 180, r2 = k % 6 ? 136 : 143; ticks += `<line x1="${(Math.sin(a) * 130).toFixed(1)}" y1="${(-Math.cos(a) * 130).toFixed(1)}" x2="${(Math.sin(a) * r2).toFixed(1)}" y2="${(-Math.cos(a) * r2).toFixed(1)}"/>`; }
    let d = '';
    for (let i = 0; i <= 60; i++) { const x = -92 + 184 * i / 60; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + bell(x).toFixed(1); }
    const sg = [-60, -30, 30, 60].map(x => `<line x1="${x}" y1="40" x2="${x}" y2="${bell(x).toFixed(1)}"/>`).join('');
    sig.innerHTML = `<defs><radialGradient id="sGlow"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#FFE3F6" stop-opacity=".65"/><stop offset="1" stop-color="#B292CC" stop-opacity="0"/></radialGradient></defs>
      <circle class="s-glow" cx="0" cy="-74" r="64" fill="url(#sGlow)"/>
      <circle class="s-ring s-draw" r="124"/><circle class="s-ring2 s-draw" r="100"/>
      <g class="s-ticks">${ticks}</g>
      <line class="s-base" x1="-104" y1="40" x2="104" y2="40"/>
      <g class="s-sig">${sg}</g>
      <path class="s-curve-w" d="${d}"/><path class="s-curve" d="${d}"/>
      <g class="s-sat"><circle cx="0" cy="-124" r="5"/></g>
      <path class="s-star" d="${star4(0, -74, 17)}" stroke="#2B2357" stroke-width="1"/>`;
  }
  function setup() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr);
    const r = rand(5), sc = ['#FFFFFF', '#FFF1B5', '#FFD6F2', '#CFEFFF'];
    starsI = Array.from({ length: Math.round(W * H / 2000) }, () => ({ x: r() * W, y: r() * H, s: .4 + r() * 1.4, a: .3 + r() * .7, p: r() * 6.28, c: sc[Math.floor(r() * 4)] }));
    const rc = sig.getBoundingClientRect(), k = rc.width / 300;
    ctr = { x: rc.left + rc.width / 2, y: rc.top + rc.height / 2 };
    const map = (x, y) => ({ x: ctr.x + x * k, y: ctr.y + y * k });
    curve = [];
    for (let i = 0; i <= 80; i++) { const x = -92 + 184 * i / 80; curve.push(map(x, bell(x))); }
    P = Array.from({ length: 11 }, (_, i) => { const x = -84 + 168 * i / 10, tp = map(x, bell(x)); return { sx: W * (.12 + .76 * r()), sy: ctr.y + (r() - .5) * H * .28, tx: tp.x, ty: tp.y, d: r() * .4, c: sc[i % 4] }; });
    star = map(0, -74);
    const gc = ['#FFFFFF', '#FFD6F2', '#CFEFFF', '#FFE9A8'];
    GP = Array.from({ length: 170 }, () => ({ a: r() * 6.283, r0: Math.max(W, H) * (.38 + .42 * r()), d: r() * .45, s: .7 + r() * 1.8, c: gc[Math.floor(r() * 4)] }));
    const pal = ['#FFB8EC', '#B292CC', '#9ACAE5', '#FFFFFF', '#FFE9A8', '#C9B8FF', '#FFD2DD', '#8FD8FF'];
    B = Array.from({ length: 70 }, () => ({ a: r() * 6.283, v: .22 + r() * 1.05, r: 14 + r() * 58, c: pal[Math.floor(r() * pal.length)], d: r() * .22, bub: r() < .5 }));
  }
  function glow(x, y, rad, a, col = '190,235,255') {
    const g = c.createRadialGradient(x, y, 0, x, y, rad * 4);
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.25, `rgba(${col},${a * .55})`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, rad * 4, 0, 6.2832); c.fill();
  }
  function draw() {
    const t = performance.now() / 1000;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1;
    if (st.stars > 0) { for (const s of starsI) { c.globalAlpha = st.stars * s.a * (.7 + .3 * Math.sin(t * 2.2 + s.p)); c.fillStyle = s.c; c.fillRect(s.x, s.y, s.s, s.s); } c.globalAlpha = 1; }
    if (st.pts > 0 && st.ptsOut < 1) for (const p of P) { const e = 1 - Math.pow(1 - clamp((st.pts - p.d) / .6), 3); if (e > 0) glow(lerp(p.sx, p.tx, e), lerp(p.sy, p.ty, e), 2, Math.min(1, e * 2) * (1 - st.ptsOut), '255,214,242'); }
    if (st.link > 0 && st.linkOut < 1) {
      const n = Math.max(2, Math.round(st.link * curve.length));
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const [w, al, col] of [[9, .2, '#FFB8EC'], [1.8, .95, '#FFF1B5']]) { c.strokeStyle = col; c.globalAlpha = al * (1 - st.linkOut); c.lineWidth = w; c.beginPath(); for (let j = 0; j < n; j++) { const q = curve[j]; if (j) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); } c.stroke(); }
      c.globalAlpha = 1;
    }
    if (st.gather > 0 && st.gather < 1) {
      for (const p of GP) { const e = clamp((st.gather - p.d) / .55); if (e <= 0 || e >= 1) continue; const ee = e * e, rr = p.r0 * (1 - ee), an = p.a + ee * 2.4; c.globalAlpha = Math.sin(e * Math.PI) * .9; c.fillStyle = p.c; c.beginPath(); c.arc(star.x + Math.cos(an) * rr, star.y + Math.sin(an) * rr * .8, p.s, 0, 6.2832); c.fill(); }
      c.globalAlpha = 1;
    }
    if (st.shock > 0 && st.shock < 1) { c.globalAlpha = (1 - st.shock) * .9; c.strokeStyle = '#FFE3F6'; c.lineWidth = 2 + 16 * (1 - st.shock); c.beginPath(); c.arc(star.x, star.y, st.shock * Math.hypot(W, H) * .75, 0, 6.2832); c.stroke(); c.globalAlpha = 1; }
    if (st.burst > 0) for (const b of B) {
      const e = clamp((st.burst - b.d) / .78); if (e <= 0) continue;
      const ee = 1 - Math.pow(1 - e, 3), dist = ee * b.v * Math.max(W, H) * .7;
      const x = star.x + Math.cos(b.a) * dist, y = star.y + Math.sin(b.a) * dist, rr = b.r * (.25 + 3.4 * ee), al = Math.min(1, e * 5);
      if (!b.bub) { const g = c.createRadialGradient(x - rr * .3, y - rr * .35, rr * .05, x, y, rr); g.addColorStop(0, hexA(b.c, .95 * al)); g.addColorStop(.7, hexA(b.c, .55 * al)); g.addColorStop(1, hexA(b.c, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 6.2832); c.fill(); }
      else { const g = c.createRadialGradient(x, y, rr * .5, x, y, rr); g.addColorStop(0, hexA(b.c, 0)); g.addColorStop(1, hexA(b.c, .42 * al)); c.fillStyle = g; c.beginPath(); c.arc(x, y, rr, 0, 6.2832); c.fill(); c.strokeStyle = hexA(b.c, .9 * al); c.lineWidth = 1.6; c.stroke(); c.fillStyle = `rgba(255,255,255,${.85 * al})`; c.beginPath(); c.ellipse(x - rr * .38, y - rr * .42, rr * .17, rr * .09, -.7, 0, 6.2832); c.fill(); }
    }
    if (st.open < 1) { const half = H / 2 * (1 - st.open); c.fillStyle = '#0B0A2A'; c.fillRect(0, 0, W, half); c.fillRect(0, H - half, W, half); }
    if (st.line > 0) {
      const lw = W / 2 * st.line, g = c.createLinearGradient(W / 2 - lw, 0, W / 2 + lw, 0);
      g.addColorStop(0, 'rgba(255,184,236,0)'); g.addColorStop(.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(154,202,229,0)');
      for (const [h, al] of [[8, .16], [1.4, .95]]) { c.globalAlpha = al * (1 - clamp(st.open * 3)); c.fillStyle = g; c.fillRect(W / 2 - lw, H / 2 - h / 2, lw * 2, h); }
      c.globalAlpha = 1;
    }
    if (st.beacon > 0) glow(W / 2, H / 2, 2 + 1.2 * Math.sin(t * 7), st.beacon, '255,214,242');
  }
  function swapToApp() {
    if (swapped) return;
    swapped = true;
    G.ticker.remove(draw);
    fx.style.visibility = 'hidden'; sig.style.visibility = 'hidden';
    intro.style.background = 'transparent'; intro.style.pointerEvents = 'none';
    window.APP.enter(false);
  }
  function finish() {
    if (tl) tl.kill();
    if (G) G.ticker.remove(draw);
    intro.hidden = true; intro.style.cssText = ''; fx.style.visibility = ''; sig.style.visibility = '';
    document.body.classList.remove('intro-on');
    running = false;
    try { sessionStorage.setItem('dara-intro', '1'); } catch (e) {}
  }
  function skip() {
    if (!running) return;
    if (tl) tl.kill();
    if (!swapped) { swapped = true; G.ticker.remove(draw); window.APP.enter(true); }
    G.to(intro, { opacity: 0, duration: .35, ease: 'power1.out', onComplete: finish });
  }
  function play() {
    if (running) return;
    running = true; swapped = false;
    document.body.classList.add('intro-on');
    window.APP.hide();
    intro.hidden = false; intro.style.cssText = '';
    buildSigil();
    G.set(sig, { xPercent: -50, yPercent: -50, scale: 1, opacity: 1 });
    G.set(flash, { opacity: 0 }); G.set(skipBtn, { opacity: 0 });
    Object.keys(st).forEach(k => { st[k] = 0; });
    setup();
    const q = s => sig.querySelector(s), qa = s => sig.querySelectorAll(s);
    qa('.s-draw').forEach(el => { const L = 2 * Math.PI * el.r.baseVal.value; el.style.strokeDasharray = L; el.style.strokeDashoffset = L; });
    G.set(qa('.s-ticks line'), { opacity: 0 });
    G.set([q('.s-curve'), q('.s-curve-w'), q('.s-sig'), q('.s-sat')], { opacity: 0 });
    G.set(q('.s-base'), { scaleX: 0, transformOrigin: '50% 50%' });
    G.set(q('.s-star'), { scale: 0, rotation: -120, transformOrigin: '50% 50%' });
    G.set(q('.s-glow'), { scale: .3, opacity: 0, transformOrigin: '50% 50%' });
    G.ticker.add(draw);
    tl = G.timeline({ onComplete: finish });
    window.INTRO_TL = tl;
    tl.to(skipBtn, { opacity: 1, duration: .4 }, .3)
      .to(st, { beacon: 1, duration: .35 }, 0)
      .to(st, { line: 1, duration: .6, ease: 'power2.inOut' }, .35)
      .to(st, { beacon: 0, duration: .3 }, .85)
      .to(st, { open: .34, duration: .75, ease: 'power3.inOut' }, .9)
      .to(st, { stars: 1, duration: .9 }, .9)
      .to(st, { pts: 1, duration: 1.1, ease: 'power2.out' }, 1.05)
      .to(st, { link: 1, duration: .75, ease: 'power1.inOut' }, 1.75)
      .to(st, { open: 1, duration: .85, ease: 'power3.inOut' }, 2.3)
      .to(qa('.s-draw'), { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut', stagger: .12 }, 2.3)
      .to(qa('.s-ticks line'), { opacity: .75, duration: .2, stagger: .008 }, 2.4)
      .to(q('.s-base'), { scaleX: 1, duration: .6, ease: 'power2.out' }, 2.45)
      .to([q('.s-curve'), q('.s-curve-w')], { opacity: 1, duration: .4 }, 2.5)
      .to(st, { linkOut: 1, ptsOut: 1, duration: .4 }, 2.55)
      .to(q('.s-sig'), { opacity: 1, duration: .5 }, 2.7)
      .to(q('.s-sat'), { opacity: 1, duration: .2 }, 2.7)
      .fromTo(q('.s-sat'), { rotation: 0 }, { rotation: 300, svgOrigin: '0 0', duration: 1.5, ease: 'power1.inOut' }, 2.7)
      .to(q('.s-star'), { scale: 1, rotation: 0, duration: .7, ease: 'back.out(2.2)' }, 2.75)
      .to(st, { gather: 1, duration: 1, ease: 'power1.in' }, 3.05)
      .to(q('.s-glow'), { scale: 1.4, opacity: 1, duration: 1, ease: 'power2.in' }, 3.05)
      .to(q('.s-star'), { scale: 1.6, duration: 1, ease: 'power2.in' }, 3.05)
      .addLabel('burst', 4.05)
      .add(() => { if (window.FX) window.FX.burst({ a: '#FFB8EC', b: '#FFE27A', c: '#2B1F6B', d: '#9ACAE5' }); }, 'burst')
      .to(st, { shock: 1, duration: .9, ease: 'power2.out' }, 'burst')
      .to(st, { burst: 1, duration: 1.15, ease: 'power2.out' }, 'burst')
      .to(sig, { scale: 1.8, opacity: 0, duration: .5, ease: 'power2.in' }, 'burst')
      .to(q('.s-glow'), { scale: 7, duration: .5, ease: 'power2.in' }, 'burst')
      .to(flash, { opacity: 1, duration: .38, ease: 'power2.in' }, 'burst+=0.5')
      .to(skipBtn, { opacity: 0, duration: .3 }, 'burst+=0.5')
      .add(swapToApp, 'burst+=0.9')
      .to(flash, { opacity: 0, duration: 1, ease: 'power2.out' }, 'burst+=0.95');
  }
  skipBtn.addEventListener('click', skip);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && running) skip(); });
  addEventListener('resize', () => { if (running && !swapped) setup(); });
  window.playIntro = () => { if (G && !reduce) play(); };

  let seen = false;
  try { seen = sessionStorage.getItem('dara-intro') === '1'; } catch (e) {}
  if (!G || reduce || seen) { intro.hidden = true; window.APP.enter(true); }
  else play();
}
