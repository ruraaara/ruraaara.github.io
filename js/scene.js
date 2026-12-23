// Latar tiap bagian dan sambungannya, digambar sesuai ukuran layar
window.SCENE = (() => {
  const S = window.SHP, B = window.BANNER, H = B.H, mix = B.mix, { f, el, U, taper, W } = S;

  // [atas, tengah, bawah]. huruf kecil = warna tetap, HURUF BESAR = ikut digeser SHP.tone
  const COL = {
    beranda: ['#2e2a74', '#6f62c8', '#efbad9'],
    fuwa: ['#e6f2ff', '#a6cdf6', '#5888d8'],
    lumen: ['#251f5e', '#2f2672', '#45328a'],
    agrialert: ['#fff3d6', '#cdeaa8', '#45a072'],
    malas: ['#fad6ea', '#b89cf0', '#5e46b4'],
    cdc: ['#ffead0', '#ffbc8c', '#d26a4c'],
    arsip: ['#233082', '#2b3b9e', '#1b2468'],
    inventaris: ['#131843', '#1b215a', '#10133a'],
    jejak: ['#2e2a74', '#dca9dc', '#b4d6f4'],
    kontak: ['#b4d6f4', '#3c48ae', '#1c205e']
  };
  const HUE = { beranda: 250, fuwa: 214, lumen: 252, agrialert: 145, malas: 268, cdc: 18, arsip: 230, inventaris: 232, jejak: 280, kontak: 228 };
  const GRAD = {
    // ungunya dipanjangkan biar tulisan putih kebaca
    beranda: 'linear-gradient(180deg,#2e2a74 0%,#5a4fb2 46%,#6f62c8 var(--sore,72%),#efbad9 100%)',
    jejak: 'linear-gradient(180deg,#2e2a74 0%,#4e45a8 12%,#8f7ad6 26%,#dca9dc 44%,#ffcbd8 58%,#ffe4cc 72%,#d4eaff 88%,#b4d6f4 100%)',
    kontak: 'linear-gradient(180deg,#b4d6f4 0%,#7893e3 11%,#4a5cc0 23%,#3c48ae 46%,#27307e 78%,#1c205e 100%)'
  };
  const gradOf = id => GRAD[id] || `linear-gradient(180deg,${COL[id][0]} 0%,${COL[id][1]} 52%,${COL[id][2]} 100%)`;
  // jenis sambungan ke bagian berikutnya
  const SEAM = { beranda: 'cumulus', fuwa: 'scroll', lumen: 'sunrise', agrialert: 'bush', malas: 'sunrise', cdc: 'scroll', arsip: 'nebula', inventaris: 'nebula', jejak: 'cumulus' };
  // warna sambungan [belakang, tengah]
  const SEAMCOL = {
    beranda: ['#d8afd9', '#f0dcf0'], fuwa: ['#4a72c8', '#3a3a96'], lumen: ['#8a5aa6', '#f2b4c4'], agrialert: ['#3f9a6a', '#a4d8a0'],
    malas: ['#7a5cc8', '#f0b4d0'], cdc: ['#b4605c', '#5a3c8c'], arsip: ['#1e2a74', '#182260'], inventaris: ['#161b4c', '#252a72'], jejak: ['#cce2f6', '#eef6fd']
  };

  // unsur pemandangan
  let pid = 0;
  const D = window.DECO;
  function lay(body, top, c, o = {}) {
    const rim = o.rim || mix(c, '#1a1240', .3), cream = o.cream || mix(c, '#ffffff', .5), d = o.d || 9, cw = o.cw || 2.6;
    const [g, u] = D.lin([[0, mix(c, '#ffffff', o.lift == null ? .14 : o.lift)], [1, o.base || mix(c, '#000000', .08)]], 0, o.y0, 0, o.y1, true);
    return g + `<path d="${top}" fill="none" stroke="${rim}" stroke-width="${o.rw || 7}" stroke-linejoin="round"/><path d="${body}" fill="${u}"/>`
      + D.clip(`<path d="${body}"/>`, `<path d="${top}" fill="none" stroke="${cream}" stroke-width="${f(2 * (d + cw))}" stroke-linejoin="round"/><path d="${top}" fill="none" stroke="${u}" stroke-width="${f(2 * d)}" stroke-linejoin="round"/>`
        + (o.noise === false ? '' : D.noiseOn(`<path d="${body}"/>`, o.noise || 'l', o.nO, D.lumOf(c))) + (o.inner || ''));
  }
  // bintang tidak digambar di belakang tulisan
  const TEKS = '.hello,.bio,.sub,.legend li,.pl text:not(.cnt),.skill b,.skill span,.node,.copy,.foot';
  let kosong = [];
  const kotakTeks = sec => {
    if (S.state.exp) return [];   // ekspor Figma jalan tanpa halaman
    const a = sec.getBoundingClientRect(), r = document.createRange();
    return [...sec.querySelectorAll(TEKS)].map(e => { r.selectNodeContents(e); const q = (e instanceof SVGElement ? e : r).getBoundingClientRect(); return [q.left - a.left - 12, q.top - a.top - 8, q.right - a.left + 12, q.bottom - a.top + 8]; }).filter(k => k[2] - k[0] > 30);
  };
  // hiasan latar menghindari papan judul
  let papan = [];
  const kotakPapan = sec => {
    if (S.state.exp) return [];
    const a = sec.getBoundingClientRect();
    return [...sec.querySelectorAll('.banner')].map(e => { const q = e.getBoundingClientRect(); return [q.left - a.left, q.top - a.top - q.height * .16, q.right - a.left, q.bottom - a.top]; });
  };
  const diPapan = (x, y, m = 0) => papan.some(k => x > k[0] - m && x < k[2] + m && y > k[1] - m && y < k[3] + m);
  const diTeks = (x, y, m = 0) => kosong.some(k => x > k[0] - m && x < k[2] + m && y > k[1] - m && y < k[3] + m);
  // x paling kiri yang aman buat hiasan di kanan tulisan
  const kananTeks = (x, jarak, y0 = 0, y1 = 1e9) => Math.max(x, ...kosong.filter(k => k[3] > y0 && k[1] < y1).map(k => k[2] + jarak));
  // fade 'down' = makin jarang ke bawah, 'up' = ke atas
  function starField(Wd, Hd, seed, c = '#fff', fade = 'down', op = .9) {
    const g = S.rng(seed), n = Math.min(700, Math.round(Wd * Hd / 3400)), T = ['', '', '']; let kilau = '';
    for (let i = 0; i < n; i++) {
      const x = g() * Wd, y = g() * Hd, k = g(), v = fade === 'down' ? 1.1 - y / Hd : fade === 'up' ? .1 + y / Hd : 1;
      if (g() > v || diTeks(x, y)) continue;
      if (k > .962) kilau += S.star4(x, y, 3.6 + g() * 3.6); else T[k > .86 ? 2 : k > .5 ? 1 : 0] += `M${f(x)} ${f(y)}h.01`;
    }
    return `<g data-layer="bintang" opacity="${op}">${T.map((d, i) => d && `<path d="${d}" fill="none" stroke="${c}" stroke-width="${[1.3, 1.9, 2.8][i]}" stroke-linecap="round" opacity="${[.45, .7, .95][i]}"/>`).join('')}${kilau && `<path d="${kilau}" fill="${c}"/>`}</g>`;
  }
  function skyline(Wd, base, hMax, seed, c, win, wp = .16) {
    const g = S.rng(seed); let x = -10, d = '', wins = '';
    while (x < Wd + 10) {
      const bw = 30 + g() * 64, bh = hMax * (.3 + g() * .7), top = base - bh, r = g();
      d += `M${f(x)} ${f(base + 2)}V${f(top)}`;
      if (r < .18) d += `L${f(x + bw / 2)} ${f(top - bw * .32)}L${f(x + bw)} ${f(top)}`;
      else if (r < .32) d += `Q${f(x + bw / 2)} ${f(top - bw * .55)} ${f(x + bw)} ${f(top)}`;
      else if (r < .46) d += `H${f(x + bw * .44)}V${f(top - 16)}H${f(x + bw * .56)}V${f(top)}H${f(x + bw)}`;
      else d += `H${f(x + bw)}`;
      d += `V${f(base + 2)}Z`;
      for (let wy = top + 9; wy < base - 8; wy += 13) for (let wx = x + 6; wx < x + bw - 8; wx += 11) if (g() < wp) wins += `M${f(wx)} ${f(wy)}h4.5v6.5h-4.5Z`;
      x += bw + (g() < .3 ? 4 + g() * 12 : -3);
    }
    return `<path d="${d}" fill="${c}"/>` + D.noiseOn(`<path d="${d}"/>`, 'd', .22) + `<path d="${wins}" fill="${win}"/>`;
  }
  function terraces(Wd, y0, Hd, cols, seed) {
    const g = S.rng(seed), n = cols.length, step = (Hd - y0) / (n + .3);
    let s = '';
    for (let i = 0; i < n; i++) {
      const y = y0 + i * step, pts = [];
      for (let k = 0; k <= 5; k++) pts.push([-40 + (Wd + 80) * k / 5, y + Math.sin(k * 1.3 + i * 1.7 + g()) * step * .28]);
      const top = S.open(pts), c = cols[i].toLowerCase(), dark = mix(c, '#1f4a2c', .5), cream = mix(c, '#fffbe0', .62);
      let tufts = '';
      const sp = S.sample(pts, 24);
      for (let k = 3; k < sp.length; k += 7 + (k % 3)) { const [x, yy] = sp[k]; tufts += D.marks(x, yy + 30, .95, (k % 2 ? 8 : -6), mix(c, dark, .55), cream); }
      s += lay(`${top}L${Wd + 40} ${Hd}L-40 ${Hd}Z`, top, c, { rim: mix(c, '#1f4a2c', .32), cream, y0: y - step * .3, y1: y + step * 1.2, inner: tufts, nO: .3 });
    }
    return s;
  }
  function sun(x, y, r, c, ray, n = 14) {
    let rays = '';
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r0 = r * 1.25, r1 = r * (i % 2 ? 1.75 : 2.1); rays += taper([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], W.lock(r * .18, 1), 2); }
    return D.halo(x, y, r * 3.1, c.toLowerCase(), .8) + `<path d="${rays}" fill="${ray}" opacity=".7"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/><circle cx="${f(x - r * .25)}" cy="${f(y - r * .25)}" r="${f(r * .55)}" fill="#fff" opacity=".45"/>`;
  }
  function gerimis(x, y, w, h, n, seed, c) {
    const g = S.rng(seed), [gr, u] = D.lin([[0, c, 0], [.18, c, .95], [.7, c, .6], [1, c, 0]], 0, y, 0, y + h, true); let d = '';
    for (let i = 0; i < n; i++) { const a = x + (i + g() * .9) / n * w, b = y + g() * h * .8, L = 16 + g() * 26; d += `M${f(a)} ${f(b)}l${f(-L * .3)} ${f(L)}`; }
    return gr + `<path d="${d}" fill="none" stroke="${u}" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  function bimaSakti(x0, y0, x1, y1, w, seed, cols, debu, op = 1) {
    const g = S.rng(seed), L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), dg = a * 180 / Math.PI, gauss = () => (g() + g() + g() - 1.5) / 1.5, n = Math.max(6, Math.round(L / (w * .4)));
    const at = (t, o) => [x0 + (x1 - x0) * t - Math.sin(a) * o, y0 + (y1 - y0) * t + Math.cos(a) * o];
    const isi = cols.map(c => D.rad([[0, c, .3], [.5, c, .12], [1, c, 0]], .5, .5, .5)), gelap = D.rad([[0, debu, .5], [.55, debu, .2], [1, debu, 0]], .5, .5, .5);
    const lonjong = (t, o, rx, ry, u, r = dg) => { const [x, y] = at(t, o); return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(r)} ${f(x)} ${f(y)})" fill="${u}"/>`; };
    let s = isi.map(q => q[0]).join('') + gelap[0]; const T = ['', '', '']; let kilau = '';
    for (let i = 0; i <= n; i++) { const t = i / n, m = .75 + .5 * Math.exp(-(((t - .55) / .3) ** 2)); s += lonjong(t, gauss() * w * .1, w * .66, w * .42 * m, isi[i % cols.length][1]); }
    for (let i = 0; i < n * 1.2; i++) s += lonjong(.06 + .88 * i / (n * 1.2), gauss() * w * .06, w * (.22 + g() * .22), w * (.045 + g() * .06), gelap[1], dg + (g() - .5) * 18);
    for (let i = 0; i < L * .32; i++) {
      const [x, y] = at(g(), gauss() * w * .4), k = g(); if (diTeks(x, y)) continue;
      if (k > .98) kilau += S.star4(x, y, 3.6 + g() * 3); else T[k > .88 ? 2 : k > .5 ? 1 : 0] += `M${f(x)} ${f(y)}h.01`;
    }
    return `<g opacity="${op}">${s}${T.map((d, i) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${[1.2, 1.8, 2.6][i]}" stroke-linecap="round" opacity="${[.5, .75, .95][i]}"/>`).join('')}<path d="${kilau}" fill="#fff"/></g>`;
  }
  function nebula(x, y, r, seed, cols) {
    const g = S.rng(seed), isi = cols.map(c => D.rad([[0, c.toLowerCase(), .26], [.5, c.toLowerCase(), .1], [1, c.toLowerCase(), 0]], .5, .5, .5)); let s = isi.map(q => q[0]).join('');
    for (let i = 0; i < 13; i++) { const a = i * 2.4 + g(), d = r * .16 * Math.sqrt(i) * (.8 + g() * .4), rr = r * (.42 + g() * .34); s += `<ellipse cx="${f(x + Math.cos(a) * d)}" cy="${f(y + Math.sin(a) * d * .62)}" rx="${f(rr)}" ry="${f(rr * (.5 + g() * .25))}" transform="rotate(${f(-24 + g() * 20)} ${f(x + Math.cos(a) * d)} ${f(y + Math.sin(a) * d * .62)})" fill="${isi[i % cols.length][1]}"/>`; }
    return s + sparkles(x - r * .6, y - r * .4, r * 1.2, r * .8, 7, seed + 3, ['#fff', '#FFE9A8']);
  }
  function arch(x, y, w, h, c, glow, line) {
    const r = w / 2, d = `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`, ir = r * .78, ix = x + r - ir;
    const di = `M${ix} ${y + h - 14}V${y + r + 6}A${ir} ${ir} 0 0 1 ${ix + ir * 2} ${y + r + 6}V${y + h - 14}Z`;
    return D.gen(`<path d="${d}"/>`, c.toLowerCase(), { rim: mix(c, line, .5), rw: 3, inset: 7, cw: 2.4, cream: mix(c, '#ffffff', .32), noise: 'd', nO: .22 }) + `<path d="${di}" fill="${glow}"/><path d="M${x + r} ${y + r * .32}V${y + h - 14}M${ix} ${y + r + h * .25}H${ix + ir * 2}" stroke="${c}" stroke-width="6"/>`;
  }
  // gunung: c = [kena cahaya, badan, teduh, kabut], wl/wr = lebar lereng, o.mahkota = titik puncak
  const lurus = (s, y0, y1, x0 = 0, x1 = 0) => D.lin(s.map(([o, c, a]) => [o, tetap(c), a]), x0, y0, x1, y1, true);
  function volcano(px, base, h, wl, wr, seed, c, o = {}) {
    const g = S.rng(seed), k = o.k || 1.8, cr = o.cr || h * .07, fase = g() * 6;
    const lebar = t => 1 - Math.pow(Math.max(0, t), 1 / k);
    // u = -1 kiri .. 1 kanan, t = 0 kaki .. 1 kawah
    const at = (u, t) => { const w = u < 0 ? wl : wr; return [px + u * (cr + (w - cr) * lebar(t)), base - h * t + (1 - u * u) * h * .1 * (1 - t)]; };
    const lekuk = (t, s) => (Math.sin(t * 13 + fase * s) * .55 + Math.sin(t * 27 + fase * 2.3 * s) * .3) * h * .016 * Math.min(1, (1 - t) * 5);
    const T = [0, .06, .13, .21, .3, .39, .48, .57, .66, .75, .84, .92];
    const L = T.map(t => { const p = at(-1, t); return [p[0], p[1] + lekuk(t, 1)]; }), R = T.map(t => { const p = at(1, t); return [p[0], p[1] + lekuk(t, -1.4)]; }).reverse();
    const mahkota = (o.mahkota || [[-1, 0], [-.45, .035], [-.05, .05], [.3, .03], [.62, .055], [1, .045]]).map(([x, y]) => [px + x * cr, base - h + y * h]);
    const top = L.concat(mahkota, R), garis = S.open(top), d = garis + `L${f(px + wr)} ${f(base + 60)}L${f(px - wl)} ${f(base + 60)}Z`;
    const bidang = (u, t0, t1, w, ph) => {
      const A = [], B = [];
      for (let i = 0; i <= 10; i++) { const s = i / 10, t = t0 + (t1 - t0) * s, v = u + Math.sin(s * 5.5 + ph) * .022 * (.25 + s); A.push(at(v, t)); B.push(at(v + w * Math.pow(s, .7) * (1 - Math.pow(s, 5)), t)); }
      return S.closed(A.concat(B.reverse()));
    };
    let teduh = '', terang = '';
    [[.96, 5, .2], [.74, 6, .13], [.5, 11, .08]].forEach(([t0, n, w]) => {
      for (let i = 0; i < n; i++) {
        const u = -1 + 2 * (i + .5 + (g() - .5) * .55) / n, a = t0 - g() * .1, b = .02 + g() * .12, ph = g() * 6;
        teduh += bidang(u, a, b, w * (.7 + g() * .5), ph); terang += bidang(u, a - .02, b + .05 + g() * .1, -w * (.35 + g() * .3), ph);
      }
    });
    // sisi kanan lebih teduh
    const inti = []; for (let i = 0; i <= 9; i++) { const t = 1 - i / 9; inti.push(at(.02 + Math.sin(i * 1.35 + fase) * .07 * (1 - t * .6), t)); }
    const sisi = S.open([mahkota[Math.floor(mahkota.length / 2)]].concat(inti.slice(1))) + `L${f(px + wr + 9)} ${f(base + 40)}` + 'L' + R.slice().reverse().map(p => S.pt(p[0] + 9, p[1])).join('L') + `L${f(px + cr + 4)} ${f(base - h - 6)}Z`;
    const y0 = base - h, [g1, u1] = lurus([[0, mix(c[1], c[0], .45)], [.4, c[1]], [1, c[3]]], y0, base);
    const [g2, u2] = lurus([[0, c[2], .95], [.6, c[2], .6], [1, c[2], 0]], y0, base);
    const [g3, u3] = lurus([[0, c[0], .95], [.55, c[0], .5], [1, c[0], 0]], y0, base);
    const [g4, u4] = lurus([[0, c[3], 0], [1, c[3], 1]], base - h * (o.kabut || .5), base - h * .04);
    const tepi = T.slice(3).reverse().map(t => { const p = at(-1, t); return [p[0] + 2, p[1] + lekuk(t, 1) + 1]; });
    return g1 + g2 + g3 + g4 + `<path d="${d}" fill="${u1}"/>`
      + D.clip(`<path d="${d}"/>`, `<path d="${sisi}" fill="${u2}" opacity=".78"/><path d="${teduh}" fill="${u2}" opacity=".5"/><path d="${terang}" fill="${u3}" opacity=".5"/>`
        + `<path d="${S.taper([mahkota[0]].concat(tepi), s => (o.tw || 6) * Math.min(1, s / .14) * Math.pow(1 - s, .75), 3)}" fill="${tetap(mix(c[0], '#ffffff', .5))}" opacity=".9"/>`
        + D.noiseOn(`<path d="${d}"/>`, 'l', .1, D.lumOf(c[1])) + `<rect x="${f(px - wl)}" y="${f(base - h * (o.kabut || .5))}" width="${f(wl + wr)}" height="${f(h + 62)}" fill="${u4}"/>`);
  }
  function gumpal(x, y, rx, ry, g, n = Math.max(4, Math.round(3.4 + rx / ry * 1.5 + g()))) {
    const w = [], simpul = [[x - rx, y]], pts = [[x - rx, y]];
    for (let i = 0; i < n; i++) w.push(.5 + .85 * Math.sin(Math.PI * (i + .5) / n) + g() * .45);
    const tot = w.reduce((p, q) => p + q); let s = 0;
    w.forEach(v => { s += v / tot; simpul.push([x - rx * Math.cos(Math.PI * s), y - ry * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, s))), .8)]); });
    for (let i = 0; i < n; i++) {
      const [ax, ay] = simpul[i], [bx, by] = simpul[i + 1], ch = Math.hypot(bx - ax, by - ay), r = ch * .555, m = Math.sqrt(r * r - ch * ch / 4);
      const cx = (ax + bx) / 2 - (by - ay) / ch * m, cy = (ay + by) / 2 + (bx - ax) / ch * m, a0 = Math.atan2(ay - cy, ax - cx); let a1 = Math.atan2(by - cy, bx - cx);
      while (a1 < a0) a1 += Math.PI * 2;
      const N = Math.max(7, Math.round(r * (a1 - a0) / 7)); for (let k = 1; k < N; k++) { const q = a0 + (a1 - a0) * k / N; pts.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r]); }
    }
    pts.push([x + rx, y]);
    return pts;
  }
  // lautan awan, skala(x) = besar gumpalan di x
  function cloudSea(Wd, Hd, y, R, seed, [terang, badan, teduh, bawah], o = {}) {
    const g = S.rng(seed), awan = [], skala = o.skala || (() => 1), atas = y - R * 1.25, y1 = Math.min(Hd, y + R * 1.7), kaki = (y - atas) / (y1 - atas), temu = mix(badan, bawah, .5);
    const baris = (k, jarak, turun) => { for (let x = -R * g(); x < Wd + R;) { const r = R * k * (.76 + g() * .5) * skala(x / Wd); awan.push([x, y + R * turun, r * (1.25 + g() * .35), r * (.86 + g() * .2)]); x += r * jarak * (.9 + g() * .5) + R * .08; } };
    baris(1, 1.45, 0); if (o.kecil) baris(.6, 2.7, .12);
    const [g1, u1] = lurus([[0, badan], [kaki, temu], [1, bawah]], atas, y1);
    const [g2, u2] = lurus([[0, terang], [kaki * .6, mix(terang, badan, .4)], [kaki, temu], [1, bawah]], atas, y1);
    const [g3, u3] = lurus([[0, teduh, .75], [kaki * .7, teduh, .4], [kaki, temu, 0]], atas, y1);
    let s = `<rect x="-20" y="${f(y - .5)}" width="${Wd + 40}" height="${f(Hd - y + 6)}" fill="${u1}"/>`;
    awan.forEach(([x, by, rx, ry]) => {
      const p = gumpal(x, by, rx, ry, g), jalur = (dx, dy) => S.open(p.map(q => [q[0] + ry * dx, q[1] + ry * dy])) + `V${f(y + R * .5)}H${f(p[0][0] + ry * dx)}Z`;
      s += `<path d="${jalur(0, 0)}" fill="${u2}"/>` + D.clip(`<path d="${jalur(0, 0)}"/>`, `<path d="${jalur(.07, .11)}" fill="${u1}"/><path d="${jalur(.2, .4)}" fill="${u3}"/>`);
    });
    return g1 + g2 + g3 + s;
  }
  // hasilnya [belakang kaki, depan kaki]
  function pijakan() {
    const g = S.rng(14), awan = (x, y, rx, ry, n) => {
      const alas = [[.985, .2], [.86, .36], [.45, .42], [0, .46], [-.45, .42], [-.86, .36], [-.985, .2]].map(([a, b]) => [x + a * rx, y + b * ry]);
      const d = S.closed(gumpal(x, y, rx, ry, g, n).concat(alas)), geser = (dx, dy, u) => `<path d="${d}" transform="translate(${f(ry * dx)} ${f(ry * dy)})" fill="${u}"/>`;
      const [g1, u1] = lurus([[0, '#e4d6f7'], [1, '#b7abec']], y - ry, y + ry * .5), [g2, u2] = lurus([[0, '#b3a2e8', .6], [1, '#a096e4', .7]], y - ry * .5, y + ry * .5);
      return g1 + g2 + `<path d="${d}" fill="#fffafd"/>` + D.clip(`<path d="${d}"/>`, geser(.08, .13, u1) + geser(.2, .46, u2));
    };
    return [awan(150, 82, 132, 42, 6), awan(92, 92, 66, 27, 4) + awan(208, 94, 74, 26, 4)].map(s => `<svg viewBox="0 0 300 108" aria-hidden="true">${s}</svg>`);
  }
  function plume(x, y, s, c) {
    const [gr, u] = lurus([[0, c, .75], [.45, c, .42], [1, c, 0]], y, y - 66 * s, x, x + 118 * s);
    const b = [[0, 0, 4.5], [3, -7, 6.5], [9, -14, 8], [17, -20, 9.5], [27, -25, 11.5], [29, -34, 8], [40, -31, 13], [54, -36, 14.5], [52, -46, 9], [70, -43, 16], [88, -50, 17], [84, -61, 11], [106, -58, 17]];
    return gr + `<g fill="${u}">${`<path d="${b.map(([a, e, r]) => `M${f(x + (a - r) * s)} ${f(y + e * s)}a${f(r * s)} ${f(r * s)} 0 1 1 ${f(r * 2 * s)} 0a${f(r * s)} ${f(r * s)} 0 1 1 ${f(-r * 2 * s)} 0Z`).join('')}"/>`}</g>`;
  }
  function birds(x, y, n, s, c, seed) {
    const g = S.rng(seed); let d = '';
    for (let i = 0; i < n; i++) { const bx = x + i * 26 * s + g() * 10, by = y + (g() - .5) * 26 * s, k = s * (.7 + g() * .5); d += `M${f(bx - 10 * k)} ${f(by - 3 * k)}Q${f(bx - 4 * k)} ${f(by - 7 * k)} ${f(bx)} ${f(by)}Q${f(bx + 4 * k)} ${f(by - 7 * k)} ${f(bx + 10 * k)} ${f(by - 3 * k)}`; }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function sparkles(x0, y0, w, h, n, seed, cols) {
    const g = S.rng(seed); let s = '';
    for (let i = 0; i < n; i++) { const x = x0 + g() * w, y = y0 + g() * h, k = g(); if (diTeks(x, y, 10) || diPapan(x, y, 18)) continue; s += k > .55 ? `<path d="${S.star4(x, y, 5 + k * 9)}" fill="${cols[i % cols.length]}"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.4 + k * 2.4)}" fill="${cols[i % cols.length]}" opacity=".85"/>`; }
    return s;
  }
  // b = [jam, derajat, terang], g = pasangan yang disambung. Lepus = kelinci, Crux = Gubug Penceng
  const RASI = {
    lepus: { p: [5.5, -18.2], b: [[5.546, -17.82, 2.6], [5.471, -20.76, 2.8], [5.091, -22.37, 3.2], [5.216, -16.21, 3.3], [5.782, -14.82, 3.5], [5.741, -22.45, 3.6], [5.94, -14.17, 3.7], [5.855, -20.88, 3.8], [5.327, -13.18, 4.3], [5.221, -12.94, 4.4]],
      g: [[9, 3], [8, 3], [3, 2], [2, 1], [1, 0], [0, 3], [0, 4], [4, 6], [1, 5], [5, 7]],
      siluet: k => el.p(S.closed([[6.9, .1], [6.6, -.9], [5.7, -1.9], [5, -2.6], [5.1, -5], [4.5, -7.4], [3.7, -5.4], [3.6, -3.2], [2.9, -5.2], [1.5, -6.9], [1.4, -4.6], [2.3, -2.6], [1.2, -2], [-1, -2.9], [-3.4, -3.6], [-5.3, -3.1], [-6.1, -4.3], [-7.3, -4], [-7.4, -2.6], [-6.5, -1.7], [-7, .4], [-6.7, 2.4], [-5.9, 4.1], [-4.6, 5.1], [-2.4, 5.2], [-.6, 4.9], [-1.3, 4.1], [.4, 3.6], [2.2, 3.3], [3.4, 4.3], [4.8, 5], [6.4, 4.9], [5.7, 4.1], [4.8, 2.8], [5, 1.7], [6, 1.2]].map(([a, b]) => [a * k, b * k]))) },
    crux: { p: [12.52, -60.1], b: [[12.443, -63.1, .8], [12.795, -59.69, 1.25], [12.519, -57.11, 1.6], [12.252, -58.75, 2.8], [12.356, -60.4, 3.6]], g: [[0, 2], [1, 3]] }
  };
  function rasi(nama, x, y, k, c = '#FFD98A', merah = -1) {
    const R = RASI[nama], cd = Math.cos(R.p[1] * Math.PI / 180), P = R.b.map(([ra, de, m]) => [x - (ra - R.p[0]) * 15 * cd * k, y - (de - R.p[1]) * k, Math.max(3.4, 11.6 - m * 2)]);
    const garis = R.g.map(([i, j]) => { const [ax, ay, ar] = P[i], [bx, by, br] = P[j], L = Math.hypot(bx - ax, by - ay), u = (ar + 2) / L, v = 1 - (br + 2) / L; return u < v ? `M${f(ax + (bx - ax) * u)} ${f(ay + (by - ay) * u)}L${f(ax + (bx - ax) * v)} ${f(ay + (by - ay) * v)}` : ''; }).join('');
    return (R.siluet ? `<g transform="translate(${f(x)} ${f(y)})" fill="#cbbcff" opacity=".2">${R.siluet(k)}</g>` : '') + `<path d="${garis}" fill="none" stroke="${c}" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>`
      + P.map(([a, b, r], i) => (r > 5 ? D.halo(a, b, r * 2.1, i === merah ? '#ffb59a' : '#fff1c4', .5) : '') + `<path d="${S.star4(a, b, r)}" fill="${i === merah ? '#ffc4ae' : c}"/>`).join('');
  }
  function uiCard(x, y, s, rot, c) {
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})">${U(el.r(-34, -26, 68, 52, 10), '#FFFFFF', '#6B4FC8', 2)}<rect x="-26" y="-18" width="52" height="7" rx="3.5" fill="${c}" opacity=".5"/>${[0, 1, 2, 3].map(i => `<rect x="${-24 + i * 13}" y="${16 - [10, 22, 16, 28][i]}" width="9" height="${[10, 22, 16, 28][i]}" rx="2" fill="${['#FF8FC7', '#8E62FF', '#C6F432', '#5FB8FF'][i]}"/>`).join('')}</g>`;
  }
  // sambungan
  // pakai rgb() karena kode heks yang isinya angka semua ikut digeser tone()
  const tetap = c => 'rgb(' + [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).join() + ')';
  function veil(c, Wd, y0, y1, dir) {
    const rgb = tetap(c), a = dir === 'turun' ? [0, .6, 1] : [1, .5, 0];
    const [g, u] = D.lin([[0, rgb, a[0]], [.55, rgb, a[1]], [1, rgb, a[2]]], 0, y0, 0, y1, true);
    return `${g}<rect x="-20" y="${f(dir === 'turun' ? y0 : -2)}" width="${Wd + 40}" height="${f((dir === 'turun' ? y1 + 40 : y1 + 2) - (dir === 'turun' ? y0 : 0))}" fill="${u}"/>`;
  }
  function seam(kind, Wd, Hs, cols, cTo, seed, accent) {
    const g = S.rng(seed);
    const L = [[.18, cols[0], .5], [.42, cols[1], .32], [.66, cTo, .16]].map(([t, c, rr]) => {
      const y = Hs * t, R = Hs * rr * (kind === 'scroll' ? .55 : 1), step = R * (kind === 'bush' ? 1.05 : 1.3), b = [];
      for (let x = -R * (.3 + g()); x < Wd + R; x += step * (.72 + g() * .42)) b.push([x, y + R * (.55 + g() * .5), R * (.8 + g() * .48)]);
      return { y, c, R, b };
    });
    // tinggi lapisan di titik x
    const topAt = (lay, x) => { let t = lay.y + lay.R * .9; lay.b.forEach(([bx, by, br]) => { const dx = Math.abs(x - bx); if (dx < br) t = Math.min(t, by - Math.sqrt(br * br - dx * dx)); }); return t; };
    let s = '';
    L.forEach(({ y, c, R, b }, li) => {
      const lit = mix(c, '#ffffff', kind === 'nebula' ? .12 : .35);
      const shapes = b.map(([x, yy, r]) => el.c(x, yy, r)).join('') + el.r(-20, y + R * .9, Wd + 40, Hs, 0);
      if (kind === 'nebula') s += `<g fill="${li === 2 ? tetap(c) : c}" opacity="${li === 2 ? 1 : .7}">${shapes}</g>`;
      else {
        const top = [];
        for (let x = -20; x <= Wd + 24; x += 4) { let t = y + R * .9; b.forEach(([bx, by, br]) => { const dx = Math.abs(x - bx); if (dx < br) t = Math.min(t, by - Math.sqrt(br * br - dx * dx)); }); top.push(f(x) + ' ' + f(t)); }
        const tp = S.open(top.filter((_, i) => i % 3 === 0 || i === top.length - 1).map(p => p.split(' ').map(Number))), cl = c.toLowerCase();
        s += lay(`${tp}L${Wd + 24} ${Hs + 30}L-20 ${Hs + 30}Z`, tp, cl, { rim: mix(cl, '#1a1240', .26), cream: mix(cl, '#ffffff', .55), y0: y - R, y1: y + R * 1.2, d: Math.max(5, R * .1), cw: Math.max(1.8, R * .035), rw: Math.max(5, R * .08), lift: .2, nO: .24, base: li === 2 ? tetap(cl) : '' });
      }
      if (li === 2) s += veil(cTo, Wd, Hs * .8, Hs - 3, 'turun');
      if (kind === 'bush' && li > 0) {
        let fl = '';
        // sela kosong buat jejak kaki
        for (let x = 30 + g() * 90; x < Wd; x += 70 + g() * 120) fl += li === 2 && x > Wd * .46 - 26 && x < Wd * .46 + 156 ? '' : H.flower(x, y + R * .5 + g() * R * .6, 7 + g() * 5, li === 2 ? '#ffffff' : '#ffe3f3', '#f6c65f', 5, g() * 72);
        s += fl;
      }
    });
    if (kind === 'scroll') {
      let sw = '';
      [0, 1].forEach(li => {
        const lay = L[li], nx = L[li + 1], col = mix(lay.c, '#ffffff', .42);
        lay.b.forEach(([bx, by, br]) => {
          if (br < lay.R * .92 || g() > .45) return;
          const r = br * .26, cx = bx + (g() - .5) * br * .3, cy = by - br * .42;
          if (cy + r + 5 > topAt(nx, cx) || cy + r + 5 > topAt(nx, cx - r) || cy + r + 5 > topAt(nx, cx + r)) return;
          sw += `<path d="${S.open(S.spiral(cx, cy, r, 1.2, g() * 6, g() < .5 ? 1 : -1, .22, 12))}" stroke="${col}" stroke-width="${f(Math.max(2, lay.R * .06))}"/>`;
        });
      });
      s += `<g fill="none" stroke-linecap="round" opacity=".9">${sw}</g>`;
    }
    return s + (accent || '');
  }

  // pemandangan tiap bagian
  // di HP, hiasan di belakang judul dilewati
  const sempit = Wd => Wd < 700;
  const BUILD = {
    beranda(Wd, Hd, g) {
      const W2 = Wd / 2;
      return starField(Wd, Hd * .75, 11, '#fff', 'down')
        + (Wd > 960 ? rasi('lepus', Wd * .115, Hd * .19, 15) + rasi('crux', Wd * .885, Hd * .165, 15, '#FFE3F6', 2) : rasi('lepus', 74, Hd * .1, 8) + (sempit(Wd) ? '' : rasi('crux', Wd - 44, Hd * .1, 9, '#FFE3F6', 2)))
        + H.planet(Wd > 960 ? Math.max(Wd * .9, Math.min(Wd - 64, 1240)) : Wd - 58, Hd * .3, Wd > 960 && Wd < 1200 ? 22 : 26, '#f3a9d6', '#f3c878') + H.planet(Wd * .06, Hd * (Wd > 960 ? .4 : .16), 12, '#9fd8f6')
        + (Wd > 960 ? H.star(Wd * .56, Hd * .12, 9, 10) : '') + (diTeks(Wd * .6, Hd * .17, 10) ? '' : `<path d="${S.star4(Wd * .6, Hd * .17, 10)}" fill="#fff"/>`)
        + `<g opacity=".9">${S.ribbon((Wd > 960 ? [[-60, .66], [W2 * .5, .58], [W2, .72], [W2 * 1.5, .77], [Wd + 60, .62]] : [[-60, .27], [W2 * .5, .21], [W2, .3], [W2 * 1.5, .23], [Wd + 60, .29]]).map(([x, y]) => [x, Hd * y]), 52, '', '', { twists: 2.6, satin: [['#a98ad8', '#d6b9f0', '#fbeafd'], ['#6b59b6', '#8a75cc', '#a896de']] })}</g>`
        + `<g opacity=".8">${S.ribbon((Wd > 960 ? [[-60, .78], [W2 * .6, .72], [W2 * 1.1, .84], [Wd + 60, .76]] : [[-60, .35], [W2 * .6, .31], [W2 * 1.1, .37], [Wd + 60, .33]]).map(([x, y]) => [x, Hd * y]), 30, '', '', { twists: 2, phase: .7, satin: [['#7f9ae6', '#abc4f7', '#e8f1ff'], ['#4f64c4', '#6a80da', '#8ba0e8']] })}</g>`
        + (Wd > 960 ? S.cloudLit(-60, Hd * .46, 300, 90, 3, '#F3D6F2', '#FFFFFF') + S.cloudLit(kananTeks(Wd - 128, 30), Hd * .5, 300, 84, 8, '#F3D6F2', '#FFFFFF') : S.cloudLit(-90, Hd * .2, 200, 64, 3, '#F3D6F2', '#FFFFFF'))
        + sparkles(0, Hd * .1, Wd, Hd * .5, 16, 21, ['#fff', '#FFE9A8', '#FFD6F2']);
    },
    fuwa(Wd, Hd, g, w) {
      const sg = 'sun' + (++pid);
      return `<defs><radialGradient id="${sg}"><stop offset="0" stop-color="#F8E3C8" stop-opacity=".75"/><stop offset=".5" stop-color="#F3D9C6" stop-opacity=".28"/><stop offset="1" stop-color="#F3D9C6" stop-opacity="0"/></radialGradient></defs><circle cx="${f(Wd * .3)}" cy="${f(Hd * .08)}" r="${f(Math.max(420, Wd * .36))}" fill="url(#${sg})"/>`
        + S.cloudLit(-80, -30, 420, 150, 12, '#FFFFFF', '#FFFFFF') + S.cloudLit(-40, 40, 260, 96, 4, '#EAF3FF', '#FFFFFF')
        + S.cloudLit(Wd - 380, -20, 440, 150, 7, '#FFFFFF', '#FFFFFF') + (sempit(Wd) ? '' : S.cloudLit(Wd - 230, 70, 250, 90, 2, '#EAF3FF', '#FFFFFF'))
        + gerimis(Wd - 225, 148, 215, Hd * .4, 24, 5, '#ffffff') + gerimis(-10, 128, 190, Hd * .42, 22, 9, '#ffffff')
        + (Wd > 960 ? D.angin(Wd * .105, Hd * .345, .82) : '')
        + (sempit(Wd) ? '' : `<path d="M${f(Wd * .4)} 104Q${f(Wd * .46)} 70 ${f(Wd * .5)} 92T${f(Wd * .57)} 84" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>` + `<g transform="translate(${f(Wd * .58)} 82)">${H.plane(0, 0, .9, -10, '#ffffff', '#c3dbf8')}</g>`)
        + sparkles(0, 60, Wd, Hd * .8, 14, 31, [w.b, '#fff']);
    },
    lumen(Wd, Hd, g, w, gr) {
      let lan = '';
      [[.04, .22, .9], [.09, .5, .6], [.03, .72, .5], [.974, .3, .72], [.9, .58, .55], [.97, .8, .45], [.18, .1, .4]].forEach(([x, y, s], i) => { if (!diPapan(Wd * x, Hd * y, 64)) lan += H.lantern(Wd * x, Hd * y, s, i % 3 === 1 ? '#f4b45c' : '#f0924c'); });
      return starField(Wd, Hd * .8, 23, '#fff', 'down', .8)
        + lan
        + skyline(Wd, gr - 50, 150, 5, '#3A2A86', '#FFC46B', .1) + skyline(Wd, gr - 10, 95, 9, '#22175E', '#FFD98A', .16)
        + sparkles(0, 0, Wd, Hd * .7, 14, 41, ['#fff', w.a, '#cdb9ff']);
    },
    agrialert(Wd, Hd, g, w, gr) {
      return sun(Wd * .86, Hd * (Wd > 960 || sempit(Wd) ? .17 : .23), 54, '#FFE27A', '#FFD06B')
        + (sempit(Wd) ? '' : birds(Wd * .7, Hd * .12, 3, 1, '#5E7A4A', 3) + S.cloudLit(-60, Hd * .08, 260, 74, 14, '#FFFFFF', '#FFFFFF') + (Wd > 960 ? S.cloudLit(Wd * .52, Hd * .05, 200, 60, 6, '#FFFFFF', '#FFFFFF') : ''))
        + terraces(Wd, gr - Hd * .26, Hd, ['#CFF0A8', '#A8E07E', '#7ACB68', '#4EAE5E', '#2E9459'], 7)
        + (Wd > 960 ? D.padi(Wd * .012, gr + 60, Hd * .5, 1, 3) + D.padi(Wd * .068, gr + 60, Hd * .36, -1, 8) + D.padi(Wd * .988, gr + 60, Hd * .48, -1, 5) + D.padi(Wd * .945, gr + 60, Hd * .34, 1, 11) : D.padi(Wd * .03, gr + 60, 250, 1, 3) + D.padi(Wd * .97, gr + 60, 230, -1, 5))
        + H.dragonfly(Wd * .045, Hd * (Wd > 960 ? .46 : .36), 1.1, -24)
        + sparkles(0, Hd * .1, Wd, Hd * .5, 10, 51, ['#fff', '#FFE27A']);
    },
    malas(Wd, Hd, g, w) {
      const pp = 'pw' + (++pid);
      const pawBg = S.state.exp ? (() => { let s = ''; for (let y = 36; y < Hd; y += 120) for (let x = 36 + (y / 120 % 2) * 60; x < Wd; x += 120) s += H.paw(x, y, .8, -18, '#fff'); return `<g data-layer="pola-jejak" opacity=".07">${s}</g>`; })() : `<defs>${S.pat.paws(pp, 120, '#fff')}</defs><rect width="${Wd}" height="${Hd}" fill="url(#${pp})" opacity=".07"/>`;
      const by = Wd > 960 ? .4 : .2, tb = Wd > 960 ? .62 : 1;
      return pawBg
        + H.yarn(Wd * .05, Hd * by, 34, w.a) + H.yarn(Wd * .95, Hd * .62, 26, '#b79af0')
        + `<path d="${S.open(D.curlEnd(S.sample([[Wd * .05 + 20, Hd * by + 28], [Wd * .072, Hd * (by + .16 * tb)], [Wd * .03, Hd * (by + .3 * tb)], [Wd * .034, Hd * (by + .42 * tb)], [Wd * .058, Hd * (by + .49 * tb)]], 6), 17, 1, 1.2))}" fill="none" stroke="${w.a}" stroke-width="3" stroke-linecap="round"/>`
        + (Wd <= 960 ? '' : uiCard(Wd - Math.min(Wd * .0225, 44), Hd * .24, Math.min(.9, (Wd * .045 - 4) / 78), 8, w.d))
        + H.fish(Wd * .9, Hd * .36, 1.3, -20, '#8fd3ff') + H.bubble(Wd * .12, Hd * .74, 16) + H.bubble(Wd * .15, Hd * .68, 9) + H.bubble(Wd * .86, Hd * .82, 13)
        + (sempit(Wd) || diPapan(Wd * .5, Hd * .07, 12) ? '' : H.bubble(Wd * .5, Hd * .07, 10))
        + sparkles(0, 0, Wd, Hd * .8, 14, 61, [w.b, '#fff', '#FFE27A']);
    },
    cdc(Wd, Hd, g, w, gr) {
      const trail = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" opacity=".9"/>`;
      return sun(Wd * .1, Hd * .2, 48, '#FFF1C2', '#FFD9A0') + S.cloudLit(-50, Hd * .34, 240, 70, 5, '#FFF3E2', '#FFFFFF')
        + (Wd <= 960 ? '' : S.cloudLit(Wd - 330, Hd * .06, 360, 100, 21, '#FFF3E2', '#FFFFFF') + trail(`M${f(Wd * .62)} ${f(Hd * .12)}C${f(Wd * .7)} ${f(Hd * .02)} ${f(Wd * .76)} ${f(Hd * .2)} ${f(Wd * .72)} ${f(Hd * .22)}S${f(Wd * .78)} ${f(Hd * .08)} ${f(Wd * .9)} ${f(Hd * .1)}`) + `<g transform="translate(${f(Wd * .9)} ${f(Hd * .1)})">${H.plane(0, 0, 1.2, -6)}</g>`)
        + skyline(Wd, gr - 40, 120, 13, '#E7895A', '#FFE3B8', .08)
        + D.aset('pinus', Wd * .045, gr + 6, Math.min(280, Wd * .24)) + D.aset('pinus', Wd * .985, gr + 10, Math.min(230, Wd * .19), { flip: true })
        + skyline(Wd, gr - 26, 84, 17, '#C9643A', '#FFE3B8', .14)
        + sparkles(0, 0, Wd, Hd * .7, 12, 71, ['#fff', '#FFF1C2']);
    },
    arsip(Wd, Hd, g, w, gr) {
      const ah = Math.min(Hd * .62, 520), aw = Math.min(140, Wd * .1); Hd = gr + 40;
      return starField(Wd, Hd, 33, '#fff', 'none', .55)
        + arch(-aw * .3, Hd - ah, aw, ah, '#3A2C8F', '#4B3BAA', '#1A1250') + arch(aw * .85, Hd - ah * .78, aw * .8, ah * .78, '#33277F', '#45369E', '#1A1250')
        + arch(Wd - aw * .7, Hd - ah, aw, ah, '#3A2C8F', '#4B3BAA', '#1A1250') + arch(Wd - aw * 1.75, Hd - ah * .78, aw * .8, ah * .78, '#33277F', '#45369E', '#1A1250')
        + sparkles(0, 0, Wd, Hd, 14, 81, ['#FFE27A', '#fff', '#FFB8EC']);
    },
    inventaris(Wd, Hd, g, w) {
      return starField(Wd, Hd, 43, '#fff', 'none', .9) + starField(Wd, Hd, 47, '#FFE9A8', 'up', .5)
        + nebula(Wd * .1, Hd * .3, 260, 3, ['#7B5CFF', '#FF8FC7', '#3FD0C0']) + nebula(Wd * .9, Hd * .72, 300, 9, ['#3FD0C0', '#7B5CFF', '#5FB8FF']) + (Wd > 960 ? D.galaksi(kananTeks(Wd * .8, 130, 0, 260), Hd * .13, 118, { seed: 6, rot: -24, bintang: 150 }) : nebula(Wd * .72, 84, 140, 5, ['#3FD0C0', '#5F7BFF']))
        + (diTeks(Wd * .94, Hd * .14, 40) ? '' : H.planet(Wd * .94, Hd * .14, 22, '#f0a65f', '#f3c878')) + H.planet(Wd * .04, Hd * .78, 16, '#7fd8c6') + H.planet(Wd * .5, Hd * .95, 9, '#f3a9d6')
        + sparkles(0, 0, Wd, Hd, 18, 91, ['#fff', '#FFE9A8', '#9FE3FF']);
    },
    jejak(Wd, Hd, g) {
      let cl = '';
      for (let y = 380, k = 0; y < Hd - 300; y += 420, k++) { const left = k % 2 === 0, cw = 260 + (k % 3) * 60; cl += S.cloudLit(left ? -cw * .45 : Wd - cw * .55, y, cw, cw * .32, 30 + k, y / Hd < .4 ? '#E7DBFF' : '#FFFFFF', '#FFFFFF'); }
      return starField(Wd, Math.min(Hd * .3, 900), 53, '#fff', 'down', .9) + cl + (sempit(Wd) ? '' : birds(Wd * .2, Hd * .842, 4, 1.1, '#6A6FB0', 5) + birds(Wd * .1, Hd * .66, 3, .9, '#8A72CA', 9))
        + (sempit(Wd) ? H.moon(Wd - 62, 336, 30) : H.moon(Math.min(Wd - 44, kananTeks(Wd * .88, 46)), 160, 34)) + sparkles(0, 0, Wd, Hd * .35, 16, 101, ['#fff', '#FFE9A8']);
    },
    kontak(Wd, Hd, g) {
      return bimaSakti(-60, Hd * .3, Wd + 60, Hd * (Wd > 960 ? .74 : .62), Math.min(330, 190 + Wd * .1), 5, ['#b9a4ff', '#8fb4ff', '#ffbfe6'], '#27317f', Wd > 960 ? .9 : .8)
        + starField(Wd, Hd, 63, '#fff', 'up', .9)
        + sparkles(0, Hd * .3, Wd, Hd * .45, 14, 111, ['#fff', '#FFE9A8', '#FFB8EC'])
        + pegunungan(Wd, Hd);
    }
  };
  // Merbabu di belakang, Merapi di depan. puncak = letak kawah
  const puncak = (Wd, Hd) => Wd > 960 ? [Wd * .76, Hd - 306] : [Wd * .66, Hd - 246];
  function pegunungan(Wd, Hd) {
    const lb = Wd > 960, b = Hd - (lb ? 54 : 46), [mx, my] = puncak(Wd, Hd), h = b - my, s = lb ? 1 : .74;
    const [gg, gu] = D.rad([[0, '#ffc9dd', .7], [.4, '#d9a4ea', .4], [.75, '#8f86e0', .14], [1, '#6f78d8', 0]], .5, .5, .5);
    return gg + `<ellipse cx="${f(Wd * (lb ? .62 : .5))}" cy="${f(b - 26)}" rx="${f(Math.max(420, Wd * .62))}" ry="${f(h * 1.3)}" fill="${gu}"/>`
      + volcano(lb ? Wd * .5 : Wd * .14, b, h * .76, Math.min(430, Wd * (lb ? .3 : .62)), Math.min(430, Wd * (lb ? .3 : .66)), 34, ['#c3b4f4', '#8285dc', '#6167c2', '#b095e4'],
        { cr: lb ? 62 : 44, k: 1.55, tw: 4, mahkota: [[-1, .05], [-.7, .012], [-.42, .045], [-.08, -.02], [.24, .03], [.55, .008], [1, .07]] })
      + plume(mx - 2 * s, my + 5, s * 1.15, '#f3e4fb')
      + volcano(mx, b, h, Math.min(480, Wd * (lb ? .33 : .74)), Math.min(460, Wd * (lb ? .31 : .64)), 7, ['#d3c2f8', '#6a70d0', '#3d4699', '#9a88dc'], { cr: lb ? 19 : 14, k: 1.95 })
      + cloudSea(Wd, Hd, Hd - 102 * s, 56 * s, 12, ['#fbeaf7', '#c9b6f0', '#a99fe6', '#9490de'], { kecil: true, skala: x => lb ? 1.12 - .42 * Math.exp(-(((x - .75) / .19) ** 2)) - .2 * Math.exp(-(((x - .48) / .14) ** 2)) : .88 })
      + cloudSea(Wd, Hd, Hd - 64 * s, 50 * s, 25, ['#b6b2f2', '#8086dc', '#626bc8', '#4f5ab8'], { skala: x => lb ? 1.1 - .28 * Math.exp(-(((x - .72) / .2) ** 2)) : 1 })
      + cloudSea(Wd, Hd, Hd - (lb ? 26 : 30), 44, 31, ['#6a75d0', '#434ea9', '#323c90', '#1c205e']);
  }
  // hiasan di atas sambungan, di bawah kartu isi
  const ACCENT = {
    beranda: (Wd, Hs) => sparkles(0, 0, Wd, Hs * .5, 10, 7, ['#fff', '#FFE9A8']),
    fuwa: (Wd, Hs) => H.lantern(Wd * .24, Hs - 34, .5) + H.lantern(Wd * .76, Hs - 30, .44, '#f4b45c') + sparkles(0, 0, Wd, Hs * .5, 8, 9, ['#FFE9A8', '#fff']),
    lumen: (Wd, Hs) => birds(Wd * .3, Hs - 34, 3, .9, '#7A4E8A', 4) + sparkles(0, 0, Wd, Hs * .5, 8, 13, ['#FFE9A8', '#fff']),
    agrialert: (Wd, Hs) => [0, 1, 2, 3, 4].map(i => D.injakan(Wd * .46 + i * 32, Hs - 18 - (i % 2) * 19, .62, 78, '#e58cc2', .62)).join('') + sparkles(0, 0, Wd, Hs * .5, 6, 17, ['#fff']),
    malas: (Wd, Hs) => D.kucing(Wd * (Wd > 960 ? .24 : .78), Hs - 30, .62) + H.plane(Wd * (Wd > 960 ? .41 : .24), Hs - 34, .8, -12),
    cdc: (Wd, Hs) => sparkles(0, 0, Wd, Hs * .6, 10, 19, ['#FFE9A8', '#fff']),
    arsip: (Wd, Hs) => sparkles(0, 0, Wd, Hs, 12, 23, ['#fff', '#9FE3FF']),
    inventaris: (Wd, Hs) => sparkles(0, 0, Wd, Hs, 12, 29, ['#fff', '#FFE9A8']),
    jejak: (Wd, Hs) => sempit(Wd) ? '' : birds(Wd * .2, Hs * .2, 3, .9, '#6A7FB0', 6)
  };

  // hiasan bergerak, elemen HTML kecil yang digerakkan CSS
  // [kotak gambar, isi], angka pertama tg() = tebal garis
  const tg = (w, vb, buat) => [vb, D.setebal(w, buat)];
  const SPR = {
    tome: (c, r = 0, fl) => tg(1.4, '-32 -50 66 100', () => H.tome(0, 0, 1, r, c, fl)),
    open: c => tg(1.6, '-54 -42 108 74', () => H.openBook(0, 0, 1, 0, c)),
    page: (r = 0, v = 0) => tg(2.4, '-40 -30 80 66', () => H.page(0, 0, 1, r, v)),
    quill: () => tg(2, '-26 -46 58 96', () => H.quill(0, 0, 1, 0)),
    lantern: c => tg(2.2, '-34 -40 68 80', () => H.lantern(0, 0, 1, c)),
    drop: () => tg(1.2, '-10 -18 20 34', () => H.drop(0, 0, 1, '#b9dcff')),
    puff: () => ['-4 -4 188 88', H.puff(0, 0, 180, 5)],
    leafy: c => tg(1.8, '-24 -12 45 24', () => H.leafy(0, 0, 1, 0, c)),
    dragonfly: () => tg(1.8, '-51 -42 72 84', () => H.dragonfly(0, 0, 1, 0)),
    bubble: () => ['-12 -12 24 24', H.bubble(0, 0, 10)],
    fish: c => tg(1.2, '-18 -18 47 32', () => H.fish(0, 0, 1, 0, c)),
    plane: () => tg(2.2, '-62 -20 98 42', () => H.plane(0, 0, 1, 0)),
    planet: (c, ring) => tg(1.5, ring ? '-30 -18 60 36' : '-16 -16 32 32', () => H.planet(0, 0, 14, c, ring)),
    star: () => tg(1.5, '-12 -12 24 24', () => H.star(0, 0, 10)),
    envelope: () => tg(1.5, '-25 -18 50 36', () => H.envelope(0, 0, 1, 0)),
    heart: c => tg(1.5, '-14 -12 28 24', () => H.heart(0, 0, 10, c))
  };
  // [sprite, argumen, kiri %, atas %, lebar, animasi, durasi, jeda, variabel]
  const FLOAT = {
    fuwa: [['puff', [], 68, 3, 190, 'drx', 20, -4, '--dx:-60px'], ['drop', [], 5, 22, 18, 'drip', 3.2, -1, '--dy:260px'], ['drop', [], 10, 36, 14, 'drip', 2.7, -2.1, '--dy:200px'],
      ['drop', [], 92, 20, 18, 'drip', 3.5, -.4, '--dy:280px'], ['drop', [], 96.5, 42, 13, 'drip', 2.6, -1.5, '--dy:220px'], ['plane', [], -6, 14, 54, 'fly', 22, -8, '--dx:112vw;--wy:-40px']],
    lumen: [['lantern', ['#f0924c'], 3, 72, 44, 'rise', 15, -3, '--dy:-460px'], ['lantern', ['#f4b45c'], 9.5, 84, 32, 'rise', 18, -10, '--dy:-420px'],
      ['lantern', ['#f4b45c'], 91, 76, 40, 'rise', 16, -6, '--dy:-460px'], ['lantern', ['#f0924c'], 96, 88, 28, 'rise', 20, -14, '--dy:-400px']],
    agrialert: [['leafy', ['#8ecb6c'], 5, 6, 30, 'fall', 9, -2, '--dy:420px;--sx:44px'], ['leafy', ['#cfe08a'], 12, 0, 24, 'fall', 11, -6.5, '--dy:380px;--sx:-36px'],
      ['leafy', ['#62b06c'], 89, 4, 28, 'fall', 10, -4, '--dy:400px;--sx:-40px'], ['leafy', ['#a9d67e'], 95, 18, 22, 'fall', 12.5, -9, '--dy:360px;--sx:30px'], ['dragonfly', [], 95, 32, 58, 'hover', 3.4, -1, '']],
    malas: [['bubble', [], 7, 82, 26, 'rise', 9, -2, '--dy:-380px'], ['bubble', [], 12, 92, 16, 'rise', 7.5, -5, '--dy:-340px'], ['bubble', [], 90, 86, 22, 'rise', 10, -1, '--dy:-400px'],
      ['bubble', [], 95, 94, 14, 'rise', 8, -6, '--dy:-360px'], ['fish', ['#8fd3ff'], 84, 28, 66, 'bob', 4.2, -1, '--r0:-6deg;--r1:4deg']],
    cdc: [['plane', [], -6, 12, 66, 'fly', 17, -3, '--dx:114vw;--wy:-46px'], ['plane', [], -6, 62, 48, 'fly', 21, -12, '--dx:114vw;--wy:34px']],
    arsip: [['tome', ['#a98bf0', -12, 1], .8, 29, 72, 'bob', 6.5, -1, '--r0:-5deg;--r1:3deg'], ['tome', ['#5fa8e8', 10], 90.5, 15, 60, 'bob', 7.2, -3, '--r0:4deg;--r1:-3deg'],
      ['tome', ['#e8925c', -6], 95.5, 29, 46, 'bob', 5.6, -2, ''], ['open', ['#8a6be0'], 0, 60, 104, 'flap', 4.6, -1.4, ''], ['open', ['#4fa3bd'], 92, 46, 86, 'flap', 5.3, -3.1, ''],
      ['quill', [], 94.5, 72, 40, 'bob', 6, -2, '--r0:16deg;--r1:26deg'],
      ['page', [-6, 2], 52, 19, 58, 'paper', 12, -3, '--dx:240px;--dy:-90px;--rr:50deg'], ['page', [12, 4], 66, 5, 50, 'paper', 16, -9, '--dx:190px;--dy:-40px;--rr:-45deg'],
      ['page', [-8, 5], 79, 17, 54, 'paper', 14, -5, '--dx:170px;--dy:-80px;--rr:60deg'], ['page', [8, 6], 90, 62, 52, 'paper', 13, -2, '--dx:-70px;--dy:-260px;--rr:-80deg'],
      ['page', [-12, 3], 95.5, 82, 46, 'paper', 15, -8, '--dx:-50px;--dy:-300px;--rr:90deg'], ['page', [4, 1], 2.5, 84, 50, 'paper', 14, -4, '--dx:90px;--dy:-280px;--rr:70deg']],
    inventaris: [['planet', ['#9fd8f6'], 96.4, 60, 36, 'bob', 6, -4, ''], ['star', [], 91, 10, 26, 'spin', 9, -1, '']],
    kontak: [['envelope', [], 3, 70, 54, 'bob', 6, -1, '--r0:-10deg;--r1:-2deg'], ['envelope', [], 'calc(100% - 64px)', 24, 44, 'bob', 7, -3, '--r0:8deg;--r1:14deg'],
      ...[[20, 9, 0, '#ef8fb4'], [15, 11, -3.7, '#f7b6d2'], [24, 10, -7.1, '#ef8fb4']].map(([w, t, d, c], i) => ['heart', [c], `calc(var(--kawah-x) + ${[-6, 4, 0][i]}px)`, `calc(var(--kawah-y) - ${w}px)`, w, 'sinyal', t, d, `--dx:${[62, 26, 96][i]}px;--dy:${[-96, -112, -80][i]}px;--p:${[.5, .18, .9][i]}`])]
  };
  function floaters(id) {
    // disembunyikan di layar sempit
    return S.tone((FLOAT[id] || []).map(([k, args, l, t, w, a, dur, d, v]) => { const [vb, inner] = SPR[k](...args), dsk = (k === 'envelope' || l < 12 && w >= 50) && /bob|flap|hover/.test(a) || k === 'puff' || k === 'page' && t < 20; return `<i class="flt${dsk ? ' dsk' : ''}" style="left:${typeof l === 'string' ? l : l + '%'};top:${typeof t === 'string' ? t : t + '%'};--w:${w}px;--a:fl-${a};--t:${dur}s;--d:${d}s;${v}"><svg viewBox="${vb}">${inner}</svg></i>`; }).join(''), HUE[id] || 240);
  }
  // versi diam buat ekspor Figma
  function floatSvg(id, Wd, Hd) {
    return (FLOAT[id] || []).map(([k, args, l, t, w, , , , v]) => { const [vb, inner] = SPR[k](...args), [vx, vy, vw] = vb.split(' ').map(Number), sc = w / vw, [kx, ky] = puncak(Wd, Hd), n = s => +((v || '').match(new RegExp(s + ':(-?[\\d.]+)')) || [0, 0])[1]; return `<g transform="translate(${f(k === 'heart' && typeof l === 'string' ? kx + n('--dx') * n('--p') : typeof l === 'string' ? Wd - 64 : Wd * l / 100)} ${f(typeof t === 'string' ? ky - w + n('--dy') * n('--p') : Hd * t / 100)}) scale(${f(sc * 100) / 100}) translate(${-vx} ${-vy})">${inner}</g>`; }).join('');
  }

  function render(sec, next) {
    const id = sec.dataset.scene, host = sec.querySelector('.scene');
    if (!host || !BUILD[id]) return;
    const Wd = Math.round(sec.clientWidth), Hd = Math.round(sec.clientHeight), w = sec._w || {};
    if (host._key === Wd + 'x' + Hd) return;
    host._key = Wd + 'x' + Hd;
    if (id === 'kontak' && !S.state.exp) { const [kx, ky] = puncak(Wd, Hd); sec.style.setProperty('--kawah-x', f(kx) + 'px'); sec.style.setProperty('--kawah-y', f(ky) + 'px'); }
    let seamSvg = ''; kosong = []; papan = [];   // dibuat dulu karena titik nolnya sendiri
    const nid = next && next.dataset.scene;
    const ground = SEAM[id] && nid ? Hd - Math.round(Math.max(130, Math.min(230, Wd * .13))) * .55 : Hd;
    const fl = S.state.exp && FLOAT[id] ? `<g data-layer="hiasan-bergerak">${floatSvg(id, Wd, Hd)}</g>` : '';
    const build = D.scope((...a) => BUILD[id](...a)), sm = D.scope(seam);
    if (nid && SEAM[id]) { const Hs = Math.round(Math.max(130, Math.min(230, Wd * .13))); seamSvg = `<g data-layer="sambungan" transform="translate(0 ${Hd - Hs})">${sm(SEAM[id], Wd, Hs, SEAMCOL[id], COL[nid][0], Wd + Hd + id.length * 7, ACCENT[id] ? ACCENT[id](Wd, Hs) : '')}</g>`; }
    kosong = kotakTeks(sec); papan = kotakPapan(sec);
    if (!S.state.exp) sec.querySelectorAll('.twk').forEach(e => { const s = e.offsetWidth / 2; e.style.visibility = diTeks(e.offsetLeft + s, e.offsetTop + s, s) || diPapan(e.offsetLeft + s, e.offsetTop + s, s + 20) ? 'hidden' : ''; });
    const atas = sec.previousElementSibling ? veil(COL[id][0], Wd, 0, 72) : '';
    // +2px biar tidak ada garis tipis di batas
    host.innerHTML = S.tone(`<svg viewBox="0 0 ${Wd} ${Hd + 2}" width="${Wd}" height="${Hd + 2}" aria-hidden="true"><g data-layer="pemandangan">${build(Wd, Hd, S.rng(Wd), w, ground)}${atas}</g>${seamSvg}${fl}</svg>`, HUE[id] || 240);
  }
  return { COL, gradOf, render, floaters, pijakan };
})();
