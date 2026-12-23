// Tulis semua pin ke img/pin. Jalankan: node tools/bikin-pin.js, atau sebagian: node tools/bikin-pin.js xo jeruk
const fs = require('fs'), path = require('path'), dasar = require('./pin-dasar.js');
const semua = Object.assign({}, ...['pin-koleksi.js', 'pin-kontak.js', 'pin-banner.js'].filter(n => fs.existsSync(path.join(__dirname, n))).map(n => require('./' + n)));
const mau = process.argv.slice(2), KECIL = dasar.KECIL, keluar = path.join(__dirname, '..', 'img', 'pin', KECIL ? 'kecil' : '');
// yang punya versi ikon kecil
const DIPAKAI_KECIL = ['fuwa', 'lumen', 'agrialert', 'malas', 'cdc', 'arsip', 'inv', 'jejak', 'kontak', 'kompas', 'lonceng', 'github', 'piala', 'grafik', 'perceptron', 'neraca', 'satelit', 'pasir', 'kunci', 'sigmoid', 'poisson', 'jeruk', 'lebah', 'pohon', 'som', 'pustaka', 'langkah'];
fs.mkdirSync(keluar, { recursive: true });
let n = 0, besar = 0;
for (const [id, gambar] of Object.entries(semua)) {
  if ((mau.length && !mau.includes(id)) || (KECIL && !DIPAKAI_KECIL.includes(id))) continue;
  dasar.mulai(id);
  // 12.500 jadi 12.5
  const isi = dasar.bungkus(gambar()).replace(/(\d\.\d)0+(?=\D)/g, '$1');
  if (/NaN|undefined/.test(isi)) throw new Error('ada angka rusak di pin ' + id);
  fs.writeFileSync(path.join(keluar, id + '.svg'), isi); n++; besar += isi.length;
}
console.log(n + (KECIL ? ' pin kecil' : ' pin') + ' ditulis, total ' + Math.round(besar / 1024) + ' KB');
if (!KECIL) require('child_process').execFileSync(process.execPath, [__filename, ...mau], { env: { ...process.env, PIN_KECIL: '1' }, stdio: 'inherit' });
