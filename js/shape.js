// Alat gambar SVG. U() = tumpukan bentuk jadi satu garis tepi, taper() = bentuk runcing di sepanjang tulang
window.SHP = (() => {
  const f = n => Math.round(n * 10) / 10;
  const pt = (x, y) => f(x) + ' ' + f(y);
  let uid = 0;
  const id = p => (p || 's') + (++uid);
  const rng = seed => { let s = Math.floor(Math.abs(seed * 9301 + 49297)) % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };

  // kurva Catmull-Rom
  function sample(pts, n = 8) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1].slice(0, 2));
    return out;
  }
  const seg = (p0, p1, p2, p3) => 'C' + pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6) + ' ' + pt(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6) + ' ' + pt(p2[0], p2[1]);
  function open(pts) { let d = 'M' + pt(pts[0][0], pts[0][1]); for (let i = 0; i < pts.length - 1; i++) d += seg(pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]); return d; }
  function closed(pts) { const N = pts.length; let d = 'M' + pt(pts[0][0], pts[0][1]); for (let i = 0; i < N; i++) d += seg(pts[(i - 1 + N) % N], pts[i], pts[(i + 1) % N], pts[(i + 2) % N]); return d + 'Z'; }

  // dua tepi di kiri kanan tulang, lebarnya w(t), t = 0..1
  function rails(pts, w, n = 8) {
    const S = sample(pts, n), N = S.length, L = [0];
    for (let i = 1; i < N; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    const tot = L[N - 1] || 1, A = [], B = [];
    for (let i = 0; i < N; i++) {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(N - 1, i + 1)];
      let nx = a[1] - b[1], ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
      const t = L[i] / tot, h = (typeof w === 'function' ? w(t) : w) / 2;
      A.push([S[i][0] + nx * h, S[i][1] + ny * h, t]); B.push([S[i][0] - nx * h, S[i][1] - ny * h, t]);
    }
    return { S, A, B, L, tot };
  }
  function taper(pts, w, n = 8) {
    const { A, B } = rails(pts, w, n), N = A.length, ring = A.slice();
    const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .8;
    for (let i = N - 1; i >= 0; i--) { if ((i === N - 1 || i === 0) && near(A[i], B[i])) continue; ring.push(B[i]); }
    return closed(ring);
  }
  // profil lebar
  const W = {
    lock: (w, k = .8) => t => w * Math.pow(1 - t, k),
    blunt: (w, k = 3) => t => w * Math.pow(Math.max(0, 1 - Math.pow(t, k)), .55),
    lens: (w, k = .85) => t => w * Math.pow(Math.sin(Math.PI * t), k),
    comet: (w, k = 1.5) => t => w * Math.pow(t, k),
    soft: (w, e = .14) => t => w * Math.min(1, Math.sin(Math.PI / 2 * Math.min(1, t / e)), Math.sin(Math.PI / 2 * Math.min(1, (1 - t) / e))),
    puff: (w0, w1) => t => w0 + (w1 - w0) * t
  };

  // tanpa warna, warnanya dari grup
  const el = {
    c: (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`,
    e: (x, y, rx, ry, rot) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}"${rot ? ` transform="rotate(${f(rot)} ${f(x)} ${f(y)})"` : ''}/>`,
    r: (x, y, w, h, rr = 0, rot = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rr)}"${rot ? ` transform="rotate(${f(rot)} ${f(x + w / 2)} ${f(y + h / 2)})"` : ''}/>`,
    p: d => `<path d="${d}"/>`
  };
  const fill = (shapes, c, extra = '') => `<g fill="${c}"${extra}>${shapes}</g>`;
  const tapak = el.p('M0 -1.5C5.6 -1.5 7.4 3.4 10.6 7.2C14.4 11.7 11.4 17.4 6.4 16.4C3.6 15.8 2 15.2 0 15.2C-2 15.2 -3.6 15.8 -6.4 16.4C-11.4 17.4 -14.4 11.7 -10.6 7.2C-7.4 3.4 -5.6 -1.5 0 -1.5Z') + el.e(-13.8, -1.8, 3.7, 5.5, -30) + el.e(-5.5, -10.6, 3.9, 6.1, -10) + el.e(5.5, -10.6, 3.9, 6.1, 10) + el.e(13.8, -1.8, 3.7, 5.5, 30);
  // exp = mode ekspor Figma
  const state = { exp: false };
  const U = (shapes, c, line, lw = 3, extra = '') => (line ? `<g${state.exp ? ' data-layer="garis"' : ''} fill="${line}" stroke="${line}" stroke-width="${f(lw * 2)}" stroke-linejoin="round"${extra}>${shapes}</g>` : '') + `<g${state.exp ? ' data-layer="isi"' : ''} fill="${c}"${extra}>${shapes}</g>`;
  const line = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

  const star4 = (x, y, s, k = .3) => { const c = s * k * .46, h = s * .74; return `M${pt(x, y - s)}Q${pt(x + c, y - c)} ${pt(x + h, y)}Q${pt(x + c, y + c)} ${pt(x, y + s)}Q${pt(x - c, y + c)} ${pt(x - h, y)}Q${pt(x - c, y - c)} ${pt(x, y - s)}Z`; };
  const star5 = (x, y, r, k = .48, rot = 0) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5 + rot * Math.PI / 180, rr = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + pt(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } return d + 'Z'; };
  const star5r = (x, y, r, c, line, rot = 0) => (line ? `<path d="${star5(x, y, r * .9, .5, rot)}" fill="${line}" stroke="${line}" stroke-width="${f(r * .55)}" stroke-linejoin="round"/>` : '') + `<path d="${star5(x, y, r * .9, .5, rot)}" fill="${c}" stroke="${c}" stroke-width="${f(r * .28)}" stroke-linejoin="round"/>`;

  function spiral(x, y, r, turns = 1.3, a0 = 0, dir = 1, end = .2, n = 18) {
    const pts = [], N = Math.max(6, Math.round(n * turns));
    for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + dir * t * turns * Math.PI * 2, rr = r * (1 - (1 - end) * t); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
    return pts;
  }
  const curl = (x, y, r, w, turns = 1.2, a0 = 0, dir = 1) => taper(spiral(x, y, r, turns, a0, dir), t => w * (1 - .8 * t), 3);

  function leaf(x0, y0, x1, y1, w, bend = .15) {
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0;
    return taper([[x0, y0], [mx - dy * bend, my + dx * bend], [x1, y1]], W.lens(w, .8), 6);
  }
  function flower(x, y, r, n = 5, rot = 0, kind = 'round') {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = rot + i * 360 / n, rad = a * Math.PI / 180, px = x + Math.cos(rad) * r * .55, py = y + Math.sin(rad) * r * .55;
      s += kind === 'sharp' ? el.p(leaf(x, y, x + Math.cos(rad) * r * 1.15, y + Math.sin(rad) * r * 1.15, r * .62, .08)) : el.e(px, py, r * .55, r * .36, a);
    }
    return s;
  }
  function cloud(x, y, w, h, seed = 1, o = {}) {
    const r = rng(seed), out = [];
    const n = Math.max(3, Math.round(w / (h * .62)));
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? .5 : i / (n - 1), rr = h * (.3 + .3 * Math.sin(Math.PI * (.15 + t * .7))) * (.85 + r() * .3);
      out.push([x + h * .32 + t * (w - h * .64) + (r() - .5) * h * .12, y + h * .6 - rr * .62, rr]);
    }
    const m = Math.max(2, Math.round(w / (h * .5)));
    for (let i = 0; i < m; i++) { const t = (i + .5) / m, rr = h * (.2 + r() * .08); out.push([x + rr + t * (w - rr * 2), y + h - rr, rr]); }
    const core = el.e(x + w / 2, y + h * .64, w * .47, h * .32);
    return { shapes: out.map(([a, b, c]) => el.c(a, b, c)).join('') + core, bumps: out };
  }
  function cloudLit(x, y, w, h, seed, c, lit, k = .09, o = {}) {
    const { shapes } = cloud(x, y, w, h, seed, o);
    return `<g fill="${lit}">${shapes}</g><g fill="${c}" transform="translate(0 ${f(h * k)})">${shapes}</g>`;
  }
  function blob(x, y, r, n = 7, wob = .18, seed = 1) {
    const g = rng(seed), pts = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (1 - wob + g() * wob * 2); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
    return closed(pts);
  }
  // pita terpilin. lebar + = sisi depan, - = sisi belakang
  // o.satin = [[gelap, badan, kilau] depan, [gelap, badan, kilau] belakang]
  function ribbon(pts, w, front, back, o = {}) {
    const k = o.twists || 2.2, ph = o.phase || 0, n = o.n || 10, env = W.soft(1, o.taper || .1), arah = t => Math.cos(Math.PI * k * t + ph);
    const { A, B, S } = rails(pts, t => w * arah(t) * env(t), n), N = S.length, sg = i => arah(A[i][2]) >= 0, bagian = [];
    // titik silang = tempat lebarnya nol
    let q = { depan: sg(0), a: [], b: [], dari: S[0] };
    for (let i = 0; i < N; i++) {
      if (i && sg(i) !== sg(i - 1)) {
        const u = Math.abs(arah(A[i - 1][2])), v = Math.abs(arah(A[i][2])), t = u / (u + v), x = [S[i - 1][0] + (S[i][0] - S[i - 1][0]) * t, S[i - 1][1] + (S[i][1] - S[i - 1][1]) * t];
        q.ke = x; bagian.push(q); q = { depan: sg(i), a: [], b: [], dari: x };
      }
      if (i && i < N - 1) { q.a.push(A[i]); q.b.push(B[i]); }
    }
    q.ke = S[N - 1]; bagian.push(q);
    return bagian.filter(q => q.a.length).sort((x, y) => x.depan - y.depan).map(({ depan, a, b, dari, ke }) => {
      const warna = o.satin && o.satin[depan ? 0 : 1], gid = warna && id('sr'), isi = warna ? `url(#${gid})` : depan ? front : back;
      const d = open([dari, ...a, ke]) + open([ke, ...b.slice().reverse(), dari]).replace(/^M[^A-Za-z]*/, '') + 'Z';
      let s = warna ? `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${f(dari[0])}" y1="${f(dari[1])}" x2="${f(ke[0])}" y2="${f(ke[1])}">${[[0, 0], [.26, 1], [.48, 2], [.56, 2], [.78, 1], [1, 0]].map(([t, i]) => `<stop offset="${t}" stop-color="${warna[i]}"/>`).join('')}</linearGradient>` : '';
      s += `<path d="${d}" fill="${isi}" stroke="${isi}" stroke-width="${f(Math.max(.8, w * .03))}" stroke-linejoin="round"/>`;
      const m = a.length, i0 = Math.round(m * .16), i1 = Math.round(m * .84);
      if (depan && o.shine !== false && i1 - i0 > 3) s += `<path d="${taper(a.slice(i0, i1).map((p, i) => [p[0] * .74 + b[i0 + i][0] * .26, p[1] * .74 + b[i0 + i][1] * .26]), W.lens(Math.max(1.4, w * .085), .8), 2)}" fill="${o.shineC || '#fff'}" fill-opacity="${o.shineO || .6}"/>`;
      return s;
    }).join('');
  }
  // miring = kemiringan meteor, biar bintangnya tetap tegak
  function meteor(len, w, c1, c2, seed = 3, miring = 0) {
    const g = rng(seed), k = (g() - .5) * .07 * len, a = id('me'), b = id('mi'), h = id('mh');
    const pudar = (gid, L, st) => `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${f(-L)}" y1="0" x2="0" y2="0">${st.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${op}"/>`).join('')}</linearGradient>`;
    const bilah = (L, y0, y1, ww, isi) => `<path d="${taper([[-L, y1 + k], [-L * .55, (y0 + y1) * .5 + k * .45], [0, y0]], W.comet(ww, 1.7), 8)}" fill="url(#${isi})"/>`;
    let s = pudar(a, len, [[0, c2, 0], [.3, c2, .32], [.62, c1, .62], [.9, c1, 1], [1, c1, 1]]) + pudar(b, len * .7, [[0, '#ffffff', 0], [.6, '#ffffff', .75], [1, '#ffffff', 1]])
      + `<radialGradient id="${h}"><stop offset="0" stop-color="${c1}" stop-opacity=".75"/><stop offset=".45" stop-color="${c1}" stop-opacity=".22"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/></radialGradient>`
      + `<circle r="${f(w * 6.4)}" fill="url(#${h})"/>`
      + bilah(len, 0, 0, w * 3.3, a) + bilah(len * .66, -w * 1.9, -w * 3.6, w * .75, a) + bilah(len * .5, w * 1.9, w * 3.2, w * .65, a) + bilah(len * .7, 0, 0, w * 1.3, b);
    for (let i = 0; i < 4; i++) { const t = .2 + i * .17 + g() * .05, sisi = i % 2 ? 1 : -1; s += `<path d="${star4(-len * t, k * t + sisi * w * (2.7 + g() * 1.5), w * (1.35 - i * .24), .26)}" fill="${i % 2 ? '#ffffff' : c1}"/>`; }
    return s + `<g transform="rotate(${f(-miring)})"><path d="${star4(0, 0, w * 3.4, .3)}" fill="${c1}" transform="rotate(45)"/><path d="${star4(0, 0, w * 6.4, .17)}" fill="#ffffff"/></g>`;
  }

  const pat = {
    dots: (pid, gap, r, c, rot = 45) => `<pattern id="${pid}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><circle cx="${gap / 2}" cy="${gap / 2}" r="${r}" fill="${c}"/></pattern>`,
    stars: (pid, size, c, seed = 7) => { const g = rng(seed); let s = ''; for (let i = 0; i < 7; i++) { const x = g() * size, y = g() * size, k = g(); s += k > .78 ? `<path d="${star4(x, y, 3 + g() * 3)}" fill="${c}"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(.6 + k * 1.2)}" fill="${c}" opacity="${f(.4 + g() * .6)}"/>`; } return `<pattern id="${pid}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">${s}</pattern>`; },
    waves: (pid, s, c, sw = 2) => `<pattern id="${pid}" width="${s * 2}" height="${s}" patternUnits="userSpaceOnUse"><path d="M0 ${s}A${s} ${s} 0 0 1 ${s * 2} ${s}M${-s} ${s * .5}A${s} ${s} 0 0 1 ${s} ${s * .5}M${s} ${s * .5}A${s} ${s} 0 0 1 ${s * 3} ${s * .5}" fill="none" stroke="${c}" stroke-width="${sw}"/><path d="M${s * .35} ${s}A${s * .65} ${s * .65} 0 0 1 ${s * 1.65} ${s}" fill="none" stroke="${c}" stroke-width="${sw}"/></pattern>`,
    paws: (pid, s, c) => `<pattern id="${pid}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><g fill="${c}" transform="translate(${s * .3} ${s * .3}) scale(${s / 104})">${tapak}</g><g fill="${c}" transform="translate(${s * .78} ${s * .74}) rotate(24) scale(${s / 138})">${tapak}</g></pattern>`
  };

  // warna dikalemkan biar tidak ngejreng
  const HX = {};
  function mute(hex) {
    if (HX[hex]) return HX[hex];
    const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6; }
    if (s < .12) return (HX[hex] = hex);
    const s2 = s > .4 ? .4 + (s - .4) * .38 : s, l2 = l > .35 && l < .86 ? l + (.88 - l) * .14 : l;
    const q = l2 < .5 ? l2 * (1 + s2) : l2 + s2 - l2 * s2, p = 2 * l2 - q;
    const t = x => { x = (x + 1) % 1; return x < 1 / 6 ? p + (q - p) * 6 * x : x < .5 ? q : x < 2 / 3 ? p + (q - p) * (2 / 3 - x) * 6 : p; };
    return (HX[hex] = '#' + [t(h + 1 / 3), t(h), t(h - 1 / 3)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase());
  }
  // semua #RRGGBB kecuali url(#id)
  const muteSvg = str => str.replace(/#[0-9a-fA-F]{6}\b/g, (m, off, all) => all[off - 1] === '(' ? m : mute(m));

  // geser warna HURUF BESAR ke warna bagian, putih dan emas dibiarkan
  function hsl(hex) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, sat = 0;
    if (d) { sat = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6; }
    return [h, sat, l];
  }
  function hexOf(h, sat, l) {
    const q = l < .5 ? l * (1 + sat) : l + sat - l * sat, p = 2 * l - q;
    const t = x => { x = (x + 1) % 1; return x < 1 / 6 ? p + (q - p) * 6 * x : x < .5 ? q : x < 2 / 3 ? p + (q - p) * (2 / 3 - x) * 6 : p; };
    return '#' + [t(h + 1 / 3), t(h), t(h - 1 / 3)].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
  }
  const hue = hex => hsl(hex)[0] * 360;
  function tone(str, H0, k = .55, satMul = .82) {
    const h0 = ((H0 % 360) + 360) % 360 / 360, memo = {};
    return str.replace(/#[0-9A-F]{6}\b/g, (m, off, all) => {
      if (all[off - 1] === '(') return m;
      if (memo[m]) return memo[m];
      const [h, sat, l] = hsl(m);
      const warm = h * 360 >= 20 && h * 360 <= 62 && l > .55;
      if (sat < .12 || warm) return (memo[m] = m);
      const dh = ((h0 - h + 1.5) % 1) - .5;
      return (memo[m] = hexOf((h + dh * k + 1) % 1, Math.min(.72, sat * satMul), l));
    });
  }

  return { f, pt, id, rng, sample, open, closed, rails, taper, W, el, fill, tapak, U, line, star4, star5, star5r, spiral, curl, leaf, flower, cloud, cloudLit, blob, ribbon, meteor, pat, mute, muteSvg, tone, hue, hsl, hexOf, state };
})();
