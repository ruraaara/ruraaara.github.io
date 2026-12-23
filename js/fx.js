// Transisi pita. burst = pita lewat saja, cover = pita menutup layar
{
  const cvs = document.getElementById('fx'), ctx = cvs.getContext('2d'), emb = document.getElementById('fxEmb');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let Wd = 0, Hd = 0, dpr = 1, runs = [], raf = 0;
  const easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const easeO = x => 1 - Math.pow(1 - x, 3);
  const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const satin = (c, gelap, terang, ke = [255, 255, 255]) => [mixc(c, [66, 44, 134], gelap), c, mixc(c, ke, terang)].map(k => rgba(k, .97));
  function size() { dpr = Math.min(1.5, window.devicePixelRatio || 1); Wd = innerWidth; Hd = innerHeight; cvs.width = Math.round(Wd * dpr); cvs.height = Math.round(Hd * dpr); }

  function ribbon(o) {
    // J = sisi yang dilewati pita, T = sisi tempat pita berjajar
    const r = Math.random, J = o.tegak ? Hd : Wd, T = o.tegak ? Wd : Hd;
    const j0 = o.left ? -.2 * J : 1.2 * J, j1 = o.left ? 1.2 * J : -.2 * J, t0 = o.y * T, t1 = t0 + (o.slope || (r() - .5)) * T;
    const [x0, y0, x1, y1] = o.tegak ? [t0, j0, t1, j1] : [j0, t0, j1, t1];
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), f1 = .6 + r() * .9, f2 = 1.6 + r() * 1.4;
    // gelombang dibatasi lebar pita, kalau tidak kainnya terlipat aneh
    const batas = f => Math.pow(L / f, 2) / (30 * o.w);
    return {
      x0, y0, x1, y1, nx: -dy / L, ny: dx / L,
      a1: Math.min(T * (.06 + r() * .1), batas(f1)), f1, p1: r() * 6.28,
      a2: Math.min(T * (.02 + r() * .04), batas(f2)), f2, p2: r() * 6.28, v: .8 + r() * .8,
      w: o.w, k: .45 + r() * .7, ph: r() * 6.28, tv: 1.2 + r() * 1.4,
      d: o.d, len: o.len, front: hex(o.c[0]), petals: o.petals,
      // [gelap, warna, kilau] sisi depan dan belakang
      satin: [satin(hex(o.c[0]), .3, .62), satin(mixc(hex(o.c[1]), [24, 14, 60], .12), .34, .44, [176, 156, 246])]
    };
  }
  const spineAt = (rb, s, t) => {
    const off = rb.a1 * Math.sin(6.283 * rb.f1 * s + rb.p1) + rb.a2 * Math.sin(6.283 * (rb.f2 * s - t * rb.v) + rb.p2);
    return [rb.x0 + (rb.x1 - rb.x0) * s + rb.nx * off, rb.y0 + (rb.y1 - rb.y0) * s + rb.ny * off];
  };
  function drawRibbon(rb, t, run) {
    const local = (t - rb.d) / rb.len;
    if (local <= 0 || local >= 1) return;
    const head = easeO(Math.min(1, local / .6)), tail = easeIO(Math.max(0, (local - .32) / .68));
    if (head - tail < .004) return;
    // lebar + = sisi depan, - = sisi belakang
    const N = 70, P = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, s = tail + (head - tail) * u, p = spineAt(rb, s, t), q = spineAt(rb, s + .003, t);
      let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
      const env = Math.min(1, Math.pow(Math.sin(Math.PI * u), .7) * 1.35), tw = Math.cos(rb.k * s * 6.283 + rb.ph + t * rb.tv), h = rb.w / 2 * env * (tw < 0 ? -1 : 1) * Math.pow(Math.abs(tw), .85);
      P.push([p[0], p[1], h, p[0] + nx * h, p[1] + ny * h, p[0] - nx * h, p[1] - ny * h]);
    }
    const tepi = (T, ix, mulai) => {   // ix = kolom x, ix + 1 = kolom y
      if (mulai) ctx.moveTo(T[0][ix], T[0][ix + 1]); else ctx.lineTo(T[0][ix], T[0][ix + 1]);
      for (let i = 1; i < T.length - 1; i++) ctx.quadraticCurveTo(T[i][ix], T[i][ix + 1], (T[i][ix] + T[i + 1][ix]) / 2, (T[i][ix + 1] + T[i + 1][ix + 1]) / 2);
      ctx.lineTo(T[T.length - 1][ix], T[T.length - 1][ix + 1]);
    };
    const muka = (T, depan) => {
      if (T.length < 3) return;
      const A = T[0], Z = T[T.length - 1], [gelap, kain, kilau] = rb.satin[depan ? 0 : 1];
      if (Math.hypot(Z[0] - A[0], Z[1] - A[1]) < 6) ctx.fillStyle = kain;
      else { const g = ctx.createLinearGradient(A[0], A[1], Z[0], Z[1]); g.addColorStop(0, gelap); g.addColorStop(.26, kain); g.addColorStop(.52, kilau); g.addColorStop(.78, kain); g.addColorStop(1, gelap); ctx.fillStyle = g; }
      ctx.beginPath(); tepi(T, 3, true); tepi(T.slice().reverse(), 5); ctx.closePath(); ctx.fill();
      const n = T.length, i0 = Math.round(n * .14), i1 = Math.round(n * .86);
      if (!depan || i1 - i0 < 4) return;
      const K = T.slice(i0, i1).map((p, i, q) => { const e = rb.w * .02 * Math.sin(Math.PI * i / (q.length - 1)), x = p[0] + (p[3] - p[0]) * .52, y = p[1] + (p[4] - p[1]) * .52, l = Math.abs(p[2]) || 1, vx = (p[3] - p[0]) / l * e, vy = (p[4] - p[1]) / l * e; return [x + vx, y + vy, x - vx, y - vy]; });
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); tepi(K, 0, true); tepi(K.slice().reverse(), 2); ctx.closePath(); ctx.fill();
    };
    let T = [P[0]];
    for (let i = 1; i <= N; i++) {
      const p = P[i - 1], q = P[i];
      if ((p[2] < 0) !== (q[2] < 0)) {
        const k = Math.abs(p[2]) / (Math.abs(p[2]) + Math.abs(q[2]) || 1), x = p[0] + (q[0] - p[0]) * k, y = p[1] + (q[1] - p[1]) * k, silang = [x, y, 0, x, y, x, y];
        T.push(silang); muka(T, p[2] >= 0); T = [silang];
      }
      T.push(q);
    }
    muka(T, P[N][2] >= 0);
    // kelopak yang lepas
    if (rb.petals && local < .7 && Math.random() < .5) {
      const h = P[N], c = Math.random() < .5 ? rb.front : [255, 255, 255];
      run.petals.push({ x: h[0] + (Math.random() - .5) * rb.w * .5, y: h[1] + (Math.random() - .5) * rb.w * .5, vx: (Math.random() - .5) * 2, vy: .6 + Math.random() * 1.6, r: Math.random() * 6.28, vr: (Math.random() - .5) * .2, s: 5 + Math.random() * 7, life: 1, c });
    }
  }
  function star(x, y, s, a, c) {
    ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s * .28, y); ctx.quadraticCurveTo(x, y, x, y + s); ctx.quadraticCurveTo(x, y, x - s * .28, y); ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.moveTo(x - s * .7, y); ctx.quadraticCurveTo(x, y, x, y - s * .22); ctx.quadraticCurveTo(x, y, x + s * .7, y); ctx.quadraticCurveTo(x, y, x, y + s * .22); ctx.quadraticCurveTo(x, y, x - s * .7, y);
    ctx.fill(); ctx.globalAlpha = 1;
  }
  function petal(p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = rgba(p.c); ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.quadraticCurveTo(0, -p.s * .7, p.s, 0); ctx.quadraticCurveTo(0, p.s * .7, -p.s, 0); ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function loop(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, Wd, Hd);
    runs = runs.filter(r => (now - r.t0) / r.dur < 1);
    for (const r of runs) {
      const t = (now - r.t0) / r.dur, ts = (now - r.t0) / 1000;
      if (r.cover) { const fl = Math.max(0, 1 - Math.abs(t - .5) / .16); if (fl > 0) { const g = ctx.createRadialGradient(Wd / 2, Hd / 2, 0, Wd / 2, Hd / 2, Math.max(Wd, Hd) * .75); g.addColorStop(0, `rgba(255,251,242,${fl})`); g.addColorStop(1, rgba(r.tint, fl * .96)); ctx.fillStyle = g; ctx.fillRect(0, 0, Wd, Hd); } }
      for (const rb of r.ribbons) drawRibbon(rb, t, r);
      r.petals = r.petals.filter(p => p.life > 0);
      for (const p of r.petals) { p.x += p.vx; p.y += p.vy; p.vy += .02; p.r += p.vr; p.life -= .012; petal(p); }
      for (const sp of r.sparks) { const k = (t - sp.d) / .45; if (k > 0 && k < 1) star(sp.x, sp.y, sp.s * Math.sin(k * Math.PI), Math.sin(k * Math.PI), sp.c); }
      if (!r.midDone && t >= .5 && r.onMid) { r.midDone = true; r.onMid(); }
      void ts;
    }
    if (runs.length) raf = requestAnimationFrame(loop);
    else { raf = 0; cvs.style.display = 'none'; ctx.clearRect(0, 0, Wd, Hd); }
  }
  const mute = c => c;
  const palette = w => [[w.a, w.d], ['#ffffff', w.a], [w.b, w.d], ['#ffd6ec', w.c], [w.a, w.c]];
  function run(w, o) {
    if (reduce) { if (o.onMid) o.onMid(); return; }
    size(); cvs.style.display = 'block';
    const cols = palette(w), r = Math.random, ribbons = [], tegak = o.cover && Hd > Wd * 1.2;
    for (let i = 0; i < o.n; i++) {
      const y = o.cover ? (i + .5) / o.n * 1.3 - .15 : .08 + r() * .84;
      ribbons.push(ribbon({ left: i % 2 === 0, tegak, y, slope: o.cover ? (i % 2 ? -.35 : .35) : (r() - .5) * .8, w: (o.cover ? (tegak ? Wd : Hd) * (.2 + r() * .12) : 28 + r() * 40), c: cols[i % cols.length], d: o.cover ? r() * .1 : r() * .22, len: o.cover ? .9 : .72 + r() * .2, petals: i % 2 === 0 }));
    }
    const sc = ['#ffffff', '#ffe9a0', '#ffd6ec', '#d8ecff'];
    runs.push({ t0: performance.now(), dur: o.dur, ribbons, petals: [], cover: o.cover, tint: hex(mute(w.a)), sparks: Array.from({ length: o.cover ? 30 : 22 }, () => ({ x: r() * Wd, y: r() * Hd, s: 6 + r() * 14, d: r() * .7, c: sc[Math.floor(r() * 4)] })), onMid: o.onMid, midDone: false });
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function showEmblem(svg, dur) {
    if (!emb || !svg || !window.gsap) return;
    emb.innerHTML = svg;
    const G = window.gsap, d = dur / 1000;
    G.timeline().set(emb, { visibility: 'visible' })
      .fromTo(emb.firstElementChild, { scale: .2, rotation: -40, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: d * .3, ease: 'back.out(2)' }, d * .2)
      .to(emb.firstElementChild, { scale: 1.25, opacity: 0, duration: d * .3, ease: 'power2.in' }, d * .62)
      .set(emb, { visibility: 'hidden' });
  }
  window.FX = {
    burst(w) { run(w, { n: 7, dur: 1600, cover: false }); },
    cover(w, svg) { const dur = 1500; showEmblem(svg, dur); return new Promise(res => run(w, { n: 9, dur, cover: true, onMid: res })); }
  };
  addEventListener('resize', () => { if (raf) size(); });
}
