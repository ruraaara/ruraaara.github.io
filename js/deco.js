// Hiasan banner dan latar
window.DECO = (() => {
  const S = window.SHP, { f, el, U, taper, W } = S;
  const hx = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const mix = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
  let N = 0;
  const uid = p => p + (++N);
  const tr = (x, y, s = 1, r = 0) => `transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${f(s * 100) / 100})` : ''}"`;
  const P = pts => 'M' + pts.map(p => S.pt(p[0], p[1])).join('L') + 'Z';
  const st = s => s.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('');
  // gradien yang sama dipakai ulang
  let MEMO = null;
  const lin = (s, x1 = 0, y1 = 0, x2 = 0, y2 = 1, user) => {
    const key = MEMO && !user ? s.join() + '|' + [x1, y1, x2, y2].join() : null;
    if (key && MEMO[key]) return ['', MEMO[key]];
    const id = uid('dl'), r = [`<linearGradient id="${id}"${user ? ' gradientUnits="userSpaceOnUse"' : ''} x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}">${st(s)}</linearGradient>`, `url(#${id})`];
    if (key) MEMO[key] = r[1];
    return r;
  };
  const scope = fn => function () { const prev = MEMO; MEMO = {}; try { return fn.apply(this, arguments); } finally { MEMO = prev; } };
  const rad = (s, cx = .36, cy = .32, r = .78) => {
    const key = MEMO && 'r' + s.join() + '|' + [cx, cy, r].join();
    if (key && MEMO[key]) return ['', MEMO[key]];
    const id = uid('dr'), u = `url(#${id})`;
    if (key) MEMO[key] = u;
    return [`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st(s)}</radialGradient>`, u];
  };
  const halo = (x, y, r, c, a = .5, ry = r) => { const [g, u] = rad([[0, c, a], [.32, c, f(a * 56) / 100], [.68, c, f(a * 16) / 100], [1, c, 0]], .5, .5, .5); return `${g}<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(ry)}" fill="${u}"/>`; };
  const clip = (sh, inner) => { const id = uid('dc'); return `<clipPath id="${id}">${sh}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

  // gaya aset: bingkai gelap, isi terang, kontur krem, noise cuma buat benda organik
  const NOISE_L = 'data:image/png;base64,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', NOISE_D = 'data:image/png;base64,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';
  const TEX = `<filter id="gRough" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="7" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2" xChannelSelector="R" yChannelSelector="G"/></filter>`
    + `<pattern id="gNoiseL" width="96" height="96" patternUnits="userSpaceOnUse"><image href="${NOISE_L}" width="96" height="96"/></pattern>`
    + `<pattern id="gNoiseD" width="96" height="96" patternUnits="userSpaceOnUse"><image href="${NOISE_D}" width="96" height="96"/></pattern>`;
  if (typeof document !== 'undefined') {
    const put = () => { if (document.getElementById('gTexDefs')) return; const d = document.createElement('div'); d.innerHTML = `<svg id="gTexDefs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${TEX}</defs></svg>`; document.body.prepend(d.firstChild); };
    document.body ? put() : addEventListener('DOMContentLoaded', put);
  }
  const exp = () => S.state && S.state.exp;
  const rough = svg => svg;
  // makin terang warnanya, makin sedikit butir gelap
  const lumOf = c => { const [r, g, b] = hx(c); return (r * .3 + g * .59 + b * .11) / 255; };
  const noiseOn = (sh, kind = 'l', op, lum = .5) => {
    if (exp()) return '';
    const k = (op || .35) / .35, dk = lum > .82 ? .22 : lum > .62 ? .55 : 1, lt = lum > .82 ? .35 : 1;
    return `<g fill="url(#gNoiseL)" opacity="${f((kind === 'd' ? .22 : .42) * k * lt * 100) / 100}">${sh}</g><g fill="url(#gNoiseD)" opacity="${f((kind === 'd' ? .5 : .3) * k * dk * 100) / 100}">${sh}</g>`;
  };
  // o: rim warna bingkai, rw tebalnya, inset/cw kontur krem, top warna terang, fill cat isi, inner isi tambahan
  function gen(sh, c, o = {}) {
    const rim = o.rim || mix(c, '#1a1240', .42), rw = o.rw != null ? o.rw : 2.2;
    const d = o.inset != null ? o.inset : rw * 1.25, cw = o.cw != null ? o.cw : Math.max(.8, rw * .5), cream = o.cream || mix(c, '#fff8dc', .6);
    const [g1, u1] = lin([[0, mix(rim, '#000000', .12)], [1, mix(rim, c, .22)]], 0, 0, 1, 1);
    const [g2, u2] = o.fill ? ['', o.fill] : lin([[0, mix(c, rim, .2)], [.55, c], [1, mix(c, o.top || '#ffffff', .32)]], 0, 1, .7, 0);
    const id = exp() ? null : uid('gs'), R = id ? `<use href="#${id}"/>` : sh;
    const contour = o.contour === false ? '' : `<g fill="none" stroke="${cream}" stroke-width="${f(2 * (d + cw))}" stroke-linejoin="round">${R}</g><g fill="none" stroke="${u2}" stroke-width="${f(2 * d)}" stroke-linejoin="round">${R}</g>`;
    const out = (id ? `<defs><g id="${id}">${sh}</g></defs>` : '') + g1 + g2 + (rw ? `<g fill="${u1}" stroke="${u1}" stroke-width="${f(2 * rw)}" stroke-linejoin="round">${R}</g>` : '') + `<g fill="${u2}">${R}</g>`
      + clip(sh, contour + (o.inner || '') + (o.hi ? `<g fill="#ffffff" opacity="${o.hiO || .8}">${o.hi}</g>` : '') + (o.noise ? noiseOn('<rect x="-4000" y="-4000" width="9000" height="9000"/>', o.noise, o.nO, lumOf(c)) : '')) + (o.marks || '');
    return o.rough ? rough(out) : out;
  }
  // gabungan lingkaran jadi satu garis luar. items: [x, y, r] atau [x, y, rx, ry]
  // tepi awan lebar: ambil busur yang kelihatan dari tiap bulatan, lalu sambung ke busur terdekat, jadi garisnya gak melipat
  function tepiAwan(items) {
    const busur = [], jarak = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    items.forEach(([x, y, rx, ry = rx], k) => {
      const n = 96, t = Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * Math.PI) * rx, y + Math.sin(i / n * 2 * Math.PI) * ry]);
      const luar = t.map(([a, b]) => items.every(([x2, y2, rx2, ry2 = rx2], j) => j === k || ((a - x2) / rx2) ** 2 + ((b - y2) / ry2) ** 2 > 1));
      for (let i = 0; i < n; i++) if (luar[i] && !luar[(i + n - 1) % n]) { const b = []; for (let q = i; luar[q % n] && b.length < n; q++) b.push(t[q % n]); if (b.length > 3) busur.push(b); }
    });
    const urut = [busur.shift()];
    while (busur.length) { const a = urut[urut.length - 1], z = a[a.length - 1]; let m = 0; busur.forEach((b, i) => { if (jarak(b[0], z) < jarak(busur[m][0], z)) m = i; }); if (urut.length > 2 && jarak(urut[0][0], z) < jarak(busur[m][0], z)) break; urut.push(busur.splice(m, 1)[0]); }
    // ujung busur dipotong dikit biar lekuknya bulat
    return S.closed(urut.flatMap(b => { const e = b.length > 9 ? 2 : 0, c = b.slice(e, b.length - e), m = Math.max(2, Math.round(c.length / 6)); return Array.from({ length: m + 1 }, (_, i) => c[Math.round(i / m * (c.length - 1))]); }));
  }
  function blobPath(items) {
    const E = items.map(([x, y, rx, ry]) => [x, y, rx, ry || rx]);
    let wx = 0, wy = 0, ws = 0; E.forEach(([x, y, rx, ry]) => { const a = rx * ry; wx += x * a; wy += y * a; ws += a; });
    const cx = wx / ws, cy = wy / ws, pts = [];
    E.forEach(([x, y, rx, ry], k) => {
      const n = Math.max(12, Math.round((rx + ry) * .55));
      for (let i = 0; i < n; i++) {
        const a = i / n * 2 * Math.PI, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry;
        if (E.every(([x2, y2, rx2, ry2], j) => j === k || ((px - x2) / rx2) ** 2 + ((py - y2) / ry2) ** 2 > .998)) pts.push([px, py, Math.atan2(py - cy, px - cx)]);
      }
    });
    pts.sort((a, b) => a[2] - b[2]);
    const step = Math.min(...E.map(e => Math.min(e[2], e[3]))) * .42, sm = [];
    pts.forEach(p => { const q = sm[sm.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= step) sm.push(p); });
    while (sm.length > 4 && Math.hypot(sm[0][0] - sm[sm.length - 1][0], sm[0][1] - sm[sm.length - 1][1]) < step * .6) sm.pop();
    return S.closed(sm.map(p => [p[0], p[1]]));
  }
  const marks = (x, y, s, rot, c, cream) => `<g ${tr(x, y, s, rot)} fill="${c}" stroke="${cream}" stroke-width="${f(1.1 / s)}">${el.e(-5.4, -1, 1.7, 5.4, -14)}${el.e(-.6, -2.2, 1.8, 6.2, -3)}${el.e(4.2, -1.4, 1.7, 5.4, 10)}${el.e(8.6, 1.6, 1.6, 4.2, 52)}</g>`;

  function cel(sh, c, o = {}) {
    const line = o.line || mix(c, '#1a1240', .62), off = o.off == null ? 3 : o.off;
    return gen(sh, c, { rim: mix(c, line, .58), rw: (o.lw || 1.4) * 1.35, inset: Math.max(1.1, Math.min(3.2, off * .9)), cw: Math.max(.7, Math.min(1.4, off * .38)), top: o.top, contour: o.contour != null ? o.contour : off >= 1.5, cream: o.cream, inner: o.inner, hi: o.hi, hiO: o.hiO, noise: o.noise === undefined ? 'l' : o.noise, nO: o.nO || .28, rough: o.rough, fill: o.flat ? c : undefined });
  }
  const sparkle = (x, y, s, c = '#ffffff', line = '#6f5fd0') => `<path d="${S.star4(x, y, s, .3)}" fill="${c}" stroke="${mix(line, '#ffffff', .25)}" stroke-width="${f(Math.max(.7, s * .1))}" stroke-linejoin="round" paint-order="stroke"/>`;
  const glow = (x, y, r, c = '#9fe8ff') => `${halo(x, y, r * 3.6, c, .75)}<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#ffffff"/>`;
  function curlEnd(pts, r, dir = 1, turns = 1.15) {
    const [p, q] = pts.slice(-2), a = Math.atan2(q[1] - p[1], q[0] - p[0]), c = [q[0] - Math.sin(a) * r * dir, q[1] + Math.cos(a) * r * dir];
    return pts.concat(S.spiral(c[0], c[1], r, turns, a - Math.PI / 2 * dir, dir, .25, 9).slice(1));
  }

  // sapuan berbulu: k helai sejajar yang pecah di ujung
  function brush(pts, w, o = {}) {
    const { c0, c1 = c0, line, k = 4, fan = .9, lw = 1.5, head = .14, vein = mix(c1, line || '#000000', .3), shine = true, bead = 0, op = 1 } = o;
    const sp = S.sample(pts, 3), M = sp.length, Ls = [0];
    for (let i = 1; i < M; i++) Ls.push(Ls[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
    const tot = Ls[M - 1] || 1, T = Ls.map(v => v / tot);
    const nr = sp.map((p, i) => { const a = sp[Math.max(0, i - 1)], b = sp[Math.min(M - 1, i + 1)]; let nx = a[1] - b[1], ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; return [nx / m, ny / m]; });
    const E = t => Math.sin(Math.PI / 2 * Math.min(1, (t + .03) / head)), bw = w / k * 2.15;
    let body = '', veins = '', hiPts = [], lit = '';
    if (o.lit !== false) {
      const q = []; for (let i = 0; i < M && T[i] <= .8; i++) { const off = -w * .2 * E(T[i]); q.push([sp[i][0] + nr[i][0] * off, sp[i][1] + nr[i][1] * off]); }
      if (q.length > 3) lit = `<path d="${taper(q, t => w * .34 * Math.sin(Math.PI * Math.min(1, (t + .04) / .3) / 2) * Math.pow(Math.max(0, 1 - t), .7), 2)}" fill="${mix(c1, '#ffffff', .5)}" opacity=".6"/>`;
    }
    for (let j = 0; j < k; j++) {
      const u = k === 1 ? 0 : j / (k - 1) * 2 - 1, Lj = 1 - Math.abs(u) * .24 - (j % 2 ? .1 : 0), q = [];
      for (let i = 0; i < M && T[i] <= Lj; i++) {
        const t = T[i], off = u * w * .5 * .55 * E(t) + u * fan * w * .5 * Math.pow(Math.max(0, (t - .6) / .4), 1.6);
        q.push([sp[i][0] + nr[i][0] * off, sp[i][1] + nr[i][1] * off]);
      }
      if (q.length < 3) continue;
      body += el.p(taper(q, s => bw * Math.sin(Math.PI / 2 * Math.min(1, (s + .05) / .14)) * Math.pow(Math.max(0, 1 - s), .38), 2));
      if (q.length > 6) veins += `<path d="${S.open(q.slice(Math.round(q.length * (Math.abs(u) < 1 ? .12 : .3)), Math.round(q.length * .92)))}"/>`;
      if (j === 0) hiPts = q.slice(Math.round(q.length * .1), Math.round(q.length * .55)).map((p, i, a) => { const n = nr[Math.min(M - 1, i + Math.round(q.length * .1))]; return [p[0] - n[0] * bw * .16, p[1] - n[1] * bw * .16]; });
    }
    const [g, u] = lin([[0, c0], [1, c1]], pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1], true);
    const b = bead ? cel(el.c(pts[0][0], pts[0][1], bead), mix(c0, '#ffffff', .25), { line, lw: 1.2, off: bead * .3, hi: el.c(pts[0][0] - bead * .35, pts[0][1] - bead * .35, bead * .25) }) : '';
    return `<g${op < 1 ? ` opacity="${op}"` : ''}>${g}${U(body, u, line, lw)}${lit}${veins ? `<g fill="none" stroke="${vein}" stroke-width="1.2" stroke-linecap="round" opacity=".62">${veins}</g>` : ''}${shine && hiPts.length > 2 ? `<path d="${taper(hiPts, W.lens(Math.max(1.6, bw * .22), .8), 2)}" fill="#ffffff" opacity=".85"/>` : ''}${b}</g>`;
  }
  function smoke(pts, w, o) {
    const sp = S.sample(pts, 3), M = sp.length, branch = (t, side, len) => {
      const i = Math.round(t * (M - 1)), p = sp[i], q = sp[Math.min(M - 1, i + 1)], a = Math.atan2(q[1] - p[1], q[0] - p[0]) + side * .9;
      return brush(curlEnd([[p[0], p[1]], [p[0] + Math.cos(a) * len * .5, p[1] + Math.sin(a) * len * .5], [p[0] + Math.cos(a - side * .5) * len, p[1] + Math.sin(a - side * .5) * len]], len * .22, side, 1.1), w * .42, { c0: o.c0, c1: o.c1, line: o.line, k: 2, fan: .5, lit: false, shine: false });
    };
    return brush(pts.map(([x, y], i) => [x + (i % 2 ? 5 : -5), y + 4]), w * 1.5, { c0: o.mist || o.c1, line: '', k: 3, fan: 1.4, shine: false, lit: false, op: .28 })
      + branch(.38, -1, w * 2.2) + branch(.62, 1, w * 1.8) + brush(pts, w, o);
  }
  function nebula(pts, r, o = {}) {
    const { c = '#6f5ae0', top = '#c8bcff', line = '#22184e', seed = 3 } = o, g = S.rng(seed), R = S.rails(pts, 1, 8), sp = [];
    for (let i = 0, next = 0; i < R.S.length; i++) if (R.L[i] >= next) { sp.push([R.S[i][0], R.S[i][1], R.L[i] / R.tot]); next = R.L[i] + r * (.5 + g() * .3); }
    let sh = '', inn = '', stars = '';
    sp.forEach(p => {
      const t = p[2], rr = r * (.45 + .55 * Math.sin(Math.PI * (.1 + .8 * t))) * (.8 + g() * .4), x = p[0] + (g() - .5) * r * .3, y = p[1] + (g() - .5) * r * .25;
      sh += el.c(x, y, rr); inn += el.c(x - rr * .28, y - rr * .3, rr * .55);
      for (let k = 0; k < 3; k++) { const a = -Math.PI * (.15 + g() * .7), d = rr * (.72 + g() * .2), r2 = rr * (.32 + g() * .2); sh += el.c(x + Math.cos(a) * d, y + Math.sin(a) * d, r2); inn += el.c(x + Math.cos(a) * d - r2 * .25, y + Math.sin(a) * d - r2 * .3, r2 * .5); }
      if (g() < .6) stars += S.star4(x + (g() - .5) * rr, y + (g() - .5) * rr, 2.6 + g() * 3.6, .3);
    });
    return cel(sh, c, { line, top, lw: 1.1, off: r * .2, inner: `<g fill="${mix(top, '#ffffff', .3)}" opacity=".7">${inn}</g><path d="${stars}" fill="#ffffff"/>` });
  }

  // tumbuhan
  function leaf2(x0, y0, x1, y1, w, c = '#86cf6a', line = '#24502e', bend = .12) {
    const d = S.leaf(x0, y0, x1, y1, w, bend), dx = x1 - x0, dy = y1 - y0, cx = (x0 + x1) / 2 - dy * bend, cy = (y0 + y1) / 2 + dx * bend;
    const half = `M${S.pt(x0, y0)}Q${S.pt(cx, cy)} ${S.pt(x1, y1)}L${S.pt(x1 - dy, y1 + dx)}L${S.pt(x0 - dy, y0 + dx)}Z`, L = Math.hypot(dx, dy);
    return gen(`<path d="${d}"/>`, c, { rim: mix(c, line, .55), rw: Math.max(.9, w * .07), contour: false, inner: `<path d="${half}" fill="${mix(c, line, .18)}" opacity=".55"/>` })
      + ln(`M${S.pt(x0 + dx * .08, y0 + dy * .08)}Q${S.pt(cx, cy)} ${S.pt(x1 - dx * .16, y1 - dy * .16)}`, mix(c, '#fff8dc', .6), Math.max(.8, L * .045));
  }
  function vine(pts, o = {}) {
    const { c = '#5c9e4a', line = '#1f4a2c', leaf = '#8fd46e', every = 4, len = 22, tend = 2, seed = 2 } = o, g = S.rng(seed);
    const sp = S.sample(pts, 6), Mx = sp.length;
    let s = U(el.p(taper(pts, W.puff(o.w0 || 6, o.w1 || 2.2), 6)), c, line, 1.1), lv = '';
    for (let i = 4, kk = 0; i < Mx - 2; i += every, kk++) {
      const p = sp[i], q = sp[i + 1], a = Math.atan2(q[1] - p[1], q[0] - p[0]) + (kk % 2 ? 1 : -1) * (.9 + g() * .3), L = len * (.75 + g() * .4);
      lv += leaf2(p[0], p[1], p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L, L * .46, kk % 3 === 1 ? mix(leaf, '#ffffff', .18) : leaf, line, kk % 2 ? .14 : -.14);
      if (kk % tend === 1) { const b = a + (kk % 2 ? -1.9 : 1.9); s += ln(S.open(curlEnd([[p[0], p[1]], [p[0] + Math.cos(b) * 8, p[1] + Math.sin(b) * 8]], 4.5, kk % 2 ? 1 : -1, 1.2)), c, 1.8); }
    }
    return s + lv;
  }

  // benda
  function gem(x, y, s, c = '#b9a0ff', line = '#3c2c8a', frame = '#f4eefc') {
    const t = [x, y - s * 1.3], r = [x + s * .8, y], b = [x, y + s * 1.3], l = [x - s * .8, y], m = [x, y];
    return U(`<path d="${P([[x, y - s * 1.8], [x + s * 1.18, y], [x, y + s * 1.8], [x - s * 1.18, y]])}"/>`, frame, line, 1.1) + U(`<path d="${P([t, r, b, l])}"/>`, c, line, .9)
      + `<path d="${P([t, m, l])}" fill="${mix(c, '#ffffff', .6)}"/><path d="${P([t, r, m])}" fill="${mix(c, '#ffffff', .25)}"/><path d="${P([b, l, m])}" fill="${mix(c, line, .12)}"/><path d="${P([r, b, m])}" fill="${mix(c, line, .38)}"/>`;
  }
  function cloudS(x, y, w, o = {}) {
    const { c = '#ffffff', line = '#4a6ac8', flip = 1 } = o, h = w * .42, sw = o.sw || mix(c, line, .38);
    const nm = c === '#ffffff' ? 'awan-putih' : c === '#fff3d6' ? 'awan-emas' : null;
    if (nm) return aset(nm, x + w * .48, y + w * .44, w * .9, { flip: flip < 0 });
    const X = v => flip > 0 ? x + v : x + w - v;
    const bumps = [[X(w * .27), y + h * .58, h * .4], [X(w * .5), y + h * .4, h * .54], [X(w * .74), y + h * .6, h * .38]];
    const body = `<path d="${blobPath(bumps.concat([[X(w * .5), y + h * .8, w * .4, h * .24]]))}"/>`;
    const tail = el.p(taper([[X(w * .3), y + h * .86], [X(w * .08), y + h * .96], [X(-w * .14), y + h * .78], [X(-w * .2), y + h * .62]], t => h * .3 * Math.pow(1 - t, .7), 3));
    const sp = bumps.filter((_, i) => i !== 1).map(([a, b, r], i) => S.open(S.spiral(a, b + r * .05, r * .5, 1.15, -2.2 + i * 2.6, flip * (i ? -1 : 1), .25, 10))).join('');
    const rim = o.rim || mix(c, line, .42), cream = c === '#ffffff' ? '#ffffff' : mix(c, '#ffffff', .7);
    return (o.ekor === false ? '' : gen(tail, c, { rim, rw: Math.max(1.4, h * .07), contour: false, noise: 'l', nO: .3 }))
      + gen(body, c, { rim, rw: o.rw || Math.max(1.6, h * .08), inset: Math.max(1.6, h * .09), cw: Math.max(1, h * .04), cream, top: '#ffffff', noise: 'l', nO: .3, rough: o.rough !== false, marks: ln(sp, sw, Math.max(1.4, h * .05)) });
  }
  function flame(x, y, h, w, o = {}) {
    const { c = '#ff8a3d', mid = '#ffbe5c', core = '#fff2c2', cool = '#8ff0ff', line = '#8a2a14', lean = 0 } = o;
    const sp = k => [[x, y], [x + w * .2 + lean * h * .12, y - h * .3 * k], [x - w * .16 + lean * h * .3, y - h * .64 * k], [x + lean * h * .55, y - h * k]];
    const prof = a => t => w * a * Math.pow(Math.sin(Math.PI * (.5 + .5 * t)), .9) * (.9 + .1 * Math.sin(t * 11));
    return U(el.p(taper(sp(1), prof(1), 3)) + el.c(x, y - w * .18, w * .46), c, line, 1.2) + `<path d="${taper(sp(.74), prof(.66), 3)}" fill="${mid}"/><path d="${taper(sp(.46), prof(.36), 3)}" fill="${core}"/><path d="${taper(sp(.8).map(([a, b]) => [a - w * .26, b + 2]), t => w * .14 * Math.sin(Math.PI * t), 3)}" fill="${cool}" opacity=".9"/>`;
  }

  // benda kecil gaya pin: warna rata, garis emas setebal TG
  const LOGAM = '#c9a76c', KREM = '#fbf3e1';
  let TG = 1.7;
  const setebal = (w, buat) => { const q = TG; TG = w; try { return buat(); } finally { TG = q; } };
  // [x, y, 1] = sudut tajam
  function kur(p, tutup = true, k = .36) {
    const n = p.length, P = i => p[((i % n) + n) % n], nol = [0, 0], arah = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const T = i => P(i)[2] || (!tutup && (i === 0 || i === n - 1)) ? nol : arah(P(i - 1), P(i + 1));
    let d = 'M' + S.pt(p[0][0], p[0][1]);
    for (let i = 0; i < (tutup ? n : n - 1); i++) { const a = P(i), b = P(i + 1), u = T(i), v = T(i + 1), L = Math.hypot(b[0] - a[0], b[1] - a[1]) * k; d += `C${S.pt(a[0] + u[0] * L, a[1] + u[1] * L)} ${S.pt(b[0] - v[0] * L, b[1] - v[1] * L)} ${S.pt(b[0], b[1])}`; }
    return d + (tutup ? 'Z' : '');
  }
  const bulat = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
  const tipis = s => Math.min(1, Math.pow(s, .5)) / s;
  const tebal = s => TG * tipis(s);
  // bid = bidang bergaris, pol = bidang polos, gar = garis saja
  const benda = (x, y, s, rot, isi, w = 1) => `<g ${tr(x, y, s, rot)} fill="none" stroke="${LOGAM}" stroke-width="${f(TG * w * tipis(s) * 10) / 10}" stroke-linejoin="round" stroke-linecap="round">${isi}</g>`;
  const bid = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`, pol = (d, c, x = '') => `<path d="${d}" fill="${c}" stroke="none"${x}/>`;
  const gar = (d, w = 1, s = 1, c = '') => `<path d="${d}"${w !== 1 ? ` stroke-width="${f(TG * w * tipis(s) * 10) / 10}"` : ''}${c ? ` stroke="${c}"` : ''}/>`;

  function lantern2(x, y, s = 1, o = {}) {
    const { atap = '#6a50bf', hang = 0 } = o;
    return `<g ${tr(x, y, s)}>${halo(0, -2, 46, '#ffb45c', .5, 52)}</g>` + benda(x, y, s, 0, (hang ? gar(`M0 ${f(-50 - hang)}V-49.6`) : '') + `<circle cx="0" cy="-45" r="4.6"/>`
      + bid('M-16 -26C-20 -12 -20 7 -14 20H14C20 7 20 -12 16 -26Z', '#ffdf98') + pol('M-9 -20C-12 -10 -12 6 -8 15H8C12 6 12 -10 9 -20Z', '#fff2cb')
      + bid('M0 -12C5.500 -5 8.500 0 7 6.500C6 11.500 3 14 0 14C-3 14 -6 11.500 -7 6.500C-8 1 -3 -3 0 -12Z', '#f6974b') + pol('M0 0C3 4 3.800 6 3.200 8.600C2.600 11 1.400 12 0 12C-1.400 12 -2.600 11 -3.200 8.600C-3.800 6 -2 4 0 0Z', '#fff2cb')
      + gar('M-10.400 -26C-13.200 -12 -13.200 7 -9.400 20M10.400 -26C13.200 -12 13.200 7 9.400 20', .8, s)
      + bid('M-21.500 -25C-18 -35 -8.500 -39.500 0 -40.400C8.500 -39.500 18 -35 21.500 -25Q0 -29.500 -21.500 -25Z', atap) + gar('M-7 -27C-6.400 -33 -4 -38 0 -40.400C4 -38 6.400 -33 7 -27', .8, s)
      + bid('M-17 20H17L12.500 28H-12.500Z', atap) + bid(bulat(0, 31.600, 3.600), '#f0b85a') + bid('M-3 35.600H3L4.800 52Q0 54 -4.800 52Z', '#f0b85a') + gar('M-.9 37L-1.500 52.400M1 37L1.600 52.400', .7, s));
  }
  function skyLantern(x, y, s = 1, o = {}) {
    const { c = '#f0924c', teduh = mix(c, '#a8375c', .3), lit = '#ffd27a' } = o;
    return `<g ${tr(x, y, s)}>${halo(0, 3, 27, '#ffb45c', .6)}</g>` + benda(x, y, s, 0,
      bid('M-9.600 -9C-6.500 -13.600 6.500 -13.600 9.600 -9C10.800 -2 9.600 5 7.400 10.400Q0 12.600 -7.400 10.400C-9.600 5 -10.800 -2 -9.600 -9Z', c) + pol('M9.600 -9C10.800 -2 9.600 5 7.400 10.400L3.600 11.300C5 4 5.200 -4 4 -12C6.400 -11.600 8.400 -10.700 9.600 -9Z', teduh)
      + pol('M-7.400 10.400C-8.600 6 -6 1.600 0 -1.600C6 1.600 8.600 6 7.400 10.400Q0 12.600 -7.400 10.400Z', lit) + pol('M-3.600 11.200C-4 8 -2.400 5.800 0 4.200C2.400 5.800 4 8 3.600 11.200Q0 11.900 -3.600 11.200Z', '#fff5d2')
      + gar('M-4 -12C-5.300 -4 -5 4 -3.600 11.300M4 -12C5.300 -4 5 4 3.600 11.300', .7, s) + gar('M-9.600 -9C-6.500 -13.600 6.500 -13.600 9.600 -9C10.800 -2 9.600 5 7.400 10.400Q0 12.600 -7.400 10.400C-9.600 5 -10.800 -2 -9.600 -9Z'));
  }
  function plane2(x, y, s = 1, rot = 0, o = {}) {
    const { c = '#ffffff', shade = '#d3dbff', trail = true } = o;
    return benda(x, y, s, rot, (trail ? `<path d="M-36 0C-43 6 -51 5 -58 -3" stroke-dasharray="${f(.1)} ${f(TG * 3 / s)}" stroke-width="${f(TG * 1.5 / s)}" stroke="${mix(c, shade, .25)}"/>` : '')
      + bid('M32 -7L-29 -13.400Q-31 -13.400 -29.400 -11.800L-9 3.400Z', c) + bid('M32 -7L-1 7.200L12 17.400Q14 18.800 15 16.600Z', mix(c, shade, .75)) + bid('M32 -7L-9 3.400L-6.800 15.400Q-6.300 17.400 -5 15.800L-1 7.200Z', mix(shade, '#5a3a2a', .16)));
  }
  function drop2(x, y, s = 1, o = {}) {
    const { c = '#9fd0ff' } = o, d = 'M0 -15.500C2.400 -8 7.600 -2.600 7.600 5A7.600 7.600 0 0 1 -7.600 5C-7.600 -2.600 -2.400 -8 0 -15.500Z';
    return benda(x, y, s, 0, bid(d, c) + pol('M0 -15.500C2.400 -8 7.600 -2.600 7.600 5A7.600 7.600 0 0 1 0 12.600C5 8 4.400 -3 0 -15.500Z', mix(c, '#4a7fd0', .3)) + gar('M-4 4.600C-4 7 -2.800 8.600 -1 9.200', .9, s, '#ffffff') + gar(d));
  }
  function heart2(x, y, s = 1, c = '#ef8fb4') {
    const d = 'M0 9.600C-8.500 4 -11.400 -.6 -10.600 -5C-9.700 -9.600 -3.400 -10.400 0 -5.400C3.400 -10.400 9.700 -9.600 10.600 -5C11.400 -.6 8.500 4 0 9.600Z';
    return benda(x, y, s, 0, bid(d, c) + pol('M0 9.600C8.500 4 11.400 -.6 10.600 -5C10.200 -7 8.800 -8.300 7 -8.700C8.400 -3 5 4 0 9.600Z', mix(c, '#a8375c', .28)) + gar('M-7.400 -3.600C-7.300 -5.300 -6.200 -6.400 -4.600 -6.300', .9, s, mix(c, '#ffffff', .7)) + gar(d));
  }
  const el_ = (x, y, rx, ry, rot = 0) => { const a = rot * Math.PI / 180, dx = f(Math.cos(a) * rx * 10) / 10, dy = f(Math.sin(a) * rx * 10) / 10; return `M${f(x - dx)} ${f(y - dy)}A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(x + dx)} ${f(y + dy)}A${f(rx)} ${f(ry)} ${f(rot)} 1 1 ${f(x - dx)} ${f(y - dy)}Z`; };
  function envelope2(x, y, s = 1, rot = 0, o = {}) {
    const { c = KREM, seal = '#e77a9f' } = o;
    return benda(x, y, s, rot, bid('M-19 -15H19Q22 -15 22 -12V12Q22 15 19 15H-19Q-22 15 -22 12V-12Q-22 -15 -19 -15Z', c) + pol('M-21 13.800L-3 .5H3L21 13.800Q20.300 15 19 15H-19Q-20.300 15 -21 13.800Z', mix(c, '#d9b88a', .3)) + gar('M-21 13.800L-5 1.600M21 13.800L5 1.600', .9, s)
      + bid('M-21.200 -13.800L-2.600 2.600Q0 4.800 2.600 2.600L21.200 -13.800Q20.400 -15 19 -15H-19Q-20.400 -15 -21.200 -13.800Z', mix(c, '#ffffff', .6))) + `<g ${tr(x, y, s, rot)}>${heart2(0, 3.600, .62, seal)}</g>`;
  }
  function planet2(x, y, r, c = '#f3a9d6', ring = '#f0b85a') {
    const k = r / 14, tua = mix(c, '#2a2a7a', .3), muda = mix(c, '#fff8e8', .5), B = bulat(0, 0, 14), tb = TG / k;
    // separuh depan cincin digambar lagi di atas planet
    const cin = d => `<g transform="rotate(-16)" stroke-linecap="butt"><path d="${d}" stroke-width="${f(3.400 + tb * 2)}"/><path d="${d}" stroke="${ring}" stroke-width="3.400"/></g>`;
    return benda(x, y, k, 0, (ring ? cin('M-26.500 0A26.500 7 0 0 1 26.500 0A26.500 7 0 0 1 -26.500 0Z') : '') + bid(B, c) + clip(`<path d="${B}"/>`, pol('M-16 -7C-9 -4.600 -2 -10 6 -7.400C10 -6.200 13 -8 16 -8V-3.400C10 -2 6 -3.400 1 -3.600C-5 -4 -10 -.6 -16 -2.600Z', muda) + pol('M-16 3.400C-8 1.400 -3 6 4 4.200C9 3 12 4.600 16 3.600V8.400C10 10 5 8 -1 8.800C-7 9.600 -11 7 -16 8Z', tua) + pol('M5 -14C10 -5 9 6 0 14.500H15V-14Z', tua, ' opacity=".4"')) + gar(B) + (ring ? cin('M-26.500 0A26.500 7 0 0 0 26.500 0') : ''));
  }
  function yarn2(x, y, r, c = '#f49ac2') {
    const k = r / 20, B = bulat(0, 0, 20);
    return benda(x, y, k, 0, bid(B, c) + clip(`<path d="${B}"/>`, pol('M12 -19C17 -5 10 12 -8 21H22V-20Z', mix(c, '#8e2a6e', .2)) + gar('M-18.400 -9.600C-6 -9 6 3 9.600 18.400M-14.600 -14.600C-1 -12.500 11.500 0 14.600 14.600M-9 -18.600C4 -14.500 15.500 -3.500 18.800 8.500M-2.600 -15.600C1 -18.500 5 -20.600 9 -20.600M4.400 -11C8 -14.600 12 -16.800 16 -16.400M10.400 -5C13 -8.600 16.600 -10.600 20.600 -10M-11.600 -7.600C-13.600 -3 -17 .6 -20.600 2.400M-4.800 -3.400C-7 3 -12.400 8.600 -18.600 10.600M1.400 2.800C-.6 9 -6 14.800 -12.400 17.400M6.400 10.400C5 14.600 1.400 18.800 -3 21', .85, k)) + gar(B));
  }
  function moon2(x, y, r, c = '#ffe29a', rot = 0) {
    const d = 'M6 -19.400A20 20 0 1 0 18.600 7.400C11 11.600 1.500 9.600 -2.600 2.400C-7 -5.400 -3.600 -15 6 -19.400Z';
    return benda(x, y, r / 20, rot, bid(d, mix(c, '#ffffff', .25)) + pol('M-16 -12A20 20 0 0 0 18.600 7.400C17 8.300 15.300 8.900 13.600 9.200C5 15.500 -14 10 -16 -12Z', mix(c, '#d98b4a', .3)) + gar(d));
  }
  function bintang(x, y, r, c = '#ffdc7e', rot = 0) {
    const T = i => { const a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? 5.200 : 10; return [Math.cos(a) * q, Math.sin(a) * q]; }, d = []; let teduh = '';
    for (let i = 0; i < 10; i++) { const p = T(i), a = T(i - 1), b = T(i + 1), k = i % 2 ? .12 : .3; d.push(`${i ? 'L' : 'M'}${S.pt(p[0] + (a[0] - p[0]) * k, p[1] + (a[1] - p[1]) * k)}Q${S.pt(p[0], p[1])} ${S.pt(p[0] + (b[0] - p[0]) * k, p[1] + (b[1] - p[1]) * k)}`); if (i % 2 === 0) teduh += `M0 0L${S.pt(p[0], p[1])}L${S.pt(b[0], b[1])}Z`; }
    const D1 = d.join('') + 'Z';
    return benda(x, y, r / 10, rot, bid(D1, c) + clip(`<path d="${D1}"/>`, pol(teduh, mix(c, '#d98b4a', .3))) + gar(D1));
  }
  function bubble2(x, y, r, c = '#e8f6ff') {
    return `<g ${tr(x, y)}><circle r="${f(r)}" fill="${c}" fill-opacity=".34" stroke="#ffffff" stroke-width="${f(Math.max(1.100, Math.min(1.700, r * .13)))}"/><path d="M${f(-r * .62)} ${f(-r * .1)}A${f(r * .64)} ${f(r * .64)} 0 0 1 ${f(-r * .08)} ${f(-r * .62)}" fill="none" stroke="#ffffff" stroke-width="${f(r * .2)}" stroke-linecap="round"/><path d="M${f(r * .58)} ${f(r * .24)}A${f(r * .64)} ${f(r * .64)} 0 0 1 ${f(r * .2)} ${f(r * .6)}" fill="none" stroke="${mix(c, '#9fb0f0', .4)}" stroke-width="${f(r * .16)}" stroke-linecap="round"/></g>`;
  }
  const paw2 = (x, y, s = 1, rot = 0, c = '#ffc2e0') => benda(x, y, s, rot, `<g fill="${c}">${S.tapak}</g>`);
  const kelopak = (r, n = 5, rot = 0, x = 0, y = 0) => { let d = ''; const lb = 5 / n; for (let i = 0; i < n; i++) { const a = (rot + i * 360 / n) * Math.PI / 180, c = Math.cos(a) * r, q = Math.sin(a) * r, p = (u, v) => S.pt(x + c * u - q * v * lb, y + q * u + c * v * lb); d += `M${S.pt(x, y)}C${p(.3, -.2)} ${p(.5, -.6)} ${p(.95, -.24)}Q${p(1.02, -.13)} ${p(.88, 0)}Q${p(1.02, .13)} ${p(.95, .24)}C${p(.5, .6)} ${p(.3, .2)} ${S.pt(x, y)}Z`; } return d; };
  const bunga = (x, y, r, c = '#ffffff', mid = '#f6c65f', n = 5, rot = -90) => `<g fill="none" stroke="${LOGAM}" stroke-width="${f(Math.max(.8, Math.min(TG, r * .12)) * 10) / 10}" stroke-linejoin="round" stroke-linecap="round">${bid(kelopak(r, n, rot, x, y), c)}${bid(bulat(x, y, r * .25), mid)}</g>`;
  const flower5 = (x, y, r, c, mid, line, rot = -90) => bunga(x, y, r, c, mid, 5, rot);
  function daunGugur(x, y, s = 1, rot = 0, c = '#8bd66b') {
    const d = 'M-14 1.600C-11 -5.600 -3 -9 5 -7C10.600 -5.600 14.600 -2.600 17.400 .8C13 4.600 8 7.600 1 8C-6 8.400 -11.600 6 -14 1.600Z';
    return benda(x, y, s, rot, bid(d, c) + pol('M-14 1.600C-5 -1 6 -.9 17.400 .8C13 4.600 8 7.600 1 8C-6 8.400 -11.600 6 -14 1.600Z', mix(c, '#1f6a4a', .3)) + gar('M-21.400 5.600C-18.600 4 -16.400 2.500 -14 1.600C-5 -1 4 -1 12 .2') + gar('M-6.400 -.3L-2.600 -4.400M.8 -.8L4.800 -4.300M-4 .1L.4 4.600M3.200 -.4L7.200 3.300', .7, s) + gar(d));
  }
  const tunas = (x, y, s = 1, c = '#93cf78') => benda(x, y, s, 0, bid('M0 8C-9.500 7 -14.600 0 -14.600 -9.400C-5 -9.400 1 -3 0 8Z', c) + bid('M0 8C-1.600 -2.600 3.600 -11.400 13.400 -13.600C14.600 -3 9.600 6 0 8Z', mix(c, '#1f6a4a', .2)) + gar('M0 8C-3.400 2.400 -7 -2 -10.400 -5.400M0 8C2.800 1.600 5.800 -3.600 9.600 -8.600', .7, s));
  function fish2(x, y, s = 1, rot = 0, c = '#8fd3ff') {
    const d = kur([[-16.500, 1, 1], [-9, -7.500], [2, -10], [13, -3.500], [17.500, -.4, 1], [13, 3.800], [3, 9], [-9, 7.600]]), tua = mix(c, '#3a5cc0', .34);
    return benda(x, y, s, rot, bid('M15 -.4C18.600 -3 21 -8.600 26.600 -10.400C25.200 -6.400 24.800 -3 25.200 -.4C25 2.400 25.800 6 27 9.400C21.400 8 18.600 3 15 -.4Z', tua) + bid('M-4 -9C-1 -14.600 7 -15.600 11.600 -13.200C9.600 -11 9.400 -8.600 10 -5.400Z', tua) + bid('M1 8.400C3 12.400 7 13 10 12C8.600 10.400 8.600 8 9.400 5.600Z', tua)
      + bid(d, c) + clip(`<path d="${d}"/>`, pol('M-18 3.600C-8 8 6 5.600 18 -.6V12H-18Z', mix(c, '#fff8e8', .72)) + pol('M1.600 -12C5.600 -5 5.600 3 2 11H6.400C10 4 10 -4 6 -11Z', tua)) + gar(d) + gar('M-6.800 -7.800C-4 -3 -4 3.400 -7 7.600', .8, s) + pol(bulat(-11, -1.400, 1.900), '#2b2f6b') + pol(bulat(-11.600, -2, .65), '#ffffff') + pol(el_(-9.400, 2.900, 1.900, 1.100), '#f3a3bf'));
  }
  function capung(x, y, s = 1, rot = 0, c = '#3aa58c') {
    const sy = 'M4 -3C-1.500 -14 -1 -29 8.500 -38C12 -41 17 -39 17.600 -34.500C18.800 -23 13.600 -11 9 -3ZM-1.600 -3C-12 -7 -22.600 -16.500 -27 -27C-28.600 -31.500 -25 -35.200 -20.600 -33.600C-9.500 -29.500 0 -17 4 -4Z', bintik = pol(el_(12.400, -33.600, 3, 1.700, -66) + el_(-21.600, -29, 3, 1.700, 48), mix(c, '#ffffff', .3)), urat = gar('M6.400 -5C6 -14 8 -22 11 -29M9.400 -13L14.400 -19M-1 -5C-7 -9.600 -13 -16 -18 -24.600M-7 -10.400L-6 -17.600', .6, s);
    const sayap = bid(sy, '#e4f6ef', ' fill-opacity=".94"') + bintik + urat, ekor = 'M-4 -2.900C-14 -2.700 -30 -2.300 -45 -2.900Q-48.600 -3 -48.600 0Q-48.600 3 -45 2.900C-30 2.300 -14 2.700 -4 2.900Z', muda = mix(c, '#fff8d8', .5);
    return benda(x, y, s, rot, sayap + `<g transform="scale(1 -1)">${sayap}</g>` + bid(ekor, c) + pol('M-13 -2.600H-19V2.600H-13ZM-26 -2.500H-32V2.500H-26ZM-39 -2.700H-45V2.700H-39Z', muda) + gar(ekor) + bid(el_(2, 0, 9.600, 5.800), c) + pol('M-5 -2C-2 -4.800 6 -4.800 9 -2C5 -1.200 -1 -1.200 -5 -2Z', muda) + bid(bulat(12, 0, 4.200), muda) + bid(bulat(13.800, -3.700, 3.300) + bulat(13.800, 3.700, 3.300), '#2b5f86') + pol(bulat(14.800, -4.700, .9) + bulat(14.800, 2.700, .9), '#ffffff'));
  }
  function balon(x, y, s = 1, o = {}) {
    const { c = '#ff9fc4', c2 = '#fff3dc', telinga = true, tua: tuaan } = o, tua = tuaan || mix(c, '#5b3a86', .3), sisi = [];
    // tepi kanan balon dari puncak ke leher. juring dan jahitan = tepi yang sama, dikali k
    for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI / 2; sisi.push([42 * Math.sin(a), -8 - 42 * Math.cos(a)]); }
    for (let i = 1; i <= 16; i++) { const t = i / 16, u = 1 - t; sisi.push([42 * u * u * u + 126 * u * u * t + 66 * u * t * t + 11 * t * t * t, -8 * u * u * u + 21 * u * u * t + 81 * u * t * t + 42 * t * t * t]); }
    const tepi = (k, balik) => (balik ? sisi.slice().reverse() : sisi).map(([a, b]) => `${f(a * k)} ${f(b)}`).join('L');
    const juring = (a, b, w, x = '') => pol(`M${tepi(a)}L${tepi(b, 1)}Z`, w, x), B = `M${tepi(-1)}L${tepi(1, 1)}Z`;
    const kuping = [-1, 1].map(m => `<g transform="translate(${m * 17} -40) rotate(${m * 14})">${bid('M-8.500 12C-12 -6 -11 -31 0 -31C11 -31 12 -6 8.500 12Z', c2)}${pol('M-4.300 8C-6.500 -5 -6 -23.500 0 -23.500C6 -23.500 6.500 -5 4.300 8Z', c)}</g>`).join('');
    const pita = [-34, -23, -11.500, 0, 11.500, 23, 34].map(q => bulat(q, 19.500 - q * q * .0043, 1.900)).join('');
    const isi = juring(-1, 1, c) + juring(-.78, -.32, c2) + juring(.32, .78, c2) + juring(.78, 1, tua, ' opacity=".45"') + juring(.32, .78, tua, ' opacity=".14"') + gar([-.78, -.32, .32, .78].map(k => 'M' + tepi(k)).join(''), .7, s)
      + bid('M-46 5.500Q0 23.700 46 5.500V15.500Q0 33.700 -46 15.500Z', tua) + pol(pita, '#f8d98a') + ln('M-27 -20C-26 -28 -23 -34 -18.500 -38.500', '#ffffff', 3.200, ' opacity=".85"');
    return benda(x, y, s, 0, (telinga ? kuping : '') + gar('M-10 45L-12 60M10 45L12 60', .8, s) + bid('M0 48C3.600 52 5 54.500 4 57.500H-4C-5 54.500 -3.600 52 0 48Z', '#f6974b') + clip(`<path d="${B}"/>`, isi) + gar(B)
      + bid('M-12.500 41H12.500L10.500 47H-10.500Z', tua) + bid('M-13 60H13L11 72Q10.600 75 7.600 75H-7.600Q-10.600 75 -11 72Z', '#d79a5c') + gar('M-12 66.500H12', .7, s) + bid('M-13.500 57.500H13.500Q15 57.500 15 59.500T13.500 61.500H-13.500Q-15 61.500 -15 59.500T-13.500 57.500Z', '#f3cf98'));
  }

  const injakan = (x, y, s, rot, c, op = .6) => `<g ${tr(x, y, s, rot)} fill="${c}" opacity="${op}">${S.tapak}</g>`;
  function kucing(x, y, s = 1, o = {}) {
    const { c = '#b79af0', tua = '#8a68d6', telinga = '#f3a9c6' } = o, garisMuka = '#3b2a78', muda = mix(c, '#fff6ff', .45), G = (sh, isi) => `<g fill="${isi}">${sh}</g>`, R = (sh, isi) => `<g fill="${isi}" stroke="none">${sh}</g>`;
    const zz = (zx, zy, k) => `<path transform="translate(${zx} ${zy}) scale(${k})" d="M-6 -6H6V-3.200L-1.600 3.200H6V6H-6V3.200L1.600 -3.200H-6Z" fill="${KREM}" stroke-width="${f(TG * .8 / s / k * 10) / 10}"/>`;
    const badan = el.p(S.closed([[-46, 32], [-54, 14], [-44, -8], [-20, -20], [8, -26], [38, -21], [60, -5], [67, 14], [61, 29], [36, 34], [0, 35], [-26, 34]]));
    const ekor = el.p(taper([[60, 4], [77, 12], [80, 26], [62, 35], [38, 33], [18, 26], [6, 28]], t => 15 - 4 * t - 9 * Math.pow(Math.max(0, (t - .86) / .14), 2), 8));
    const ujung = el.p(taper([[31, 32], [18, 26], [6, 28]], t => 13 - 9 * Math.pow(t, 3), 8));
    const loreng = [[-2, -25, -5, -8], [15, -26, 14, -7], [32, -23, 33, -6]].map(([a, b, d, e]) => el.p(taper([[a, b - 2], [(a + d) / 2 + 3, (b + e) / 2], [d, e]], W.lock(8, .7), 6))).join('');
    const kepala = el.p(S.closed([[-78, 6], [-74, -12], [-60, -23], [-42, -26], [-24, -22], [-11, -10], [-8, 8], [-17, 23], [-42, 29], [-68, 23]]));
    const kuping = el.p('M-75 -6C-78 -20 -77 -34 -73 -42Q-71 -46 -67 -43C-60 -38 -53 -31 -48 -23Z') + el.p('M-36 -24C-31 -32 -24 -39 -17 -43Q-13 -45 -11.5 -41C-8 -32 -7 -20 -10 -8Z');
    const dalam = el.p('M-71 -17C-72 -25 -71.5 -31 -70 -35C-65 -32 -61 -28 -58 -23Z') + el.p('M-27 -23C-24 -28 -20 -32 -15.5 -35C-13.5 -30 -13 -24 -14 -16Z');
    const poni = el.p('M-77 -6C-72 -21 -58 -29 -42 -29C-26 -29 -13 -21 -9 -5C-13 -10 -17 -12 -22 -13C-23 -8 -26 -4 -31 -1C-31 -6 -32 -10 -35 -14C-38 -7 -42 -2 -48 1C-48 -5 -49 -10 -51 -14C-55 -10 -59 -7 -65 -5C-64 -9 -64 -11 -64 -14C-69 -12 -73 -10 -77 -6Z');
    const isi = (sh, warna, dl) => G(sh, warna) + clip(sh, dl) + G(sh, 'none'), ekorPenuh = () => isi(ekor, c, R(ujung, tua));
    // ekor digambar dua kali: di belakang badan, lalu bagian bawahnya di depan
    return `<ellipse cx="${f(x + 4 * s)}" cy="${f(y + 36 * s)}" rx="${f(84 * s)}" ry="${f(6 * s)}" fill="#4a2f8a" opacity=".18"/>` + benda(x, y, s, 0, ekorPenuh() + isi(badan, c, R(loreng, tua) + R(el.e(10, 44, 70, 20), mix(c, '#6a48b8', .22))) + clip(el.r(-20, 19, 130, 40), ekorPenuh())
      + G(el.e(-56, 30, 11, 6) + el.e(-33, 31, 11, 6), muda) + G(kuping, c) + R(dalam, telinga) + isi(kepala, c, R(poni, tua))
      + `<g stroke="${garisMuka}" stroke-width="2.200"><path d="M-66 6Q-60 11.5 -54 6M-33 6Q-27 11.5 -21 6"/><path d="M-47.5 12.5Q-45.5 15.5 -43.5 12.8Q-41.5 15.5 -39.5 12.5" stroke-width="1.700"/><path d="M-76 13L-86 11M-75 17L-84 19M-11 13L-1 11M-12 17L-3 19" stroke-width="1.200" opacity=".5"/></g>`
      + R(el.p('M-45.5 9.2H-41.5L-43.5 11.6Z'), '#e77a9f') + `<g fill="#f3a3bf" stroke="none" opacity=".75">${el.e(-67, 14, 5.4, 3)}${el.e(-20, 14, 5.4, 3)}</g>` + zz(4, -42, .9) + zz(18, -56, 1.15)) + `<g ${tr(x, y, s)}>${bintang(-20, -19, 8, '#ffdc7e', 10)}</g>`;
  }

  // buku dan kertas
  function tome2(x, y, s = 1, rot = 0, c = '#8e6bff', o = {}) {
    const { mark = '#e77a9f', flap = false } = o, tua = mix(c, '#241a5e', .42), emas = '#f0c878', K = 'M-22 -25Q-22 -28 -19 -28H19Q22 -28 22 -25V25Q22 28 19 28H-19Q-22 28 -22 25Z';
    return benda(x, y, s, rot, (flap ? bid('M-16 -26C-12 -39 2 -45.600 13 -41C4 -37 -6 -33 -8.600 -26Z', KREM) + bid('M-7 -26C0 -35.600 11 -38.600 21 -33.400C12 -31 4.600 -30 2 -26Z', '#ffffff') : '')
      + bid('M8 26V45L11.400 41.600L14.800 45V26Z', mark) + bid('M-19 -24H25.500Q28 -24 28 -21.500V31Q28 33.500 25.500 33.500H-19Z', tua) + bid('M-19 -23H25V30.500H-19Z', '#f3e4c4') + gar('M22 28.800H-14M23.600 -19V29', .6, s, '#d9c08e')
      + bid(K, c) + pol('M-22 -25Q-22 -28 -19 -28H-13.600V28H-19Q-22 28 -22 25Z', tua) + pol('M-22 -20.400H-13.600V-16.400H-22ZM-22 16.400H-13.600V20.400H-22Z', emas) + gar('M-13.600 -28V28') + gar('M-6.400 -23H14.600Q17.400 -23 17.400 -20.200V20.200Q17.400 23 14.600 23H-6.400Q-9.200 23 -9.200 20.200V-20.200Q-9.200 -23 -6.400 -23Z', .7, s)
      + bid('M22 -16.500V-25Q22 -28 19 -28H10.500ZM22 16.500V25Q22 28 19 28H10.500Z', emas) + bid(bulat(4, 0, 8.800), mix(c, '#ffffff', .3)) + pol(S.star4(4, 0, 7.400, .5), '#fff6dc') + gar(K));
  }
  function openBook2(x, y, s = 1, rot = 0, c = '#7d5cf0', o = {}) {
    const { mark = '#e77a9f', lift = true } = o, tinta = mix(c, KREM, .5), cermin = d => `<g transform="scale(-1 1)">${d}</g>`, tebal = bid('M-44.600 -22V10.800C-28 6.800 -9 9.800 0 17.600V-12.600C-9 -21 -28 -25.600 -44.600 -22Z', '#e2cda2'), hal = c1 => bid('M-44.600 -22V6.200C-28 2.400 -9 5.400 0 13V-12.600C-9 -21 -28 -25.600 -44.600 -22Z', c1);
    return benda(x, y, s, rot, bid('M-49.500 -17Q-49.500 -19 -47.500 -19H47.500Q49.500 -19 49.500 -17V15C31 10.400 11 14 3.400 21.800H-3.400C-11 14 -31 10.400 -49.500 15Z', c) + bid('M-29 8V27L-25.600 23.700L-22.200 27V7.600Z', mark) + tebal + cermin(tebal) + hal('#f6ead0') + cermin(hal('#fffaf0'))
      + gar('M-37 -15.400C-27 -17.200 -16 -15 -7.600 -10.200M-37 -9.400C-27 -11.200 -16 -9 -7.600 -4.200M-37 -3.400C-29 -4.800 -21 -4 -14 -1', .9, s, tinta) + gar('M9 1.600C15 -1.600 24 -3.600 33 -3.200', .9, s, tinta) + bid(bulat(22, -11.400, 5.600), mix(c, '#ffffff', .35)) + pol(S.star4(22, -11.400, 4.600, .5), '#fff6dc')
      + (lift ? bid('M0 -12.600C4 -28.600 17 -39 33 -37.800C25 -33 9.600 -27.600 0 -12.600Z', '#ffffff') : ''));
  }
  function quill2(x, y, s = 1, rot = 0, o = {}) {
    const { c = '#c9b4f6' } = o, d = 'M.6 23C-7 18.600 -12.800 9.400 -12.200 -1L-7.400 -1.200L-11.800 -6.600C-11.600 -19 -4 -33 11 -43C15.400 -32 17 -22 14.800 -11.400L9.800 -9.400L13.800 -6.800C12.200 5 7.600 16 .6 23Z';
    return benda(x, y, s, rot, bid(d, mix(c, '#4a3590', .16)) + pol('M.6 23C-7 18.600 -12.800 9.400 -12.200 -1L-7.400 -1.200L-11.800 -6.600C-11.600 -19 -4 -33 11 -43C5 -24 2 -2 .6 23Z', mix(c, '#ffffff', .6)) + gar('M-3 9L-8 5.600M-1.600 -4L-7.400 -9.600M1.400 -17L-3.600 -22M3.600 5L8 1.400M5.400 -17L10.600 -20.600', .7, s) + gar(d) + gar('M.2 31C1 12 3.400 -14 10.600 -41')
      + bid('M-3.400 29.400H3.600L2.600 35.600H-2.400Z', '#8a6fd0') + bid('M-2.400 35.600H2.600L.1 48.600Z', '#f0c878') + gar('M.1 40V46', .7, s));
  }
  // [lebar, tinggi, tinggi gelombang, banyak gelombang, geser, miring, sudut terlipat?]
  const PAPER = [[46, 34, 7, 1.15, .08, -.16], [38, 44, 5.5, 1.5, .55, .2, 1], [50, 32, 8.5, .95, .5, .24], [36, 46, 6.5, 1.3, 1.02, -.24], [46, 36, 6, 1.7, .3, .14, 1], [40, 42, 8, 1.05, .9, -.1], [48, 34, 7.5, 1.4, .75, -.2]];
  function paper(x, y, s = 1, rot = 0, v = 0, o = {}) {
    const { c = '#fffaf0', back = '#e4d9ee', tinta = '#aaa2d2' } = o, [w, h, A, k, p, sk, lipat] = PAPER[v % PAPER.length];
    const at = (u, t) => [(u - .5) * w + sk * (t - .5) * h, (t - .5) * h + A * Math.sin(Math.PI * (k * u + p)) * (1 - .12 * t)];
    const tepi = (t, u0 = 0, u1 = 1) => { const q = []; for (let i = 0; i <= 8; i++) q.push(at(u0 + (u1 - u0) * i / 8, t)); return q; };
    const atas = tepi(0, 0, lipat ? .8 : 1), bawah = tepi(1), sudut = lipat ? [at(1, .24)] : [];
    const d = S.open(atas) + (lipat ? 'L' + S.pt(...sudut[0]) : '') + 'L' + S.pt(...bawah[8]) + S.open(bawah.slice().reverse()).replace(/^M[^A-Za-z]*/, '') + 'Z';
    let teduh = '', u0 = null; const turun = u => Math.cos(Math.PI * (k * u + p)) > .3, sisi = (u, a, b) => { const q = []; for (let i = 0; i <= 4; i++) { const t = a + (b - a) * i / 4; q.push(at(u + .05 * Math.sin(Math.PI * t), t)); } return q; };
    for (let i = 0; i <= 40; i++) { const u = i / 40, t = turun(u); if (t && u0 == null) u0 = u; if (u0 != null && (!t || i === 40)) { const a = u0 ? u0 : -.2, b = t ? 1.2 : u; teduh += P(sisi(a, -.4, 1.4).concat(sisi(b, 1.4, -.4))); u0 = null; } }
    const baris = [.24, .4, .56, .72].map((t, i) => S.open(tepi(t, .14, i === 3 ? .56 : lipat && i === 0 ? .66 : .86))).join('');
    return benda(x, y, s, rot, bid(d, c) + (teduh ? clip(`<path d="${d}"/>`, pol(teduh, back)) : '') + gar(baris, .85, s, tinta) + gar(d) + (lipat ? bid(`M${S.pt(...at(.8, 0))}L${S.pt(...at(.79, .25))}L${S.pt(...at(1, .24))}Z`, mix(back, '#ffffff', .4)) : ''));
  }

  // isi pemandangan
  function angin(x, y, s = 1, dir = 1, c = '#ffffff', c2 = '#dcebff') {
    const h = (pts, r, w, d, putar) => taper(curlEnd(pts, r, d, putar), t => w * Math.min(1, t * 4 + .1) * Math.pow(Math.max(0, 1 - t), .5), 4);
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * dir * 100) / 100} ${f(s * 100) / 100})"><path d="${h([[-196, 22], [-130, 6], [-58, 14], [4, 2]], 23, 8.5, -1, 1.2)}" fill="${c}"/><path d="${h([[-150, 40], [-84, 27], [-20, 33], [40, 26]], 15, 6, 1, 1.15)}" fill="${c2}"/><path d="${taper([[-118, -8], [-72, -17], [-22, -12]], W.lens(4.4, .9), 4)}" fill="${c2}"/><path d="${taper([[-60, 50], [-24, 45], [14, 50]], W.lens(3.6, .9), 4)}" fill="${c}"/></g>`;
  }
  // h = tinggi, arah 1 ke kanan, -1 ke kiri
  function padi(x, y, h, arah = 1, seed = 1, o = {}) {
    const { daun = ['#62ad5c', '#8acb6c', '#4a9550'], c = '#f3c562', line = '#b98a45', batang = 3, helai = 6, searah = false } = o, g = S.rng(seed);
    let bl = '', bd = '', tulang = '', bt = '', bulir = '', terang = '';
    for (let i = 0; i < helai; i++) {
      const b = x + (g() - .5) * h * .12, m = (!searah && i % 3 === 2 ? -1 : 1) * arah, L = h * (.22 + g() * .3), t = h * (.5 + g() * .32);
      const p = [[b, y], [b + m * L * .16, y - t * .55], [b + m * L * .56, y - t], [b + m * L * 1.08, y - t * .84], [b + m * L * 1.42, y - t * .56]];
      const d = taper(p, q => h * .034 * Math.min(1, q * 4 + .35) * Math.pow(1 - q, .6), 5);
      if (i % 2) bl += d; else bd += d;
      tulang += taper(p, q => h * .005 * Math.pow(1 - q, .4), 5);
    }
    for (let i = 0; i < batang; i++) {
      const b = x + (i - (batang - 1) / 2) * h * .035, m = (i === 1 && batang > 2 ? -.8 : 1) * arah, H = h * (1 - i * .13), L = h * (.2 + g() * .07);
      const p = [[b, y], [b + m * L * .1, y - H * .5], [b + m * L * .34, y - H * .86], [b + m * L * .84, y - H], [b + m * L * 1.36, y - H * .87], [b + m * L * 1.62, y - H * .62]];
      bt += taper(p, W.lock(h * .013, .35), 5);
      const sp = S.sample(p, 12), n0 = Math.round(sp.length * .5), N1 = sp.length - 1, jarak = 2;
      for (let k = n0; k <= N1; k += jarak) for (const sisi of k + jarak > N1 ? [0] : [-1, 1]) {
        const [px, py] = sp[k], q = sp[Math.min(N1, k + 1)], z = sp[Math.max(0, k - 1)], a = Math.atan2(q[1] - z[1], q[0] - z[0]), t = (k - n0) / (N1 - n0), gl = h * .056 * (1 - t * .22), ga = a + sisi * .5;
        const gx = px + Math.cos(a + sisi * 1.57) * h * .008, gy = py + Math.sin(a + sisi * 1.57) * h * .008, ex = gx + Math.cos(ga) * gl, ey = gy + Math.sin(ga) * gl, nx = -Math.sin(ga), ny = Math.cos(ga);
        bulir += taper([[gx, gy], [(gx + ex) / 2, (gy + ey) / 2], [ex, ey]], W.lens(h * .029, .62), 5);
        terang += taper([[gx + (ex - gx) * .2 - nx * h * .005, gy + (ey - gy) * .2 - ny * h * .005], [gx + (ex - gx) * .55 - nx * h * .006, gy + (ey - gy) * .55 - ny * h * .006], [gx + (ex - gx) * .84 - nx * h * .002, gy + (ey - gy) * .84 - ny * h * .002]], W.lens(h * .008, .7), 3);
      }
    }
    return `<path d="${bd}" fill="${daun[2]}"/><path d="${bt}" fill="${mix(daun[1], '#e8d27a', .35)}"/><path d="${bl}" fill="${daun[1]}"/><path d="${tulang}" fill="${mix(daun[1], '#ffffff', .5)}" opacity=".7"/><path d="${bulir}" fill="${c}" stroke="${line}" stroke-width="${f(Math.max(1, h * .0042) * 10) / 10}" stroke-linejoin="round" paint-order="stroke"/><path d="${terang}" fill="${mix(c, '#fff6d6', .7)}"/>`;
  }
  function galaksi(x, y, R, o = {}) {
    const { seed = 3, rot = -16, pipih = .46, c = ['#fff1cf', '#b79cff', '#7fb4ff', '#ff9fd8'], lengan = 2, putar = 1.05, op = 1, bintang = 420 } = o, g = S.rng(seed), cr = Math.cos(rot * Math.PI / 180), sr = Math.sin(rot * Math.PI / 180);
    const isi = c.map((k, i) => rad(i ? [[0, k, .34], [.5, k, .12], [1, k, 0]] : [[0, '#ffffff', .95], [.16, k, .8], [.5, c[1], .3], [1, c[1], 0]], .5, .5, .5));
    const pos = (r, a) => { const p = Math.cos(a) * r, q = Math.sin(a) * r * pipih; return [x + p * cr - q * sr, y + p * sr + q * cr]; }, gauss = () => (g() + g() + g() - 1.5) / 1.5;
    let kabut = '', T = ['', '', ''], kilau = '';
    for (let j = 0; j < lengan; j++) for (let i = 0; i < 20; i++) {
      const t = i / 19, a = j * 2 * Math.PI / lengan + t * putar * 2 * Math.PI, [px, py] = pos(R * (.08 + .88 * t), a), q = R * (.13 + .15 * Math.sin(Math.PI * (t * .8 + .14)));
      kabut += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(q * 1.25)}" ry="${f(q * .8)}" transform="rotate(${rot} ${f(px)} ${f(py)})" fill="${isi[1 + (i + j) % 3][1]}"/>`;
    }
    for (let i = 0; i < bintang; i++) {
      const t = Math.pow(g(), .75), a = (i % lengan) * 2 * Math.PI / lengan + t * putar * 2 * Math.PI, [px, py] = pos(R * (.06 + .94 * t) + gauss() * R * .1 * (.5 + t), a + gauss() * .3), k = g();
      if (k > .975) kilau += S.star4(px, py, 4 + g() * 3); else T[k > .86 ? 2 : k > .5 ? 1 : 0] += `M${f(px)} ${f(py)}h.01`;
    }
    const [ix, iy] = [x, y];
    return `<g opacity="${op}">${isi.map(q => q[0]).join('')}${kabut}<ellipse cx="${f(ix)}" cy="${f(iy)}" rx="${f(R * .36)}" ry="${f(R * .22)}" transform="rotate(${rot} ${f(ix)} ${f(iy)})" fill="${isi[0][1]}"/>`
      + T.map((d, i) => d ? `<path d="${d}" fill="none" stroke="${['#dfe6ff', '#ffffff', '#fff3d0'][i]}" stroke-width="${[1.2, 1.8, 2.6][i]}" stroke-linecap="round" opacity="${[.55, .8, .95][i]}"/>` : '').join('') + `<path d="${kilau}" fill="#ffffff"/></g>`;
  }

  // aliran banner: papan x 150-664 y 58-166, pin di (104, 112). hasilnya [belakang, tengah, depan]
  const PAPAN = { EX: 104, EY: 112, BX0: 150, BX1: 664, BY0: 58, BY1: 166, BM: 112 };
  const { EX, EY, BX1, BY0, BY1, BM } = PAPAN, dk = (c, t = .22) => mix(c, '#000000', t);
  const bandPath = (outer, inner) => S.open(outer) + 'L' + S.open(inner.slice().reverse()).slice(1) + 'Z';
  // side -1 tepi atas, 1 tepi bawah. crests = [[x, tinggi, lebar]]
  function edge(side, x0, x1, o = {}) {
    const { inset = 8, base = 8, amp = 3, crests = [], seed = 1, n = 44 } = o, y0 = side < 0 ? BY0 : BY1, outer = [], inner = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, e = Math.sin(Math.PI / 2 * Math.min(1, t / .12)) * Math.sin(Math.PI / 2 * Math.min(1, (1 - t) / .1));
      let h = base + amp * Math.sin(x / 37 + seed) + amp * .4 * Math.sin(x / 13 + seed * 2.3);
      for (const [cx, ch, cw] of crests) { const d = (x - cx) / cw; if (d > -1 && d < 1) h += ch * (d < 0 ? Math.pow(Math.cos(d * Math.PI / 2), 1.3) : Math.pow(1 - d, 1.7)); }
      outer.push([x, y0 + side * h * e]); inner.push([x, y0 - side * (inset + Math.sin(x / 23 + seed)) * e]);
    }
    return { d: bandPath(outer, inner), outer, inner, y0, side };
  }
  const near = (E, x) => E.outer.reduce((bi, p, j) => Math.abs(p[0] - x) < Math.abs(E.outer[bi][0] - x) ? j : bi, 0);
  function edgeArt(E, c0, c1, line, o = {}) {
    const s = E.side, [g, u] = lin([[0, c1], [1, c0]], 0, E.y0 + s * 26, 0, E.y0 - s * 9, true), n = E.outer.length;
    const along = (k, a, b) => S.open(E.outer.slice(Math.round(a * n), Math.round(b * n)).map((p, i) => { const q = E.inner[i + Math.round(a * n)]; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; }));
    const flow = [[.42, .06, .42], [.42, .5, .9], [.68, .2, .66]].map(([k, a, b]) => along(k, a, b)).join('');
    const hi = [[.14, .1, .3], [.14, .42, .58], [.14, .7, .86]].map(([k, a, b]) => along(k, a, b)).join('');
    return g + U(`<path d="${E.d}"/>`, u, line, 1.4) + ln(flow, mix(c0, line, .2), 1.1, ' opacity=".5"') + (o.shine === false ? '' : ln(hi, '#ffffff', 1.8, ' opacity=".9"')) + (o.inner || '');
  }
  const crestCurls = (E, crests, c, line) => crests.map(([cx, ch, cw]) => {
    const p = E.outer[near(E, cx)], s = E.side, pts = curlEnd([[p[0] - cw * .45, p[1] - s * ch * .15], [p[0] - 2, p[1] + s], [p[0] + cw * .2, p[1] - s * 3]], Math.max(4, ch * .36), s < 0 ? 1 : -1, 1.15);
    return U(el.p(taper(pts, t => Math.max(1.4, ch * .5 * Math.pow(1 - t, .8) * Math.min(1, t * 5 + .35)), 3)), c, line, 1.1);
  }).join('');
  const drip = (x, y, s, c, line) => `<g ${tr(x, y, s)}>${U(el.c(0, 8, 4.6) + el.p(taper([[0, -3], [0, 3], [0, 8]], t => 9.2 * Math.pow(t, .9), 3)), c, line, 1)}<circle cx="-1.6" cy="7" r="1.3" fill="#ffffff"/></g>`;
  function endWrap(c0, c1, line, o = {}) {
    const sp = o.sp || [[BX1 - 76, BY0 - 3], [BX1 - 26, BY0 - 9], [BX1 + 18, BY0 + 2], [BX1 + 40, BM], [BX1 + 20, BY1 - 1], [BX1 - 24, BY1 + 9], [BX1 - 72, BY1 + 3]];
    const wf = t => 3 + (o.w || 16) * Math.pow(Math.sin(Math.PI * t), .7), [g, u] = lin([[0, c1], [1, c0]], BX1 + 50, 0, BX1 - 30, 0, true);
    return g + U(el.p(taper(sp, wf, 4)), u, line, 1.4) + `<path d="${taper(sp.map(([x, y]) => [x + 3, y]), t => wf(t) * .38, 4)}" fill="${mix(c1, '#ffffff', .45)}" opacity=".7"/>` + ln(S.open(sp.slice(1, 6).map(([x, y]) => [x + 5, y])), '#ffffff', 1.6, ' opacity=".85"');
  }
  const tail = (c0, c1, line, w = 24) => brush(curlEnd([[EX + 30, EY + 52], [EX - 20, EY + 82], [EX - 74, EY + 74], [EX - 100, EY + 44], [EX - 94, EY + 18]], 10, 1, 1.2), w, { c0, c1, line, k: 3, fan: .5 });
  const wisp = (c0, c1, line, w = 13) => brush(curlEnd([[EX + 12, EY - 56], [EX - 30, EY - 82], [EX - 70, EY - 78], [EX - 86, EY - 58]], 7, -1, 1.2), w, { c0, c1, line, k: 2, fan: .4 });
  const WRAP = [[204, 78], [170, 50], [124, 26], [76, 28], [38, 56], [18, 102], [24, 150], [50, 186], [88, 202]];
  const wrapPts = (r = 11) => curlEnd(WRAP, r, -1, 1.2);
  const wrapL = (c0, c1, line, w = 20, o = {}) => brush(wrapPts(o.r), w, Object.assign({ c0, c1, line, k: 3, fan: .45, head: .05 }, o));
  function edgeVine(side, x0, x1, o = {}) {
    const { c = '#5c9e4a', line = '#1f4a2c', leaf = '#8fd46e', seed = 4, gap = 30 } = o, g = S.rng(seed), y0 = side < 0 ? BY0 + 3 : BY1 - 3, yy = x => y0 + side * (1 + 2.5 * Math.sin(x / 31 + seed));
    const pts = []; for (let i = 0; i <= 8; i++) { const x = x0 + (x1 - x0) * i / 8; pts.push([x, yy(x)]); }
    let s = U(el.p(taper(pts, W.puff(o.w0 || 5.5, 2.4), 5)), c, line, 1.1), lv = '';
    for (let x = x0 + 16, k = 0; x < x1 - 10; x += gap * (.8 + g() * .4), k++) {
      const y = yy(x), b = k % 2 ? -1 : 1, a = side * Math.PI / 2 + b * (.55 + g() * .3), L = 15 + g() * 9;
      lv += leaf2(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, L * .5, k % 3 === 1 ? mix(leaf, '#ffffff', .2) : leaf, line, b * .14);
      if (k % 3 === 2) s += ln(S.open(curlEnd([[x, y], [x + 6 * b, y + side * 9]], 4, side < 0 ? b : -b, 1.2)), c, 1.7);
    }
    return s + lv;
  }
  const starsIn = (E, seed) => { const g = S.rng(seed); let s = '', d = ''; E.outer.forEach((p, i) => { if (i % 2) return; const q = E.inner[i], k = .2 + g() * .6, x = p[0] + (q[0] - p[0]) * k, y = p[1] + (q[1] - p[1]) * k; if (g() < .3) d += S.star4(x, y, 2.4 + g() * 2.4, .3); else s += el.c(x, y, .7 + g() * .9); }); return clip(`<path d="${E.d}"/>`, `<g fill="#ffffff" opacity=".9">${s}</g><path d="${d}" fill="#ffffff"/>`); };
  const ring = (rx, ry, rot, back, c, line, wd = 4) => { const a = `M${f(EX - rx)} ${f(EY)}A${rx} ${ry} 0 0 ${back ? 1 : 0} ${f(EX + rx)} ${f(EY)}`; return `<g transform="rotate(${rot} ${EX} ${EY})">${ln(a, line, wd + 2.6)}${ln(a, c, wd)}${ln(a, '#ffffff', wd * .3, ' opacity=".7"')}</g>`; };

  // pita U: tepi atas, ujung kanan, tepi bawah
  const csum = (cr, x) => cr.reduce((h, [cx, ch, cw]) => { const d = (x - cx) / cw; return d > -1 && d < 1 ? h + ch * (d < 0 ? Math.pow(Math.cos(d * Math.PI / 2), 1.3) : Math.pow(1 - d, 1.7)) : h; }, 0);
  function uBand(o = {}) {
    const { xT = 168, xB = 188, xe = 630, inset = 8, base = 8, baseB = 7, amp = 3, crT = [], crB = [], seed = 1, n = 40, m = 16, kx = 1.08 } = o;
    const hT = x => base + amp * Math.sin(x / 37 + seed) + amp * .4 * Math.sin(x / 13 + seed * 2.3) + csum(crT, x);
    const hB = x => baseB + amp * .8 * Math.sin(x / 33 + seed * 1.7) + csum(crB, x);
    const outer = [], inner = [], ri = (BY1 - BY0) / 2 - inset;
    for (let i = 0; i <= n; i++) { const t = i / n, x = xT + (xe - xT) * t, e = Math.sin(Math.PI / 2 * Math.min(1, t / .12)); outer.push([x, BY0 - hT(x) * e]); inner.push([x, BY0 + (inset + Math.sin(x / 23 + seed)) * e]); }
    const r0 = BM - (BY0 - hT(xe)), r1 = BY1 + hB(xe) - BM;
    for (let k = 1; k < m; k++) { const u = k / m, a = -Math.PI / 2 + Math.PI * u, r = r0 + (r1 - r0) * u; outer.push([xe + Math.cos(a) * r * kx, BM + Math.sin(a) * r]); inner.push([xe + Math.cos(a) * ri * .95, BM + Math.sin(a) * ri]); }
    for (let i = 0; i <= n; i++) { const t = i / n, x = xe - (xe - xB) * t, e = Math.sin(Math.PI / 2 * Math.min(1, (1 - t) / .12)); outer.push([x, BY1 + hB(x) * e]); inner.push([x, BY1 - (inset + Math.sin(x / 19 + seed)) * e]); }
    const tipX = xe + Math.max(r0, r1) * kx;
    return { d: bandPath(outer, inner), outer, inner, n, m, xe, tipX, top: { outer: outer.slice(0, n + 1), side: -1 }, bot: { outer: outer.slice(n + m), side: 1 } };
  }
  // c0/c1 boleh warna atau [definisi, url]
  function uArt(B, c0, c1, line, o = {}) {
    const N = B.outer.length, part = (k, a, b) => B.outer.slice(a, b).map((p, i) => { const q = B.inner[a + i]; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; });
    const [g0, u0] = Array.isArray(c0) ? c0 : ['', c0], [g1, u1] = Array.isArray(c1) ? c1 : ['', c1], flowC = o.flow || (Array.isArray(c0) ? mix(line, '#ffffff', .35) : mix(c0, line, .25));
    const rng = (k, fr) => fr.map(([a, b]) => S.open(part(k, Math.round(a * N), Math.round(b * N)))).join('');
    return g0 + g1 + U(`<path d="${B.d}"/>`, u0, line, 1.4) + `<path d="${bandPath(B.outer, part(.46, 0, N))}" fill="${u1}"/>` + (o.inner || '')
      + ln(rng(.66, [[.04, .3], [.36, .62], [.7, .96]]), flowC, 1.1, ' opacity=".5"') + ln(rng(.13, [[.08, .26], [.34, .46], [.5, .62], [.72, .9]]), '#ffffff', 1.8, ' opacity=".9"');
  }
  const onU = (B, x, part = 'top') => { const E = B[part]; return E.outer[near(E, x)]; };
  const vgrad = (stops) => lin(stops, 0, 52, 0, 196, true);

  // hiasan per tema
  const PL = pts => 'M' + pts.map(p => S.pt(p[0], p[1])).join('L');
  // jalur dicacah jadi titik, panjang, dan normal
  function track(pts, n = 6) {
    const sp = S.sample(pts, n), M = sp.length, L = [0];
    for (let i = 1; i < M; i++) L.push(L[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
    const tot = L[M - 1] || 1;
    const nr = sp.map((p, i) => { const a = sp[Math.max(0, i - 1)], b = sp[Math.min(M - 1, i + 1)]; let nx = a[1] - b[1], ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; return [nx / m, ny / m]; });
    const at = t => { const d = Math.max(0, Math.min(1, t)) * tot; let i = 1; while (i < M - 1 && L[i] < d) i++; const p = sp[i - 1], q = sp[i], k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, Math.atan2(q[1] - p[1], q[0] - p[0])]; };
    const idx = s => { let i = 0; while (i < M - 1 && L[i] < s) i++; return i; };
    return { sp, M, L, tot, nr, at, idx };
  }
  const deg = a => a * 180 / Math.PI;
  const tendril = (x, y, a, len, dir, c, wd = 1.8) => ln(S.open(curlEnd([[x, y], [x + Math.cos(a) * len * .55, y + Math.sin(a) * len * .55], [x + Math.cos(a + dir * .35) * len, y + Math.sin(a + dir * .35) * len]], len * .24, dir, 1.5)), c, wd);

  function twist(pts, o = {}) {
    const { w0 = 8, w1 = 3, amp = 3.8, period = 46, c = '#2f6b58', line = '#123a30', lw = 1.2 } = o, c2 = o.c2 || mix(c, line, .2);
    const T = track(pts, 8), { sp, M, L, tot, nr, idx } = T;
    const env = t => Math.min(1, t / .05 + .3, (1 - t) / .1 + .2), wf = t => (w0 + (w1 - w0) * t) * env(t);
    const strand = j => sp.map((p, i) => { const t = L[i] / tot, off = amp * Math.min(1, t / .04 + .15) * Math.min(1, (1 - t) / .05 + .1) * Math.sin(2 * Math.PI * L[i] / period + j * Math.PI); return [p[0] + nr[i][0] * off, p[1] + nr[i][1] * off]; });
    const R = [0, 1].map(j => S.rails(strand(j), wf, 1)), ring = r => P(r.A.concat(r.B.slice().reverse()));
    let out = U(`<path d="${ring(R[1])}"/>`, c2, line, lw) + U(`<path d="${ring(R[0])}"/>`, c, line, lw), hi = '';
    for (let k = 1; k * period / 2 < tot - 4; k++) {
      const s = k * period / 2, j = k % 2, r = R[j], a = idx(s - period * .27), b = idx(s + period * .27);
      if (b - a < 2) continue;
      const A = r.A.slice(a, b + 1), B = r.B.slice(a, b + 1);
      if (j === 1) out += `<path d="${PL(A)}${PL(B)}" fill="none" stroke="${line}" stroke-width="${f(lw * 2)}"/><path d="${P(A.concat(B.slice().reverse()))}" fill="${c2}"/>`;
      const h0 = idx(s - period * .17), h1 = idx(s + period * .17), m = Math.round((h0 + h1) / 2);
      const up = (r.A[m][1] - r.S[m][1]) - (r.A[m][0] - r.S[m][0]) * .4 < 0 ? r.A : r.B;
      hi += `<path d="${PL(r.S.slice(h0, h1 + 1).map((p, i) => [p[0] + (up[h0 + i][0] - p[0]) * .5, p[1] + (up[h0 + i][1] - p[1]) * .5]))}" fill="none" stroke="${mix(j ? c2 : c, '#ffffff', .5)}" stroke-width="${f(Math.max(1, wf(L[m] / tot) * .2))}" stroke-linecap="round" opacity=".85"/>`;
    }
    return out + hi;
  }
  function bough(pts, w0, w1, c, line, o = {}) {
    const sp = S.sample(pts, 6), a = sp[0], b = sp[sp.length - 1], flare = o.flare == null ? .55 : o.flare;
    const wf = t => (w0 + (w1 - w0) * t) * (1 + flare * Math.max(0, (.14 - t) / .14));
    const sh = `<path d="${taper(pts, wf, 6)}"/>`, [g, u] = lin([[0, mix(c, '#ffffff', .3)], [.5, c], [1, mix(c, '#000000', .28)]], a[0], a[1], b[0], b[1], true);
    const R = S.rails(pts, t => wf(t) * .42, 6), cut = (arr, t0, t1) => arr.slice(Math.round(arr.length * t0), Math.round(arr.length * t1));
    const grain = ln(S.open(cut(R.A, .04, .55)) + S.open(cut(R.B, .12, .42)), mix(c, '#000000', .38), Math.max(.8, w0 * .09), ' opacity=".8"') + ln(S.open(cut(R.S, .08, .5).map(([x, y]) => [x - w0 * .1, y - w0 * .06])), mix(c, '#ffffff', .4), Math.max(.7, w0 * .07), ' opacity=".7"');
    return rough(g + U(sh, u, mix(c, line, .45), .8) + clip(sh, grain + noiseOn(sh, 'd', .34)));
  }

  function bell(x, y, s = 1, rot = 0, o = {}) {
    const { c = '#6c78e8', tip = '#ece8ff', line = '#2a2a7e', sepal = '#3d8a68' } = o;
    const d = 'M-4 0C-6.5 5 -9 10 -9 15Q-10 18.5 -13.5 20.5Q-8.5 21 -6 19.2Q-3 23 0 25.5Q3 23 6 19.2Q8.5 21 13.5 20.5Q10 18.5 9 15C9 10 6.5 5 4 0Z';
    const [g, u] = o.fill ? ['', o.fill] : lin([[0, c], [.5, mix(c, tip, .3)], [1, tip]]);
    return `<g ${tr(x, y, s, rot)}>${g}${ln('M0 24V30', mix(line, '#ffffff', .2), 1.2)}<circle cx="0" cy="30.6" r="1.9" fill="#ffd76b" stroke="${line}" stroke-width=".7"/>`
      + gen(`<path d="${d}"/>`, c, { fill: u, rim: mix(c, line, .5), rw: 1.5, inset: 1.5, cw: .7, cream: mix(tip, '#ffffff', .5), inner: `<path d="M1.5 -2C4 6 5.5 14 6 27H16V-2Z" fill="${mix(c, line, .35)}" opacity=".35"/>` }) + ln('M-1.6 4Q-3.6 12 -6 19M1.6 4Q3.6 12 6 19', mix(c, line, .2), .9, ' opacity=".5"')
      + `<path d="${taper([[-4.6, 3.5], [-7.2, 9], [-7.8, 14.5]], W.lens(1.7), 3)}" fill="#ffffff" opacity=".85"/>${U('<path d="M-5.2 1.2L-8.6 -2.6L-2.6 -.6L0 -4.6L2.6 -.6L8.6 -2.6L5.2 1.2Z"/>', sepal, line, .8)}</g>`;
  }
  const bellBud = (x, y, s, rot, o) => `<g ${tr(x, y, s, rot)}>${U('<path d="M-3.4 0C-6 5 -6 12 0 17C6 12 6 5 3.4 0Z"/>', o.fill || o.c, o.line, 1)}<path d="M-2.6 3C-4 7 -3.8 10 -2 12.6" stroke="#ffffff" stroke-width="1.1" fill="none" opacity=".7" stroke-linecap="round"/>${U('<path d="M-4 1L-6 -2.2L-1.6 -.4L0 -3.6L1.6 -.4L6 -2.2L4 1Z"/>', o.sepal, o.line, .7)}</g>`;
  const bellSpray = (ax, ay, items, o) => items.map(([px, py, s, bud]) => {
    const a = Math.atan2(py - ay, px - ax), rot = deg(a) - 90, mx = (ax + px) / 2 - Math.sin(a) * 4, my = (ay + py) / 2 + Math.cos(a) * 4 - 3;
    return ln(`M${f(ax)} ${f(ay)}Q${f(mx)} ${f(my)} ${f(px)} ${f(py)}`, o.stem, 1.7) + (bud ? bellBud(px, py, s, rot, o) : bell(px, py, s, rot, o));
  }).join('');

  // o.out = titik yang dijauhi daun, o.both = daun di dua sisi
  function vine2(pts, o = {}) {
    const { w0 = 12, w1 = 3.4, c = '#2f6b58', line = '#123a30', lf = '#3d8a68', lf2 = '#86cf9e', gap = 28, lmax = 28, lmin = 14, per = 120, seed = 3, out = () => [EX, EY], both = () => false, from = .03, tend = 3 } = o;
    const T = track(pts, 5), { sp, M, L, tot, nr } = T, g = S.rng(seed), c2 = o.c2 || mix(c, '#ffffff', .14);
    const wf = t => (w0 + (w1 - w0) * Math.pow(t, .85)) * Math.min(1, (1 - t) / .05 + .3);
    const lx = -.45, ly = -.9, hiPts = [], hiW = [];
    sp.forEach((p, i) => { const t = L[i] / tot, k = (nr[i][0] * lx + nr[i][1] * ly) * wf(t) * .26; if (t < .9) hiPts.push([p[0] + nr[i][0] * k, p[1] + nr[i][1] * k]); });
    let out1 = '', wind = '', windB = '', leaves = '', tl = '';
    if (per) {
      const R = i => wf(L[i] / tot) * .5 + .4, pt = [], fr = [], ww = Math.max(1.8, w0 * .24);
      for (let i = 0; i < M && L[i] / tot < .86; i++) { const th = 2 * Math.PI * L[i] / per + 1; pt.push([sp[i][0] + nr[i][0] * Math.sin(th) * R(i), sp[i][1] + nr[i][1] * Math.sin(th) * R(i)]); fr.push(Math.cos(th) > 0); }
      if (pt.length > 3) windB = U(el.p(taper(pt, t => ww * (1 - .45 * t), 1)), c2, line, 1);
      let seg = [];
      const flush = () => { if (seg.length > 3) { const r = S.rails(seg, t => ww * (1 - .45 * (seg[0][2] + (seg[seg.length - 1][2] - seg[0][2]) * t)), 1); wind += `<path d="${PL(r.A)}${PL(r.B)}" fill="none" stroke="${line}" stroke-width="2"/><path d="${P(r.A.concat(r.B.slice().reverse()))}" fill="${c2}"/>`; } seg = []; };
      pt.forEach((p, i) => { if (fr[i]) seg.push([p[0], p[1], i / pt.length]); else flush(); }); flush();
    }
    for (let s = tot * from + gap * .4, k = 0; s < tot * .95; s += gap * (.75 + g() * .5), k++) {
      const i = T.idx(s), t = L[i] / tot, p = sp[i], n = nr[i], q = sp[Math.min(M - 1, i + 2)], r0 = sp[Math.max(0, i - 2)];
      let tx = q[0] - r0[0], ty = q[1] - r0[1]; const tm = Math.hypot(tx, ty) || 1; tx /= tm; ty /= tm;
      const C = out(p[0], p[1]); let ox = n[0], oy = n[1]; if ((p[0] - C[0]) * ox + (p[1] - C[1]) * oy < 0) { ox = -ox; oy = -oy; }
      const sd = both(p[0], p[1]) && k % 2 ? -1 : 1, dx = ox * sd * .8 + tx * .66, dy = oy * sd * .8 + ty * .66, dm = Math.hypot(dx, dy), len = (lmax - (lmax - lmin) * t) * (.85 + g() * .3);
      const bx = p[0] + ox * sd * wf(t) * .3, by = p[1] + oy * sd * wf(t) * .3, ex = bx + dx / dm * len, ey = by + dy / dm * len;
      const bend = ((ex - bx) * oy * sd - (ey - by) * ox * sd) > 0 ? -.12 : .12;
      leaves += leaf2(bx, by, ex, ey, len * .4, k % 3 === 1 ? lf2 : lf, line, bend);
      if (tend && k % tend === tend - 1) { const a = Math.atan2(oy * sd * .7 + ty * .7, ox * sd * .7 + tx * .7); tl += tendril(p[0] + ox * sd * wf(t) * .4, p[1] + oy * sd * wf(t) * .4, a, 16 + (1 - t) * 10, (tx * oy * sd - ty * ox * sd) > 0 ? 1 : -1, c, 2); }
    }
    const stemSh = `<path d="${taper(sp, wf, 1)}"/>`;
    out1 = windB + tl + gen(stemSh, c, { rim: mix(c, line, .55), rw: 1.5, inset: Math.max(1.4, w0 * .16), cw: .9, cream: mix(c, '#fff4d0', .5), noise: 'd', nO: .25 }) + wind + leaves;
    return { svg: out1, T, wf };
  }
  const hangBells = (x, y, ox, oy, items, o) => items.map(([da, d, s, bud]) => {
    const a0 = Math.atan2(oy, ox) + da, gx = Math.cos(a0) * .8, gy = Math.sin(a0) * .8 + .42, a = Math.atan2(gy, gx), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
    return ln(`M${f(x)} ${f(y)}Q${f(x + Math.cos(a0) * d * .62)} ${f(y + Math.sin(a0) * d * .62 - 3)} ${f(px)} ${f(py)}`, o.stem, 1.9) + (bud ? bellBud(px, py, s, deg(a) - 90, o) : bell(px, py, s, deg(a) - 90, o));
  }).join('');
  function firework(x, y, r, o = {}) {
    const { c = '#ffd36b', c2 = '#ff8f5a', line = '#7a2e14', n = 16, rot = -90 } = o;
    let A = '', B = '', vein = '', dA = '', dB = '';
    for (let i = 0; i < n; i++) {
      const a = (rot + i * 360 / n) * Math.PI / 180, lg = i % 2 === 0, R = r * (lg ? 1 : .64), r0 = r * (lg ? .2 : .26), wd = r * (lg ? .13 : .1), ca = Math.cos(a), sa = Math.sin(a);
      const sp = [[x + ca * r0, y + sa * r0], [x + ca * (r0 + R) / 2, y + sa * (r0 + R) / 2], [x + ca * R, y + sa * R]];
      const sh = el.p(taper(sp, t => wd * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.45)), .75), 3));
      if (lg) A += sh; else B += sh;
      const k0 = r0 + (R - r0) * .34, k1 = r0 + (R - r0) * .8;
      vein += `M${S.pt(x + ca * k0, y + sa * k0)}L${S.pt(x + ca * k1, y + sa * k1)}`;
      if (lg) dA += el.c(x + ca * R * 1.13, y + sa * R * 1.13, r * .05); else dB += el.c(x + ca * R * 1.18, y + sa * R * 1.18, r * .036);
    }
    return halo(x, y, r * 1.15, c, .4)
      + `<g fill="${line}" stroke="${line}" stroke-width="2" stroke-linejoin="round">${A}${B}${dA}</g><g fill="${c}">${A}${dA}</g><g fill="${c2}">${B}${dB}</g>`
      + ln(vein, '#fff8e0', Math.max(.8, r * .03), ' opacity=".9"') + U(el.c(x, y, r * .14), mix(c, '#ffffff', .55), line, 1) + `<path d="${S.star4(x, y, r * .32, .22)}" fill="#ffffff"/>`;
  }
  function cloudBand(pts, w, o = {}) {
    const { c = '#fff3d6', c2 = '#f0c97a', line = '#9a6a24', bump = 38, ph = 0, amp = .5, tiap = 1 } = o, T = track(pts, 12), tot = T.tot, sg = o.flip ? -1 : 1;
    const env = t => Math.pow(Math.max(0, Math.min(1, t / .07, (1 - t) / .12)), .6), q = (s, h) => { const [x, y, a] = T.at(s / tot); return [x + Math.sin(a) * sg * h, y - Math.cos(a) * sg * h]; };
    const lembah = w * .5 * (.62 - (amp - .5) * .3), puncak = w * .5 * amp, pt = v => S.pt(v[0], v[1]), batas = [0], dn = [];
    for (let s = bump * (1 - ph % 1); s < tot - bump * .4; s += bump) batas.push(s);
    batas.push(tot);
    let d = 'M' + pt(q(0, 0)), curls = '';
    for (let i = 1; i < batas.length; i++) {
      const s0 = batas[i - 1], s1 = batas[i], sm = (s0 + s1) / 2, e = env(sm / tot), h = puncak * e * Math.min(1, (s1 - s0) / bump) / .75, l0 = lembah * env(s0 / tot), l1 = lembah * env(s1 / tot);
      d += 'C' + pt(q(s0 + (s1 - s0) * .06, l0 + h)) + ' ' + pt(q(s1 - (s1 - s0) * .06, l1 + h)) + ' ' + pt(q(s1, l1));
      if (tiap && i % tiap === 0 && sm / tot > .06 && s1 - s0 > bump * .7) { const [x, y, a] = T.at(sm / tot), k = w * (.16 + (amp - .5) * .25) * e, nx = Math.sin(a) * sg, ny = -Math.cos(a) * sg; curls += S.open(S.spiral(x + nx * k, y + ny * k, w * (.22 + amp * .08) * e, 1.15, Math.atan2(ny, nx) + 1.2 * sg, -sg, .22, 12)); }
    }
    for (let i = Math.max(6, Math.round(tot / 16)), n = i; i >= 0; i--) dn.push(q(tot * i / n, -w * .42 * env(i / n)));
    const sh = `<path d="${d}L${S.open(dn).slice(1)}Z"/>`, [g, uu] = lin([[0, '#ffffff'], [.35, c], [1, c2]]);
    return g + gen(sh, c, { fill: uu, rim: mix(c2, line, .55), rw: 1.9, inset: 2.6, cw: 1.1, cream: '#fffaf0', noise: 'l', nO: .3, rough: true, marks: ln(curls, mix(c2, line, .4), 1.5) });
  }

  function lily(x, y, len, rot = 0, o = {}) {
    const { c = '#fffaf2', throat = '#ffd6e8', line = '#6a4a9a', anther = '#f2a03c', stem = '#6fae8a' } = o, K = len;
    const pet = (sp, wd) => taper(sp, t => wd * Math.pow(Math.sin(Math.PI * Math.min(1, t * .94 + .03)), .7) * (1 - .3 * t), 3);
    const sp = {
      b1: [[K * .3, -1], [K * .6, -K * .1], [K * .9, -K * .2], [K * 1, -K * .16]], b2: [[K * .3, 1], [K * .6, K * .1], [K * .88, K * .22], [K * .96, K * .3]],
      t: [[K * .26, -2], [K * .56, -K * .13], [K * .82, -K * .32], [K * .84, -K * .45], [K * .74, -K * .49]],
      b: [[K * .26, 2], [K * .56, K * .14], [K * .8, K * .31], [K * .8, K * .44], [K * .7, K * .47]],
      m: [[K * .3, 0], [K * .64, K * .03], [K * .94, K * .08], [K * 1.08, K * .17], [K * 1.04, K * .24]]
    };
    const [g, u] = lin([[0, throat], [.42, c], [1, '#ffffff']], 0, 0, 1, 0), back = mix(c, throat, .55);
    let stam = '', anth = '';
    [-2, -1, 0, 1, 2].forEach(k => { const ex = K * (1.1 + .03 * Math.abs(k)), ey = K * (.03 + k * .085); stam += `M${f(K * .4)} ${f(k * .8)}Q${f(K * .8)} ${f(ey * .5 - K * .04)} ${f(ex)} ${f(ey)}`; anth += el.e(ex, ey, K * .038, K * .017, deg(Math.atan2(ey - k * .8, ex - K * .4)) + 70); });
    const ribs = [sp.t, sp.b, sp.m].map(s => S.open(s.slice(0, 4).map(([a, b], i) => i === 0 ? [a + K * .08, b] : [a, b]))).join('');
    return `<g ${tr(x, y, 1, rot)}>${g}${U(el.p(pet(sp.b1, K * .19)) + el.p(pet(sp.b2, K * .19)), back, line, 1.1)}${ln(stam, mix(stem, '#ffffff', .25), 1.2)}<g fill="${anther}" stroke="${mix(anther, line, .45)}" stroke-width=".7">${anth}</g>`
      + U(el.p(taper([[0, 0], [K * .2, 0], [K * .38, 0]], t => K * (.07 + .11 * t), 3)), mix(c, throat, .35), line, 1.1)
      + U(el.p(pet(sp.t, K * .24)), u, line, 1.1) + U(el.p(pet(sp.b, K * .24)), u, line, 1.1) + U(el.p(pet(sp.m, K * .26)), u, line, 1.2)
      + ln(ribs, mix(throat, line, .18), .9, ' opacity=".55"') + `<path d="${taper([[K * .4, -K * .1], [K * .6, -K * .2], [K * .74, -K * .36]], W.lens(K * .045), 3)}" fill="#ffffff" opacity=".9"/>`
      + U(el.e(-K * .02, 0, K * .07, K * .055), stem, line, .9) + `</g>`;
  }
  const lilyBud = (x, y, len, rot, o) => `<g ${tr(x, y, 1, rot)}>${cel(el.p(taper([[0, 0], [len * .5, len * .02], [len, 0]], t => len * .27 * Math.pow(Math.sin(Math.PI * Math.min(1, t * .9 + .06)), .8), 3)), o.c || '#fffaf2', { line: o.line, lw: 1.1, off: 1.4, top: '#ffffff' })}`
    + ln(`M${f(len * .18)} ${f(-len * .02)}Q${f(len * .6)} ${f(-len * .06)} ${f(len * .92)} 0`, mix(o.throat || '#ffd6e8', o.line, .2), .9, ' opacity=".6"') + U(el.e(0, 0, len * .1, len * .07), o.stem || '#6fae8a', o.line, .8) + `</g>`;
  function silk(pts, w, front, back, line, o = {}) {
    const k = o.twists || 2.2, ph = o.phase || 0, n = o.n || 10, env = W.soft(1, o.taper || .1);
    const R = S.rails(pts, t => w * Math.max(.06, Math.abs(Math.cos(Math.PI * k * t + ph))) * env(t), n);
    return U(`<path d="${P(R.A.concat(R.B.slice().reverse()))}"/>`, back, line, o.lw || 1.15) + S.ribbon(pts, w, front, back, Object.assign({ shineO: .75 }, o));
  }

  // gambar di img/aset: [lebar, tinggi, siluet x, y, lebar, tinggi]
  const ASET = {
    'pad-olive': [201, 128, 2, 2, 196.4, 124], 'pad-merah': [201, 128, 2, 2, 196.4, 124], 'pad-oranye': [201, 128, 2, 2, 196.4, 124], 'pad-tua': [201, 128, 2, 2, 196.4, 124],
    'batang-abu': [150, 183, 2.1, 2.7, 144.9, 178], 'batang-coklat': [150, 183, 2.1, 2.7, 144.9, 178], pinus: [325, 275, 2.9, 2.7, 320.1, 270],
    'awan-putih': [224, 136, 2, 13.7, 220.1, 120.2], 'awan-emas': [224, 136, 2, 13.7, 220.1, 120.2], 'puff-ungu': [152, 92, .8, 8.8, 150, 82.4], 'puff-teal': [152, 92, .8, 8.8, 150, 82.4]
  };
  // tengah bawah siluetnya di (cx, bot)
  function aset(name, cx, bot, wd, o = {}) {
    const [vw, vh, dx, dy, bw, bh] = ASET[name], k = wd / bw;
    const img = `<image href="img/aset/${name}.svg" x="${f(cx - wd / 2 - dx * k)}" y="${f(bot - (bh + dy) * k)}" width="${f(vw * k)}" height="${f(vh * k)}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
    const t = (o.rot ? `rotate(${f(o.rot)} ${f(cx)} ${f(bot)})` : '') + (o.flip ? ` translate(${f(2 * cx)} 0) scale(-1 1)` : '');
    return t ? `<g transform="${t.trim()}">${img}</g>` : img;
  }
  const PADS = { '#e5563c': 'pad-merah', '#f2804e': 'pad-oranye', '#c8402e': 'pad-tua', '#8a9a5a': 'pad-olive' };

  function pad(x, y, r, o = {}) {
    const { c = '#e5563c', line = '#5a1a14', rot = 0 } = o;
    if (PADS[c]) return `<g ${tr(x, y, 1, rot)}>${aset(PADS[c], 0, r * .14, r * 2.06, { flip: o.flip })}</g>`;
    const body = `<path d="${blobPath([[-r * .5, -r * .38, r * .4], [-r * .04, -r * .66, r * .44], [r * .5, -r * .42, r * .4], [0, -r * .3, r, r * .42]])}"/>`;
    const rim = mix(c, line, .5), cream = o.cream || mix(c, '#fff4d6', .66);
    return `<g ${tr(x, y, 1, rot)}>${gen(body, c, { rim, rw: Math.max(1.6, r * .085), inset: Math.max(1.8, r * .12), cw: Math.max(1, r * .055), cream, top: o.top || '#ffffff', noise: 'l', nO: .34, rough: true,
      marks: marks(-r * .06, -r * .22, r / 22, -6, mix(c, rim, .55), cream) })}</g>`;
  }
  function crystal(x, y, h, wd, rot = 0, o = {}) {
    const { c = '#a9b8ff', line = '#232a78' } = o, hw = wd / 2;
    const bl = [-hw, 0], bm1 = [-hw * .15, hw * .22], bm2 = [hw * .38, hw * .18], br = [hw, 0], sl = [-hw, -h * .6], sm1 = [-hw * .15, -h * .63], sm2 = [hw * .38, -h * .61], sr = [hw, -h * .58], tp = [hw * .06, -h];
    const face = (pts, col) => `<path d="${P(pts)}" fill="${col}"/>`;
    const sil = `<path d="${P([bl, sl, tp, sr, br, bm2, bm1])}"/>`;
    return `<g ${tr(x, y, 1, rot)}>${U(sil, c, line, 1.1)}${face([bl, sl, sm1, bm1], mix(c, '#ffffff', .4))}${face([bm1, sm1, sm2, bm2], c)}${face([bm2, sm2, sr, br], mix(c, line, .32))}`
      + `${face([sl, tp, sm1], mix(c, '#ffffff', .72))}${face([sm1, tp, sm2], mix(c, '#ffffff', .45))}${face([sm2, tp, sr], mix(c, '#ffffff', .12))}`
      + ln(PL([sl, sm1, sm2, sr]) + PL([sm1, bm1]) + PL([sm2, bm2]) + PL([sm1, tp]) + PL([sm2, tp]), mix(c, line, .45), .8, ' opacity=".7"')
      + noiseOn(sil, 'l', .22) + ln(`M${f(-hw * .62)} ${f(-h * .08)}V${f(-h * .48)}`, '#ffffff', Math.max(1, wd * .1), ' opacity=".85"') + `</g>`;
  }
  const rock = (x, y, r, o = {}) => { const c = o.c || '#8a86c0'; return `<g ${tr(x, y)}><g transform="scale(1 .68)">${gen(`<path d="${S.blob(0, 0, r, 7, .16, o.seed || 3)}"/>`, c, { rim: mix(c, o.line || '#262260', .55), rw: Math.max(1.6, r * .08), inset: r * .12, cw: Math.max(1, r * .05), noise: 'd', rough: true, marks: ln(`M${f(-r * .5)} ${f(r * .05)}q${f(r * .25)} ${f(-r * .2)} ${f(r * .5)} ${f(-r * .1)}M${f(r * .1)} ${f(r * .35)}q${f(r * .2)} ${f(-r * .12)} ${f(r * .4)} 0`, mix(c, '#000000', .3), Math.max(1, r * .06), ' opacity=".7"') })}</g></g>`; };
  const PUFFS = { '#a99be8': 'puff-ungu', '#7fcfc6': 'puff-teal' };
  const puff = (x, y, r, c, line) => PUFFS[c] ? aset(PUFFS[c], x, y + r * .78, r * 3) : gen(`<path d="${blobPath([[x - r * .92, y + r * .18, r * .6], [x, y - r * .1, r * .82], [x + r * .92, y + r * .22, r * .56], [x, y + r * .42, r * 1.45, r * .36]])}"/>`, c, { rim: mix(c, line, .5), rw: Math.max(1.4, r * .1), inset: Math.max(1.4, r * .13), cw: Math.max(.9, r * .06), top: '#ffffff', noise: 'l', nO: .3, rough: true })
    + ln(`M${f(x - r * .5)} ${f(y - r * .45)}A${f(r * .6)} ${f(r * .6)} 0 0 1 ${f(x + r * .3)} ${f(y - r * .7)}`, '#ffffff', Math.max(1, r * .12), ' opacity=".7"');
  // o.cells = [[x, y, sisi]]
  function pixels(cells, o) {
    const [g, u] = lin([[0, mix(o.base, '#ffffff', .1)], [1, o.base]], 0, BY0, 0, BY1, true);
    let sq = '', rim = '';
    cells.forEach(([x, y, s]) => { sq += el.r(x, y, s, s, Math.min(2, s * .14)); if (s > 7) rim += `M${f(x + 2.4)} ${f(y + s - 2.4)}V${f(y + 2.4)}H${f(x + s - 2.4)}`; });
    return g + U(sq, u, o.line, 1.1) + noiseOn(sq, 'l', .26) + ln(rim, o.lite, 1.3, ' opacity=".75"');
  }
  const constel = (pts, c, line) => ln(PL(pts), c, 1.5, ' opacity=".8"') + pts.map(([x, y, s]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * .55)}" fill="#ffffff" opacity=".18"/>` + sparkle(x, y, s, '#ffffff', line)).join('');
  const blossom = (x, y, r, c, mid, line, rot = 0, n = 4) => {
    let s = '', hi = '';
    for (let i = 0; i < n; i++) { const a = (rot + i * 360 / n) * Math.PI / 180, cx = x + Math.cos(a) * r * .5, cy = y + Math.sin(a) * r * .5; s += el.e(cx, cy, r * .52, r * .42, deg(a)); hi += el.e(cx - Math.cos(a) * r * .08, cy - Math.sin(a) * r * .08 - r * .06, r * .26, r * .16, deg(a)); }
    return U(s, c, line, .9) + `<g fill="${mix(c, '#ffffff', .55)}">${hi}</g><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .2)}" fill="${mid}" stroke="${mix(mid, line, .4)}" stroke-width=".6"/>`;
  };
  const posy = (x, y, r, o) => {
    const g = S.rng(o.seed || 3), n = o.n || 9, pts = [];
    for (let i = 0; i < n; i++) { const a = i * 2.4 + g() * .5, d = r * .7 * Math.sqrt((i + .5) / n); pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d * .86, r * (.34 + g() * .08)]); }
    pts.sort((p, q) => p[1] - q[1]);
    return cel(el.c(x, y + r * .06, r * .78), mix(o.c, o.line, .3), { line: o.line, lw: 1.1, off: r * .12, top: mix(o.c, o.line, .12), noise: 'l', nO: .3 }) + pts.map(([px, py, pr], i) => blossom(px, py, pr, i % 3 === 1 ? o.c2 : o.c, o.mid, o.line, g() * 90)).join('');
  };

  // biar papannya tidak rame: satu alur, satu gugus di pin, satu di ujung kanan
  const FLOWS = {
    // FUWA: ombak
    sky(w) {
      const L = dk(w.c), c0 = mix(w.d, w.c, .12), c1 = '#e3f2ff', cr = [[232, 15, 30], [366, 19, 34], [486, 15, 30], [578, 17, 28]];
      const B = uBand({ xT: 166, xB: 184, xe: 628, base: 9, baseB: 8, crT: cr, seed: 2, kx: 1.1 }), T = B.top;
      const aw = (x, y, wd, flip = 1) => cloudS(x, y, wd, { flip });
      const back = aw(-46, 124, 150) + tail(c0, c1, L) + wisp(c0, c1, L);
      const drips = [270, 392, 516].map((x, i) => { const p = onU(B, x, 'bot'); return drip(p[0], p[1] - 3, .8 + (i % 2) * .25, c1, L); }).join('');
      const mid = drips + uArt(B, c0, c1, L) + crestCurls(T, cr, c1, L) + aw(598, 6, 112, -1)
        + bubble2(334, T.outer[near(T, 334)][1] - 11, 5.5, '#f4fbff', L) + bubble2(430, T.outer[near(T, 430)][1] - 9, 4.5, '#f4fbff', L);
      const front = sparkle(398, 14, 8, '#ffffff', L) + sparkle(30, 92, 7, '#ffffff', L);
      return [back, mid, front];
    },
    // Lumen: pita awan, kembang api, lampion
    lights(w) {
      const L = '#2a1650', A = { c: '#ffd36b', c2: '#ffa45f', line: '#7a2e14', n: 16 }, cb = { c: '#fff3d6', c2: '#efc67a', line: '#9a6a24' };
      const band = curlEnd([[-6, 168], [40, 203], [106, 212], [168, 191], [232, 183], [320, 182], [420, 181], [520, 181], [584, 181], [640, 177], [673, 160], [687, 116], [676, 74], [646, 49], [606, 46]], 12, 1, 1.3);
      const kota = [[672, 38, 16, 128, '#5a48b4'], [689, 10, 17, 156, '#6d5ac8'], [707, 44, 16, 122, '#5a48b4'], [724, 74, 13, 92, '#6d5ac8']].map(([x, y, wd, h, c], i) => { let j = ''; for (let a = 0; a < Math.floor((h - 14) / 13); a++) for (let b = 0; b < 2; b++) if ((a * 3 + b * 5 + i * 2) % 3) j += el.r(x + 3.4 + b * 6.2, y + 8 + a * 13, 3.4, 5.4, .8); return cel(el.r(x, y, wd, h, 2), c, { line: L, lw: 1.3, off: 1.6 }) + `<g fill="#ffe08a">${j}</g>`; }).join('');
      const back = firework(34, 46, 58, Object.assign({ rot: -90 }, A)) + kota
        + cloudBand(band.map(([x, y]) => [x + 5, y + 9]), 26, { c: '#f6dfa8', c2: '#d9a55a', line: '#8a5a1c', bump: 56, ph: .5, flip: true, tiap: 0 });
      const mid = cloudBand(band, 32, Object.assign({ bump: 56, amp: 1, flip: true, tiap: 2 }, cb));
      const front = cloudS(-74, 162, 104, { c: '#fff3d6', line: '#9a6a24', sw: '#e2b86a' }) + skyLantern(470, 22, 1.4) + skyLantern(414, 4, 1.05) + skyLantern(372, -10, .74)
        + sparkle(326, 34, 6, '#ffffff', L) + sparkle(536, 26, 5, '#ffffff', L);
      return [back, mid, front];
    },
    // AgriAlert: sulur dan lonceng
    field(w) {
      const L = '#123a30', br = '#2f6b58', bo = { c: '#f0a53a', tip: '#fff0c2', line: '#6b3a10', sepal: '#4f9a72', stem: br }, [bg, bu] = lin([[0, bo.c], [.5, mix(bo.c, bo.tip, .35)], [1, bo.tip]]);
      bo.fill = bu;
      const out = (x, y) => x < 200 ? [EX, EY] : [Math.max(200, Math.min(x, 630)), BM], vo = { c: br, line: L, lf: '#3d8a68', lf2: '#86cf9e', out, both: x => x < 186 };
      const main = vine2(curlEnd([[118, 150], [122, 196], [108, 224], [56, 162], [-6, 112], [56, 62], [104, 2], [152, 44], [198, 56], [260, 56], [340, 55], [420, 56], [500, 55], [592, 55], [644, 66], [684, 90], [708, 113], [684, 137], [646, 160], [596, 169], [520, 169], [444, 169], [392, 168]], 9, -1, 1.3), Object.assign({ w0: 12, w1: 4, gap: 46, lmax: 29, lmin: 17, seed: 4, per: 170, tend: 5 }, vo));
      const b2 = vine2(curlEnd([[596, 55], [612, 30], [642, 12], [680, 8], [706, 24]], 8, 1, 1.35), Object.assign({ w0: 6, w1: 2.4, gap: 27, lmax: 20, lmin: 14, per: 0, seed: 9, out: () => [650, 56], both: () => false, tend: 0 }, { c: br, line: L, lf: '#3d8a68', lf2: '#86cf9e' }));
      const back = bg;
      const mid = b2.svg + main.svg
        + hangBells(52, 66, -.7, -.7, [[-.5, 20, 1.55], [.35, 22, 1.7]], bo)
        + hangBells(40, 158, -.7, .7, [[-.35, 20, 1.5], [.45, 22, 1.65]], bo)
        + hangBells(688, 14, .5, .86, [[-.55, 20, 1.55], [0, 26, 1.8], [.5, 18, 1.4]], bo)
        + hangBells(646, 162, 0, 1, [[-.35, 20, 1.6], [.25, 24, 1.75]], bo);
      const front = sparkle(424, 14, 7, '#ffffff', L) + sparkle(548, 206, 6, '#ffffff', L);
      return [back, mid, front];
    },
    // MaLaS ngoding: pita sutra dan bola benang
    yarn(w) {
      const L = '#4a3a8e', pink = '#ff9fcf';
      const r1 = [[150, 172], [260, 175], [380, 176], [500, 176], [606, 175], [658, 158], [680, 113], [662, 68], [618, 50], [566, 52], [510, 66], [470, 80]];
      const chip = (x, y, s, rot) => benda(x, y, s, rot, `<rect x="-17" y="-10" width="34" height="20" rx="8" fill="#dff6ee"/>`) + `<g ${tr(x, y, s, rot)}>${ln('M-8 -4L-12 0L-8 4M8 -4L12 0L8 4M2.4 -5.6L-2.4 5.6', '#2f8f86', 1.9)}</g>`;
      const strand = (pts, c) => ln(S.open(pts), mix(c, L, .35), 3.2) + ln(S.open(pts), c, 1.8);
      const back = silk(r1, 36, '#fbf7ff', '#c9b6f4', L, { twists: 1, phase: -.5 });
      const mid = strand([[672, 188], [634, 208], [592, 197], [556, 211], [522, 203]], pink) + yarn2(684, 176, 27, pink) + chip(600, 20, 1.1, -8);
      const front = setebal(1.1, () => paw2(330, 28, .54, 70) + paw2(376, 14, .54, 80) + paw2(424, 28, .54, 70));
      return [back, mid, front];
    },
    // CDC: dahan dan daun payung
    planes(w) {
      const L = '#4a1a12', wood = '#6b3a2a', po = { c: '#e5563c' }, po2 = { c: '#f2804e' }, po3 = { c: '#c8402e' };
      const P1 = (x, y, r, o, rot = 0) => pad(x, y, r, Object.assign({ rot }, o)), bo = (pts, w0, w1) => bough(pts, w0, w1, wood, L);
      const back = bo([[634, 146], [656, 122], [677, 88], [694, 50], [706, 16]], 16, 4) + bo([[650, 152], [684, 186], [716, 206]], 11, 3) + bo([[694, 50], [666, 28], [638, 18]], 7, 2.4)
        + bo([[104, 100], [70, 62], [40, 44], [8, 40]], 12, 3) + bo([[120, 84], [160, 42], [204, 20], [226, 18]], 11, 3) + bo([[86, 150], [54, 184], [22, 200]], 11, 3) + bo([[62, 58], [58, 38], [66, 16]], 5.5, 2.4)
        + P1(68, 18, 25, po2, 6) + P1(222, 16, 29, po, 4) + P1(4, 190, 30, po, -4)
        + P1(708, 14, 36, po, -4) + P1(636, 16, 24, po2, 6) + P1(716, 208, 30, po2, 4);
      const mid = bo([[120, 80], [180, 57], [236, 56], [290, 57], [322, 50]], 8, 2) + bo([[700, 86], [680, 62], [640, 55], [580, 57], [530, 49]], 7, 2)
        + P1(326, 45, 15, po3, 4) + P1(526, 45, 15, po2, -4) + P1(692, 88, 30, po3, 2) + P1(690, 144, 32, po, -6);
      const front = P1(6, 42, 32, po3, -4) + sparkle(420, 20, 7, '#ffffff', L) + sparkle(474, 34, 5, '#ffffff', L);
      return [back, mid, front];
    },
    // Badge Collection: batu piksel dan kristal
    books(w) {
      const L = '#1a1f5c', base = mix(w.c, w.d, .42), lite = mix(w.a, '#ffffff', .35), deep = mix(w.c, '#000000', .22), cr = { c: '#a9b8ff', line: L }, cr2 = { c: '#c6a8ff', line: L };
      const px = { base, line: deep, lite }, cells = [[684, 59, 14], [703, 63, 10], [718, 58, 6], [662, 90, 14], [681, 94, 10], [696, 91, 6], [678, 117, 13], [696, 121, 8]];
      const g7 = S.rng(7); let band = '', studs = '';
      for (let x = 184, k = 0; x < 672; x += 12, k++) { const e = Math.min(1, (x - 184) / 40, (672 - x) / 50), h = 6 + e * ((k % 4 === 1 ? 14 : k % 4 === 3 ? 8 : 11) + g7() * 3); band += el.r(x, 158, 12.4, h + 8, 1.2); }
      [262, 358, 454, 550].forEach(x => { studs += gem(x, 172, 5, '#c6a8ff', L, '#f4eefc'); });
      const trim = (() => { const [tg, tu] = lin([[0, mix(base, '#ffffff', .42)], [1, mix(base, '#ffffff', .2)]], 0, 158, 0, 184, true); return tg + U(band, tu, deep, 1.2) + studs; })();
      const mid = trim + pixels(cells, px) + rock(692, 192, 32, { seed: 4 }) + crystal(668, 189, 44, 16, -28, cr2) + crystal(719, 193, 48, 15, 24, cr2) + crystal(694, 183, 82, 23, -2, cr);
      const front = rock(8, 206, 20, { seed: 7 }) + crystal(-8, 204, 36, 12, -30, cr2) + crystal(8, 200, 54, 15, -4, cr)
        + sparkle(346, 24, 7, '#ffffff', L) + sparkle(560, 32, 6, '#ffffff', L);
      return [[], mid, front].map(v => v.length ? v : '');
    },
    // Tool Galaxy: planet dan rasi Kalajengking
    space(w) {
      const L = '#14203f', gold = '#f2d27a', pc = '#7fcfc6', mint = '#bfe6d6';
      const dust = (x, y, r, n, seed) => { const g = S.rng(seed); let s = ''; for (let i = 0; i < n; i++) { const a = g() * 6.28, d = r * Math.sqrt(g()); s += el.c(x + Math.cos(a) * d, y + Math.sin(a) * d, .6 + g() * 1.1); } return `<g fill="#ffffff" opacity=".8">${s}</g>`; };
      const px = 694, py = 112, pr = 50, rx = 86, ry = 17, B = bulat(0, 0, pr);
      const arc = b => `M${px - rx} ${py}A${rx} ${ry} 0 0 ${b ? 1 : 0} ${px + rx} ${py}`, ringA = b => `<g transform="rotate(-10 ${px} ${py})">${ln(arc(b), LOGAM, 9)}${ln(arc(b), '#f0b85a', 5.4)}${ln(arc(b), '#fbe2a6', 1.4)}</g>`;
      const planet = benda(px, py, 1, 0, bid(B, '#6fbdb2') + clip(`<path d="${B}"/>`, pol('M-52 -32C-34 -24 -10 -40 16 -32C32 -27 42 -34 54 -32V-17C40 -12 24 -20 6 -20C-16 -20 -34 -8 -54 -14ZM-54 8C-30 2 -12 16 12 11C30 7 42 11 54 8V20C36 26 20 20 0 22C-22 25 -36 18 -54 22Z', mint) + pol('M-54 30C-28 26 -6 36 18 31C34 28 42 32 54 30V54H-54Z', '#3f928d') + pol('M20 -50C40 -20 34 24 -4 52H56V-52Z', '#1f5a66', ' opacity=".26"')) + gar(B));
      const back = dust(60, 60, 70, 14, 3) + dust(640, 36, 74, 14, 5) + puff(22, 172, 17, pc, L);
      const mid = cloudBand([[170, 178], [290, 181], [410, 178], [530, 181], [646, 176]], 28, { c: '#9fe0d8', c2: '#3f8f98', line: L, bump: 52, amp: .9, flip: true, tiap: 2 })
        + `<g transform="translate(-8 -29)">${constel([[300.0, 48.0, 8], [308.2, 34.4, 8], [322.8, 22.5, 7]], gold, L) + constel([[308.2, 34.4, 8], [338.0, 44.6, 6], [347.9, 49.6, 11], [360.6, 49.7, 6], [397.1, 41.9, 8], [413.8, 30.8, 6], [433.9, 18.0, 6], [448.4, 28.4, 6], [463.5, 48.0, 8], [459.6, 67.4, 6], [452.1, 67.8, 7], [438.9, 68.0, 9]], gold, L)}<circle cx="347.9" cy="49.6" r="4" fill="#ff8a5c"/></g>`
        + puff(164, 188, 16, pc, L) + ringA(true) + planet + ringA(false) + puff(650, 186, 19, pc, L);
      const front = sparkle(162, 16, 7, '#ffffff', L) + sparkle(560, 26, 6, '#ffffff', L);
      return [back, mid, front];
    },
    // Trail: jalan ke bendera
    trail(w) {
      const L = dk(w.c, .15), c0 = mix(w.d, '#ffffff', .2), c1 = mix(w.a, '#ffffff', .45);
      const land = '<path d="M96 166C160 162 230 164 300 164C380 164 460 168 540 166C604 164 638 146 662 122C677 107 692 95 706 97C728 101 741 138 746 166C749 183 738 190 718 191C640 199 470 195 320 183C240 187 160 189 100 184C88 180 86 171 96 166Z"/>';
      const path = [[150, 178], [230, 180], [300, 176], [370, 178], [440, 180], [510, 178], [576, 177], [632, 162], [666, 136], [688, 113], [704, 102]];
      const bushes = [[588, 169, 9], [606, 163, 7], [652, 132, 9], [669, 117, 7]].map(([x, y, r]) => el.c(x, y - r * .4, r) + el.c(x + r * .9, y - r * .1, r * .7) + el.c(x - r * .9, y - r * .05, r * .65)).join('');
      const flag = benda(704, 100, 1, 0, gar('M0 0V-47', 1.4) + bid('M1 -46C9 -49 17 -43 28 -45.600Q24 -39 28 -32.400C17 -29.800 9 -35.800 1 -32.800Z', '#f6c65f'));
      const bird = (x, y, s) => `<g ${tr(x, y, s)}>${U('<path d="M-9 -1Q-5 -6 0 0Q5 -6 9 -1Q5 -3.4 0 2.6Q-5 -3.4 -9 -1Z"/>', '#ffffff', L, 1)}</g>`;
      const cl = (x, y, wd, flip = 1) => cloudS(x, y, wd, { flip });
      const back = cl(-44, 136, 140) + cl(-16, 12, 98, -1);
      const mid = cel(bushes, '#9fd6a6', { line: L, lw: 1.1, off: 1.6, top: '#d8f2c8', contour: false, noise: 'l', rough: true }) + cel(land, c0, { line: L, lw: 1.4, off: 3, top: c1, contour: false, noise: 'l', nO: .3 }) + ln('M100 169C160 165 230 167 300 167C380 167 460 171 540 169C606 167 640 149 664 125C679 109 693 98 706 100C715 102 723 111 729 123', '#fff4f8', 2.2, ' opacity=".85"') + ln(S.open(path), '#fff6e6', 2.6, ' stroke-dasharray="6 4"')
        + flower5(300, 187, 6, '#ffffff', '#ffd86b', L) + flower5(548, 187, 6, '#ffffff', '#ffd86b', L) + flower5(716, 156, 7, '#ffffff', '#ffd86b', L) + flag + cl(506, 32, 60);
      const front = cl(-34, 178, 78, -1) + bird(560, 22, 1.15) + bird(592, 8, .9) + bird(618, 26, .75) + sparkle(330, 26, 7, '#ffffff', L) + sparkle(430, 14, 5, '#ffffff', L);
      return [back, mid, front];
    },
    // Contact: amplop dan hortensia
    mail(w) {
      const L = '#1f2c6e', fo = { c: '#8fb4ff', c2: '#c4d6ff', mid: '#ffe07a', line: L }, fp = { c: '#f6b4d2', c2: '#ffd9ea', mid: '#ffe07a', line: L }, lfc = '#8fd0b0';
      const ll = (x, y, a, len, bend = .12) => leaf2(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, len * .42, lfc, L, bend);
      const back = ll(24, 32, -2.4, 30) + posy(40, 44, 29, Object.assign({ seed: 4, n: 10 }, fo));
      let perf = el.r(166, 158, 486, 20, 3), stripe = '';
      for (let x = 170; x < 650; x += 9) perf += el.c(x, 178, 4.4);
      for (let x = 150, k = 0; x < 660; x += 18, k++) stripe += `<path d="M${x} 162L${x + 9} 162L${x + 3} 175L${x - 6} 175Z" fill="${k % 2 ? '#7f9ef0' : '#ff9fc4'}"/>`;
      const air = U(perf, '#fffaf0', L, 1.2) + clip(el.r(170, 162, 478, 13, 2), stripe);
      const mid = air + ll(690, 82, -1.2, 28) + ll(716, 128, -.1, 28) + ll(690, 178, 1.1, 26)
        + posy(690, 98, 26, Object.assign({ seed: 6, n: 9 }, fp)) + posy(684, 146, 37, Object.assign({ seed: 5, n: 12 }, fo));
      const front = ll(4, 176, 2.5, 26) + posy(10, 160, 27, Object.assign({ seed: 9, n: 10 }, fp)) + sparkle(372, 34, 7, '#ffffff', L) + sparkle(520, 40, 6, '#ffffff', L);
      return [back, mid, front];
    }
  };

  function cloudBg(x, y, w, h, seed, c, lit, k, o) {
    const { bumps } = S.cloud(x, y, w, h, seed, o || {}), base = (c || '#ffffff').toLowerCase();
    const sh = `<path d="${tepiAwan(bumps.concat([[x + w / 2, y + h * .64, w * .47, h * .32]]))}"/>`;
    const [g, u] = lin([[0, '#ffffff'], [.6, base], [1, mix(base, '#9fb0e8', .22)]]);
    return g + gen(sh, base, { rim: mix(base, '#7f8cd0', .34), rw: Math.max(2, h * .035), inset: Math.max(3, h * .06), cw: Math.max(1.4, h * .022), cream: '#ffffff', fill: u, noise: 'l', nO: .32, rough: true });
  }
  function puffCloud(x, y, w, seed, c = '#ffffff', line = '#9db7f2') {
    const lc = c.toLowerCase(), nm = lc === '#ffffff' ? 'awan-putih' : lc === '#fff6e8' ? 'awan-emas' : null;
    if (nm) return aset(nm, x + w / 2, y + w * .42, w * .96, { flip: seed % 2 === 1 });
    const { bumps } = S.cloud(x, y, w, w * .42, seed, { lo: .36, hi: .6 }), base = c.toLowerCase();
    return gen(`<path d="${blobPath(bumps.concat([[x + w / 2, y + w * .27, w * .47, w * .13]]))}"/>`, base, { rim: mix(base, line.toLowerCase(), .6), rw: Math.max(1.6, w * .016), inset: w * .03, cw: w * .012, cream: '#ffffff', noise: 'l', nO: .3, rough: true });
  }
  S.cloudLit = cloudBg;
  Object.keys(FLOWS).forEach(k => { FLOWS[k] = scope(FLOWS[k]); });
  return { PAPAN, LOGAM, KREM, setebal, tebal, kur, benda, bid, pol, gar, bunga, kelopak, bintang, lumOf, scope, aset, ASET, halo, daunGugur, tunas, angin, padi, capung, balon, galaksi, cloudBg, puffCloud, gen, blobPath, marks, rough, noiseOn, TEX, mix, uid, tr, lin, rad, clip, cel, sparkle, glow, curlEnd, brush, smoke, nebula, leaf2, flower5, vine, gem, cloudS, flame,
    lantern2, plane2, drop2, heart2, envelope2, planet2, yarn2, moon2, bubble2, paw2, injakan, kucing, fish2, tome2, openBook2, quill2, paper, PAPER, twist, vine2, bough, bell, bellBud, firework, skyLantern, cloudBand, lily, lilyBud, silk, pad, crystal, rock, puff, pixels, constel, posy, FLOWS };
})();
