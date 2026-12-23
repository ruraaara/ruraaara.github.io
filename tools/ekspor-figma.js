// Ekspor SVG buat Figma. Jalankan: node tools/ekspor-figma.js
// screenshot diambil dari figma-assets/_screenshot/ karena Figma tidak baca WebP
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), OUT = ROOT + '/figma-assets', SHOTDIR = process.argv[2] || OUT + '/_screenshot';
global.window = {};
for (const f of ['data', 'judul', 'shape', 'deco', 'art', 'banner', 'chara', 'scene']) require(ROOT + '/js/' + f + '.js');
const D = window.PORTO, S = window.SHP, A = window.ART, B = window.BANNER, C = window.CHARA, SC = window.SCENE, DK = window.DECO;
S.state.exp = true;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function balancedEnd(str, start) {
  const re = /<g\b|<\/g>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(str))) { if (m[0] === '</g>') { if (--depth === 0) return m.index + 4; } else depth++; }
  throw new Error('grup tidak seimbang');
}
// <use> diganti salinan bentuknya
function expandUse(svg) {
  return svg.replace(/<use href="#([^"]+)"([^>]*)\/>/g, (m, id, attrs) => {
    const open = `<g id="${id}">`, k = svg.indexOf(open);
    if (k >= 0) return `<g data-layer="lapis"${attrs}>${svg.slice(k + open.length, balancedEnd(svg, k) - 4)}</g>`;
    const satu = svg.match(new RegExp(`<(?:path|circle|ellipse|rect) id="${id}"([^>]*)/>`));
    return satu ? satu[0].replace(` id="${id}"`, attrs) : m;
  });
}
// gambar dari img/ jadi vektor biasa, id dikasih awalan biar tidak bentrok
function tempel(rel, x, y, w, nama, extra = '') {
  const s = fs.readFileSync(path.join(ROOT, rel), 'utf8'), awal = rel.replace(/^img\//, '').replace(/\.svg$/, '').replace(/[^a-z0-9]+/gi, '-') + '_';
  const [vx, vy, vw] = s.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number), k = w / vw, n = v => +v.toFixed(3), dasar = (s.match(/<svg[^>]*?(\sfill="[^"]*")/) || ['', ''])[1];
  const isi = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<filter[\s\S]*?<\/filter>/g, '').replace(/\sfilter="[^"]*"/g, '')
    .replace(/\bid="([^"]+)"/g, `id="${awal}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${awal}$1)`).replace(/href="#([^"]+)"/g, `href="#${awal}$1"`);
  return `<g data-layer="${nama}" transform="translate(${n(x - vx * k)} ${n(y - vy * k)}) scale(${n(k)})"${dasar}${extra}>${isi}</g>`;
}
const tempelGambar = svg => svg.replace(/<image href="(img\/[^"]+\.svg)"([^>]*)\/>/g, (m, rel, a) => {
  const v = k => +((a.match(new RegExp(`\\b${k}="([^"]+)"`)) || [0, 0])[1]), op = a.match(/ opacity="[^"]+"/);
  return tempel(rel, v('x'), v('y'), v('width'), path.basename(rel, '.svg'), op ? op[0] : '');
});
// data-layer jadi id, di Figma jadi nama layer
const nameLayers = svg => svg.replace(/data-layer="([^"]+)"/g, 'id="$1"');
function finalize(svg, w, h) {
  svg = svg.trim().replace(/^<svg\b([^>]*)>/, (m, a) => `<svg xmlns="http://www.w3.org/2000/svg"${a.replace(/\s(width|height|role|aria-label|aria-hidden|class)="[^"]*"/g, '')} width="${w}" height="${h}">`);
  svg = svg.replace(/font-family="Potta One,sans-serif"/g, 'font-family="Potta One"');
  const jelas = t => t.replace(/="white"/g, '="#ffffff"').replace(/="black"/g, '="#000000"').replace(/<stop (?![^>]*\boffset=)/g, '<stop offset="0" ');
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + jelas(nameLayers(expandUse(tempelGambar(svg)))) + '\n';
}
const files = [];
function save(rel, content) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  files.push(rel);
}

// karakter
save('1-karakter/dara-duduk.svg', finalize(C.dara({ pose: 'sit' }), 420, 564));
save('1-karakter/dara-melambai.svg', finalize(C.dara({ pose: 'wave' }), 420, 564));
save('1-karakter/dara-berjalan.svg', finalize(C.dara({ pose: 'walk' }), 420, 564));
save('1-karakter/robot-kelinci.svg', finalize(C.bot(), 252, 290));
save('1-karakter/bulan-sabit.svg', finalize(C.moon(), 500, 300));

// banner judul
const SECW = {
  arsip: { a: '#c9d4fb', b: '#ffd98a', c: '#1f2a72', d: '#4e66d4' },
  inv: { a: '#b2e6e0', b: '#ffd98a', c: '#1b2a52', d: '#3f9ea0' },
  jejak: { a: '#f6c7c0', b: '#ffd98a', c: '#5a2c63', d: '#d0729f' },
  kontak: { a: '#bcdaf4', b: '#f6b4d2', c: '#26357c', d: '#5a7ee0' },
  beranda: { a: '#f4c8e2', b: '#ffd98a', c: '#2e2a74', d: '#7b68d6' }
};
const PIALA = '<path d="M7 4h10v4.5a5 5 0 0 1-10 0ZM7 5.5H4.5v1.2A3.3 3.3 0 0 0 7.6 10M17 5.5h2.5v1.2a3.3 3.3 0 0 1-3.1 3.3M12 13.5v3.5M8.5 20h7l-.8-3h-5.4Z"/>';
const PIL = { gold: ['#f8df9c', '#b98d3c', '#5a3d12'], purple: ['#d9cbf7', '#8f78cc', '#3e2f6e'] };
function bannerSvg(id, w, title, ctx, pr) {
  const svg = B.make(id, w), J = (window.JUDUL || {})[id], size = title.length > 13 ? 29 : 38;
  let extra = J && J.teks === title ? tempel(`img/judul/${id}.svg`, J.kiri * 7.2, J.atas * 2.2, J.lebar * 7.2, 'judul')
    : `<g data-layer="judul"><text x="221" y="${(112 + size * .36).toFixed(1)}" font-family="Potta One" font-size="${size}" fill="#ffffff">${esc(title)}</text></g>`;
  if (ctx) {
    const lp = pr ? Math.round(pr[0].length * 7 + 30) : 0, W = Math.round(ctx.length * 7.4 + 27 + 46 + (lp ? lp + 4 : 0)), [isi, garis, teks] = PIL[pr ? pr[1] : 'gold'] || PIL.gold;
    extra += `<g data-layer="subjudul"><defs><linearGradient id="ctxg-${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${w.c}" stop-opacity=".92"/><stop offset=".68" stop-color="${w.c}" stop-opacity=".74"/><stop offset="1" stop-color="${w.c}" stop-opacity="0"/></linearGradient></defs>`
      + `<path d="M200 175h${W}v23h-${W}l9 -11.5z" fill="url(#ctxg-${id})"/>`
      + (lp ? `<g data-layer="lencana-prestasi"><rect x="220" y="177.5" width="${lp}" height="18" rx="9" fill="${isi}" stroke="${garis}" stroke-width="1.2"/><g transform="translate(224.5 179.5) scale(.58)" fill="none" stroke="${teks}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${PIALA}</g><text x="241" y="190.8" font-family="Potta One" font-size="11.5" fill="${teks}">${esc(pr[0])}</text></g>`
        : `<rect x="213" y="183" width="7" height="7" transform="rotate(45 216.5 186.5)" fill="#ffd66b"/>`)
      + `<text x="${lp ? 226 + lp : 227}" y="191.2" font-family="RocknRoll One" font-size="13.5" fill="#fffaf0">${esc(ctx)}</text></g>`;
  }
  // kanvas dilebihkan karena hiasannya keluar kotak
  return finalize(svg.replace('viewBox="0 0 720 220"', 'viewBox="-50 -40 820 300"').replace(/<\/svg>\s*$/, extra + '</svg>'), 820, 300);
}
D.proyek.forEach((p, i) => save(`2-banner/${i + 1}-${p.id}.svg`, bannerSvg(p.id, p.warna, p.judul, p.konteks, p.prestasi)));
[['arsip', D.arsip.judul], ['inv', D.inventaris.judul], ['jejak', D.jejak.judul], ['kontak', D.kontak.judul]]
  .forEach(([id, t], i) => save(`2-banner/${i + 6}-${id === 'inv' ? 'inventaris' : id}.svg`, bannerSvg(id, SECW[id], t, '')));
if (window.JUDUL.dara) save('2-banner/0-nama-dara.svg', finalize(`<svg viewBox="0 0 ${window.JUDUL.dara.w} ${window.JUDUL.dara.h}">${tempel('img/judul/dara.svg', 0, 0, window.JUDUL.dara.w, 'nama')}</svg>`, window.JUDUL.dara.w, window.JUDUL.dara.h));

// pin
fs.readdirSync(ROOT + '/img/pin').filter(n => n.endsWith('.svg')).forEach(n => save('3-pin/' + n, finalize(`<svg viewBox="0 0 240 240">${tempel('img/pin/' + n, 0, 0, 240, 'pin-' + n.slice(0, -4))}</svg>`, 480, 480)));

// bingkai jendela
const strip = s => s.trim().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
D.proyek.forEach((p, i) => {
  const f = A.frame(p), jpg = SHOTDIR && fs.existsSync(`${SHOTDIR}/${p.id}.jpg`) ? fs.readFileSync(`${SHOTDIR}/${p.id}.jpg`).toString('base64') : '';
  const img = jpg ? `<g data-layer="screenshot"><image href="data:image/jpeg;base64,${jpg}" x="60" y="126" width="520" height="325" preserveAspectRatio="xMidYMin slice"/></g>` : `<rect data-layer="screenshot" x="60" y="126" width="520" height="325" fill="#ffffff"/>`;
  save(`4-bingkai-jendela/${i + 1}-${p.id}.svg`, finalize(`<svg viewBox="-70 -30 780 600"><g data-layer="bingkai">${strip(f.bg)}</g>${img}<g data-layer="hiasan-bingkai">${strip(f.deco)}</g></svg>`, 780, 600));
});

// hiasan lepas
const MC = [['#9fe3ff', '#5f8bff'], ['#ffc4e6', '#a98bff'], ['#ffe9a0', '#ff9f5c'], ['#b8fff0', '#5fc8e8']];
save('5-hiasan/meteor.svg', finalize(`<svg viewBox="0 0 900 420"><rect data-layer="latar" width="900" height="420" fill="#141045"/>${MC.map(([a, b], i) => { const r = 18 + i * 6; return `<g data-layer="meteor-${i + 1}" transform="translate(${380 + (i % 2) * 420} ${140 + Math.floor(i / 2) * 200}) rotate(${r})">${S.meteor(300, 4.4, a, b, i * 13 + 3, r)}</g>`; }).join('')}</svg>`, 900, 420));
// [nama, gambar(x, y)]
const H = B.H, awan = (n, w) => (x, y) => tempel(`img/aset/${n}.svg`, x - w / 2, y - w * .3, w, n), KOTAK = [150, 160], KOLOM = 8;
const HIASAN = [
  ['awan-putih', awan('awan-putih', 124)], ['awan-emas', awan('awan-emas', 124)], ['awan-ungu', awan('puff-ungu', 108)], ['awan-teal', awan('puff-teal', 108)],
  ['lentera-gantung', (x, y) => H.lantern(x, y + 4, 1.2, '#f0924c', 10)], ['lampion', (x, y) => H.lantern(x, y, 1.9)], ['balon-udara', (x, y) => DK.balon(x, y + 3, .84, { c: '#ff9fc4', c2: '#fff3dc' })], ['kucing-tidur', (x, y) => DK.kucing(x, y + 4, .74)],
  ['pesawat-kertas', (x, y) => H.plane(x + 14, y, 1.4, -12)], ['amplop', (x, y) => H.envelope(x, y, 2, 8)], ['buku', (x, y) => H.tome(x, y, 1.35, -10, '#a98bf0', 1)], ['buku-terbuka', (x, y) => H.openBook(x, y + 6, 1.2, -4, '#8a6be0')],
  ['kertas', (x, y) => H.page(x, y, 1.9, -8)], ['kertas-terlipat', (x, y) => H.page(x, y, 1.9, 6, 1)], ['pena-bulu', (x, y) => H.quill(x, y, 1.25, 12)], ['hati', (x, y) => H.heart(x, y, 34)],
  ['benang-wol', (x, y) => H.yarn(x, y, 42)], ['jejak-kucing', (x, y) => H.paw(x, y, 2.4, -10)], ['ikan', (x, y) => H.fish(x - 8, y, 2.5, -8)], ['gelembung', (x, y) => H.bubble(x, y, 32)],
  ['tetes-hujan', (x, y) => H.drop(x, y, 2.6)], ['bunga', (x, y) => H.flower(x, y, 40)], ['daun', (x, y) => H.leafy(x, y, 2.6, -14)], ['tunas', (x, y) => H.sprout(x, y, 2.8)],
  ['padi', (x, y) => DK.padi(x - 14, y + 62, 128, 1, 8, { batang: 2, helai: 4, searah: true })], ['capung', (x, y) => H.dragonfly(x + 14, y, 1.35, -12)], ['planet-bercincin', (x, y) => H.planet(x, y, 28, '#f3a9d6', '#f0b85a')], ['planet', (x, y) => H.planet(x, y, 38, '#9fd8f6')],
  ['bulan', (x, y) => H.moon(x, y, 38)], ['bintang', (x, y) => H.star(x, y, 38)], ['bendera', (x, y) => H.flag(x - 22, y + 44, 1.9)], ['bintang-kelip', (x, y) => DK.sparkle(x, y, 34, '#fffaf0', '#c9a76c')]
];
const LB = KOLOM * KOTAK[0] + 40, TB = Math.ceil(HIASAN.length / KOLOM) * KOTAK[1] + 40, SATIN = [[['#a98ad8', '#d6b9f0', '#fbeafd'], ['#6b59b6', '#8a75cc', '#a896de']], [['#7f9ae6', '#abc4f7', '#e8f1ff'], ['#4f64c4', '#6a80da', '#8ba0e8']]];
save('5-hiasan/kumpulan-hiasan.svg', finalize(`<svg viewBox="0 0 ${LB} ${TB + 220}"><rect data-layer="latar" width="${LB}" height="${TB + 220}" fill="#2e2a74"/>`
  + HIASAN.map(([n, gambar], i) => `<g data-layer="${n}">${gambar(20 + (i % KOLOM + .5) * KOTAK[0], 20 + (Math.floor(i / KOLOM) + .5) * KOTAK[1])}</g>`).join('')
  + SATIN.map((satin, i) => `<g data-layer="pita-${i + 1}">${S.ribbon([[40, 40], [LB * .27, 8], [LB * .5, 52], [LB * .74, 10], [LB - 40, 44]].map(([x, y]) => [x, TB + 14 + i * 96 + y]), 40 - i * 8, '', '', { twists: 2.4, phase: i * .7, satin })}</g>`).join('')
  + `</svg>`, LB, TB + 220));

// latar
const ORDER = ['beranda', 'fuwa', 'lumen', 'agrialert', 'malas', 'cdc', 'arsip', 'inventaris', 'jejak', 'kontak'];
const colorsOf = id => { const p = D.proyek.find(q => q.id === id); return p ? p.warna : SECW.beranda; };
ORDER.forEach((id, i) => {
  const Wd = 1440, Hd = id === 'jejak' ? 3100 : 900, host = {};
  SC.render({ dataset: { scene: id }, querySelector: () => host, clientWidth: Wd, clientHeight: Hd, _w: colorsOf(id) }, ORDER[i + 1] ? { dataset: { scene: ORDER[i + 1] } } : null);
  const stops = [...SC.gradOf(id).replace(/var\([^,]+,(\d+%)\)/g, '$1').matchAll(/(#[0-9a-fA-F]{6}) (\d+)%/g)].map(m => `<stop offset="${+m[2] / 100}" stop-color="${m[1]}"/>`).join('');
  const svg = host.innerHTML.replace(/^<svg\b[^>]*>/, m => `${m}<defs><linearGradient id="bg-${id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient></defs><rect data-layer="langit" width="${Wd}" height="${Hd}" fill="url(#bg-${id})"/>`);
  save(`6-latar/${String(i + 1).padStart(2, '0')}-${id}.svg`, finalize(svg, Wd, Hd));
});

console.log(files.length + ' file');
