// Alat gambar pin: warna rata, garis emas setebal W, pusatnya di 0,0
// PIN_KECIL=1: versi ikon, garisnya lebih tebal
const KECIL = process.env.PIN_KECIL === '1';
const LOGAM = '#c9a76c', W = KECIL ? 4.2 : 2.2, TEPI = KECIL ? 6 : 3.4;
const f = n => { const r = Math.round(n * 10) / 10; return Object.is(r, -0) ? 0 : r; };
const rad = d => d * Math.PI / 180;
let nomor = 0, awalan = 'p';
const mulai = id => { nomor = 0; awalan = id.replace(/[^a-z]/g, ''); };
const uid = () => awalan + (++nomor);

// [x, y, 1] = sudut tajam
const arah = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
function K(pts, tutup = true, k = .36) {
  const n = pts.length, P = i => pts[((i % n) + n) % n], nol = [0, 0];
  const t = i => { const p = P(i); return p[2] || (!tutup && (i === 0 || i === n - 1)) ? nol : arah(P(i - 1), P(i + 1)); };
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (tutup ? n : n - 1); i++) {
    const a = P(i), b = P(i + 1), u = t(i), v = t(i + 1), L = Math.hypot(b[0] - a[0], b[1] - a[1]) * k;
    d += u === nol && v === nol ? `L${f(b[0])} ${f(b[1])}` : `C${f(a[0] + u[0] * L)} ${f(a[1] + u[1] * L)} ${f(b[0] - v[0] * L)} ${f(b[1] - v[1] * L)} ${f(b[0])} ${f(b[1])}`;
  }
  return d + (tutup ? 'Z' : '');
}
// setengah kanan dicerminkan
const sim = h => K([...h, ...h.slice(1, -1).reverse().map(([x, y, s]) => [-x, y, s])]);
const simBuka = h => K(h, false) + K(h.map(([x, y, s]) => [-x, y, s]), false);
function garisTengah(pts, n = 40) {
  const o = [], m = pts.length - 1, P = i => pts[Math.max(0, Math.min(m, i))];
  for (let k = 0; k <= n; k++) {
    const u = k / n * m, i = Math.min(m - 1, Math.floor(u)), t = u - i, a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2), q = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t);
    o.push([q(0), q(1)]);
  }
  return o;
}
function pitaDari(pts, lebar, n = 14) {
  const C = garisTengah(pts, n), A = [], B = [], m = lebar.length - 1;
  C.forEach((p, i) => {
    const d = arah(C[Math.max(0, i - 1)], C[Math.min(n, i + 1)]), u = i / n * m, j = Math.min(m - 1, Math.floor(u)), t = u - j, w = (lebar[j] * (1 - t) + lebar[j + 1] * t) / 2;
    A.push([p[0] - d[1] * w, p[1] + d[0] * w]); B.push([p[0] + d[1] * w, p[1] - d[0] * w]);
  });
  const uj = i => (lebar[i] > 3 ? 1 : 0);
  A[0][2] = B[0][2] = uj(0); A[n][2] = B[n][2] = uj(m);
  return K([...A, ...B.reverse()]);
}

const s = (d, isi = 'none', a = '') => `<path d="${d}" fill="${isi}"${a}/>`;
const tepi = (d, isi) => `<path d="${d}" fill="${isi}" stroke-width="${TEPI}"/>`;
const polos = (d, isi, a = '') => `<path d="${d}" fill="${isi}" stroke="none"${a}/>`;
const garis = (d, w = W, c = LOGAM, a = '') => KECIL && w < W * .97 && c === LOGAM ? '' : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${a}/>`;
const C = (x, y, r, isi, a = '') => KECIL && r < 5.5 && !a && isi !== 'none' ? C(x, y, r + 1, isi, ' stroke="none"') : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${isi}"${a}/>`;
const E = (x, y, rx, ry, isi, p = 0, a = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${isi}"${p ? ` transform="rotate(${p} ${f(x)} ${f(y)})"` : ''}${a}/>`;
const kotak = (x, y, w, h, r, isi, a = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r ? ` rx="${r}"` : ''} fill="${isi}"${a}/>`;
const g = (isi, t) => `<g transform="${t}">${isi}</g>`;
const di = (x, y, r, k, isi) => g(isi, `translate(${x} ${y})${r ? ` rotate(${r})` : ''}${k !== 1 ? ` scale(${Array.isArray(k) ? k.join(' ') : k})` : ''}`);
const potong = (d, isi) => { const i = uid(); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${isi}</g>`; };
const bulat = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
const poli = (x, y, r, n, a0 = -90) => 'M' + Array.from({ length: n }, (_, i) => `${f(x + r * Math.cos(rad(a0 + i * 360 / n)))} ${f(y + r * Math.sin(rad(a0 + i * 360 / n)))}`).join('L') + 'Z';
// garis tebal bertepi logam
const tali = (d, w, c, ujung = 'butt') => garis(d, w + 2 * (KECIL ? 2.8 : W), LOGAM, ` stroke-linecap="${ujung}"`) + garis(d, w, c, ` stroke-linecap="${ujung}"`);
const selendang = (pts, w, isi, n = 16) => s(pitaDari(pts, [w, w], n), isi);
const jendela = (d, isi, dalam, krem = '#f3ead6', lebar = 6) => s(d, dalam) + potong(d, isi) + garis(d, lebar + 2 * W) + garis(d, lebar, krem);

const bintang = (x, y, r, c = LOGAM, k = .2) => KECIL && r < 6.5 ? '' : polos(`M${f(x)} ${f(y - r)}Q${f(x + r * k * .5)} ${f(y - r * k * .5)} ${f(x + r * .72)} ${f(y)}Q${f(x + r * k * .5)} ${f(y + r * k * .5)} ${f(x)} ${f(y + r)}Q${f(x - r * k * .5)} ${f(y + r * k * .5)} ${f(x - r * .72)} ${f(y)}Q${f(x - r * k * .5)} ${f(y - r * k * .5)} ${f(x)} ${f(y - r)}Z`, c);
const titik = (T, c = LOGAM) => KECIL && !T.some(p => p[2] >= 2.4) ? '' : polos(T.map(([x, y, r = 1.4]) => bulat(x, y, r)).join(''), c);
const paku = (x, y, r, n, rr, c = LOGAM, a0 = 0, a1 = 360) => KECIL ? '' : titik(Array.from({ length: n }, (_, i) => { const a = rad(a0 + (a1 - a0) * i / (a1 - a0 >= 360 ? n : n - 1)); return [x + r * Math.cos(a), y + r * Math.sin(a), rr]; }), c);
function sinar(x, y, r, n, c, a0 = 0, a1 = 360) {
  let d = '', l = ''; const da = (a1 - a0) / (2 * n), p = a => `${f(x + r * Math.cos(rad(a)))} ${f(y + r * Math.sin(rad(a)))}`;
  for (let i = 0; i < n; i++) { const a = a0 + i * 2 * da; d += `M${f(x)} ${f(y)}L${p(a)}L${p(a + da)}Z`; l += `M${f(x)} ${f(y)}L${p(a)}M${f(x)} ${f(y)}L${p(a + da)}`; }
  return polos(d, c) + (KECIL ? '' : garis(l, W * .55));
}
const daun = (x, y, p, l, r, isi, urat = true) => di(x, y, r, 1, s(`M0 0C${f(p * .22)} ${f(-l)} ${f(p * .7)} ${f(-l * .8)} ${f(p)} 0C${f(p * .7)} ${f(l * .8)} ${f(p * .22)} ${f(l)} 0 0Z`, isi) + (urat ? garis(`M0 0H${f(p * .82)}`, W * .7) : ''));
const bunga = (x, y, r, n, isi, inti, a0 = 0) => di(x, y, a0, 1, Array.from({ length: n }, (_, i) => g(s(`M0 0C${f(-r * .5)} ${f(-r * .4)} ${f(-r * .42)} ${f(-r)} 0 ${f(-r)}C${f(r * .42)} ${f(-r)} ${f(r * .5)} ${f(-r * .4)} 0 0Z`, isi), `rotate(${f(i * 360 / n)})`)).join('') + C(0, 0, r * .24, inti));
function ikal(x, y, r, putar, c, a0 = 0) {
  let d = ''; for (let i = 0; i <= 26; i++) { const t = i / 26, a = rad(a0) + putar * t * 9.6, q = r * (1 - t * .86); d += `${i ? 'L' : 'M'}${f(x + q * Math.cos(a))} ${f(y + q * Math.sin(a))}`; }
  return C(x, y, r, c) + garis(d, W * .9);
}
const awan = (x, y, k, isi, a = '') => di(x, y, 0, k, s('M-40 12C-52 12 -54 -4 -42 -6C-44 -22 -24 -28 -16 -18C-10 -36 18 -34 20 -16C32 -24 48 -10 40 0C50 2 48 12 40 12Z', isi, a) + garis('M-26 -2C-22 -10 -12 -8 -12 0M10 -8C16 -14 26 -8 22 0', W * .7));
// c = [terang, sedang, gelap, putih]
const permata = (x, y, w, h, c, r = 0) => w < 7 ? di(x, y, r, 1, s(`M0 ${-h}L${w} 0L0 ${h}L${-w} 0Z`, c[0]) + s(`M0 ${-h}L${w} 0L0 ${h}Z`, c[1])) : di(x, y, r, 1, s(`M0 ${-h}L${w} ${-h * .4}L${w * .82} ${h * .62}L0 ${h}L${-w * .82} ${h * .62}L${-w} ${-h * .4}Z`, c[1]) + s(`M0 ${-h}L${w * .3} ${-h * .3}L0 ${h}L${-w * .34} ${-h * .3}Z`, c[0]) + s(`M${w * .3} ${-h * .3}L${w} ${-h * .4}L${w * .82} ${h * .62}L0 ${h}Z`, c[2]) + s(`M0 ${-h}L${-w * .34} ${-h * .3}L${-w} ${-h * .4}Z`, c[3] || c[0]));

const mawar = (x, y, r, c1, c2, n = 4, k = .3, a0 = 0) => di(x, y, a0, 1, Array.from({ length: n }, (_, i) => { const a = 180 / n, q = [f(r * k * Math.sin(rad(a))), f(-r * k * Math.cos(rad(a)))]; return g(s(`M0 0L0 ${-r}L${q[0]} ${q[1]}Z`, c1) + s(`M0 0L0 ${-r}L${-q[0]} ${q[1]}Z`, c2), `rotate(${f(i * 360 / n)})`); }).join(''));
const roda = (r1, r2, n, x = 0, y = 0) => { const p = (r, a) => `${f(x + r * Math.cos(rad(a)))} ${f(y + r * Math.sin(rad(a)))}`, d = 360 / n; return 'M' + Array.from({ length: n }, (_, i) => { const a = i * d - 90 - d / 2; return `${p(r1, a)}L${p(r1, a + d * .22)}L${p(r2, a + d * .32)}L${p(r2, a + d * .68)}L${p(r1, a + d * .78)}`; }).join('L') + 'Z'; };
const gumpal = (T, k = .56) => 'M' + `${f(T[0][0])} ${f(T[0][1])}` + T.map((_, i) => { const a = T[i], b = T[(i + 1) % T.length], r = f(Math.hypot(b[0] - a[0], b[1] - a[1]) * k); return `A${r} ${r} 0 0 1 ${f(b[0])} ${f(b[1])}`; }).join('') + 'Z';
const mapel = (x, y, r, k, isi) => di(x, y, r, k, s('M0 -30L5 -17L17 -23L14 -9L30 -10L21 2L27 11L11 11L2 18V31H-2V18L-11 11L-27 11L-21 2L-30 -10L-14 -9L-17 -23L-5 -17Z', isi) + garis('M0 18V-20M0 14L-20 -4M0 14L20 -4M0 6L-11 -15M0 6L11 -15', W * .7));
const kelinci = (x, y, k, isi, balik = 1) => di(x, y, 0, [k * balik, k], s(K([[-20, 0], [-25, -16], [-14, -32], [0, -36], [1, -46], [-6, -62], [-7, -80], [0, -84, 1], [7, -66], [9, -52], [18, -46], [24, -36], [18, -28], [14, -20], [16, -4], [20, 0, 1]]), isi) + garis('M-6 -4C4 -4 6 -14 -2 -20M2 -50L-1 -72', W * .7 / k) + C(-25, -7, 6, isi) + C(14, -39, 1.7, LOGAM, ' stroke="none"'));
const bungkus = isi => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="480" height="480"><g transform="translate(120 120)" fill="none" stroke="${LOGAM}" stroke-width="${W}" stroke-linejoin="round" stroke-linecap="round">${isi}</g></svg>`;

module.exports = { KECIL, LOGAM, W, f, rad, mulai, K, sim, simBuka, garisTengah, pitaDari, s, polos, garis, C, E, kotak, g, di, potong, bulat, poli, tali, jendela, bintang, titik, paku, sinar, daun, bunga, ikal, awan, permata, bungkus, tepi, selendang, mawar, roda, gumpal, mapel, kelinci };
