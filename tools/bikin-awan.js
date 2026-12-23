// Bikin awan di img/aset. Jalankan: node tools/bikin-awan.js
// ukurannya harus sama dengan ASET di js/deco.js
const fs = require('fs'), path = require('path'), OUT = path.resolve(__dirname, '../img/aset');
const f = n => Math.round(n * 10) / 10;
function ikal(x, y, r, putar, a0, arah = 1) {
  const N = Math.round(16 * putar), p = [];
  for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + arah * t * putar * 2 * Math.PI, q = r * (1 - .78 * t); p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(N, i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d;
}
const AWANNYA = 'M20 123A24.5 24.5 0 0 1 20 74.5A27.5 27.5 0 0 1 57 44A40 40 0 0 1 132 36A28.5 28.5 0 0 1 169 67A21.5 21.5 0 0 1 190 99C197 108 208 113.5 222 114.5C207 126.5 184 132.5 160 130C137 135 113 134.5 92 129.5C70 134.5 38 134 20 123Z';
const TEDUH = 'M-2 98C8 108 22 110 34 104C46 117 64 116 75 105C90 122 122 121 136 103C148 114 168 112 179 100C192 110 208 113 226 112V138H-2Z';
// k = skala
const BESAR = { w: 224, h: 136, k: 1, garis: 3.4, ikal: [[46, 82, 13, 1.25, .2, -1], [143, 74, 14.5, 1.25, 2.9, 1]] };
const KECIL = { w: 152, h: 92, k: .677, garis: 5, ikal: [[140, 77, 16, 1.2, 2.9, 1]] };
// [bentuk, isi, teduh, garis, ikal]
const AWAN = {
  'awan-putih': [BESAR, '#ffffff', '#dbe6fa', '#93aae4', '#a9bcec'],
  'awan-emas': [BESAR, '#fff0cc', '#f3d092', '#c08a3a', '#d3a354'],
  'puff-ungu': [KECIL, '#c9bdf4', '#a594e2', '#6d5cc0', '#8c7ad6'],
  'puff-teal': [KECIL, '#b9e8df', '#83cbbf', '#2f857f', '#58ab9f']
};
for (const [nama, [B, isi, teduh, tepi, ulir]] of Object.entries(AWAN)) {
  fs.writeFileSync(`${OUT}/${nama}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${B.w}" height="${B.h}" viewBox="0 0 ${B.w} ${B.h}" fill="none" stroke-linejoin="round" stroke-linecap="round"><clipPath id="a"><path d="${AWANNYA}"/></clipPath><g transform="translate(${f(4.6 * B.k)} ${f(2.5 * B.k)}) scale(${+(B.k * .972).toFixed(3)})"><path d="${AWANNYA}" fill="${isi}"/><g clip-path="url(#a)"><path d="${TEDUH}" fill="${teduh}"/></g><path d="${B.ikal.map(a => ikal(...a)).join('')}" stroke="${ulir}" stroke-width="${B.garis}"/><path d="${AWANNYA}" stroke="${tepi}" stroke-width="${B.garis}"/></g></svg>\n`);
}
console.log(Object.keys(AWAN).join(', '));
