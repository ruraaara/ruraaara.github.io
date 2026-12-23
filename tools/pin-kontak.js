// Pin kontak, keahlian, dan lomba
const { W, LOGAM, f, rad, K, sim, simBuka, pitaDari, s, polos, garis, C, E, kotak, g, di, potong, bulat, poli, tali, jendela, bintang, titik, paku, sinar, daun, bunga, ikal, awan, permata, tepi, selendang, mawar, roda, gumpal } = require('./pin-dasar.js');
const KREM = '#f3ead6', PUTIH = '#fbf8f1';
const P = {};
const cermin = isi => g(isi, 'scale(-1 1)');
const hati = (x, y, k, c, r = 0) => di(x, y, r, k, s('M0 10C-4 6 -13 1 -13 -5C-13 -11 -5 -13 0 -7C5 -13 13 -11 13 -5C13 1 4 6 0 10Z', c));
const orang = (x, y, r, isi, dasar) => C(x, y, r, dasar) + potong(bulat(x, y, r), C(x, y - r * .22, r * .34, isi) + s(`M${f(x - r * .7)} ${f(y + r)}C${f(x - r * .7)} ${f(y + r * .1)} ${f(x + r * .7)} ${f(y + r * .1)} ${f(x + r * .7)} ${f(y + r)}Z`, isi)) + C(x, y, r, 'none');

// GitHub: kelinci dan laptop
P.github = () => {
  const telinga = s(K([[7, -72, 1], [8, -98], [20, -118], [31, -104], [29, -64, 1]]), PUTIH) + s(K([[14, -74], [14, -96], [20, -108], [26, -96], [24, -70]]), '#eaa6c4');
  const kepala = s(K([[-40, -28, 1], [-45, -46], [-33, -68], [0, -78], [33, -68], [45, -46], [40, -28, 1]]), PUTIH) + E(-18, -50, 5, 6.5, '#3a1836', 0, ' stroke="none"') + E(18, -50, 5, 6.5, '#3a1836', 0, ' stroke="none"') + C(-16.5, -52.5, 1.8, PUTIH, ' stroke="none"') + C(19.5, -52.5, 1.8, PUTIH, ' stroke="none"') + E(-30, -42, 5.5, 3.4, '#f2b6cf', 0, ' stroke="none"') + E(30, -42, 5.5, 3.4, '#f2b6cf', 0, ' stroke="none"') + s('M-3.500 -46H3.500L0 -42Z', '#e58fae') + garis('M0 -42C-1 -38 -7 -38 -8 -41M0 -42C1 -38 7 -38 8 -41');
  const tangan = x => s(K([[x - 13, -26], [x - 11, -38], [x, -42], [x + 11, -38], [x + 13, -26], [x, -20]]), PUTIH) + garis(`M${x - 4} -22V-29M${x + 4} -22V-29`, W * .8);
  const layar = 'M-94 66V-22A12 12 0 0 1 -82 -34H82A12 12 0 0 1 94 -22V66Z', kode = polos('M-90 -20H90V70H-90Z', '#2b1236') + sinar(0, 74, 160, 11, '#3d1a4a', -180, 0) + [[-70, 0, 5], [68, 2, 6], [-64, 44, 4]].map(a => bintang(...a)).join('');
  const simbol = garis('M-26 3L-48 21L-26 39M26 3L48 21L26 39', 11.500) + garis('M9 -4L-9 46', 11.500) + garis('M-26 3L-48 21L-26 39M26 3L48 21L26 39', 7, '#f7cfe0') + garis('M9 -4L-9 46', 7, '#f7cf6b');
  const alas = s('M-94 66H94L112 86C113 93 109 97 102 97H-102C-109 97 -113 93 -112 86Z', '#d07fae') + garis('M-80 74H80M-86 81H86', W * .8) + s('M-22 97V90H22V97Z', '#8f3f78');
  const cabang = tali('M107 70V-26', 4.500, '#5fb3a3') + tali('M107 34C107 18 88 22 88 2', 4.500, '#5fb3a3') + C(107, -30, 8.500, '#d8705f') + C(88, -2, 7.500, '#f7cf6b') + C(107, 34, 5.500, KREM);
  return cermin(telinga) + telinga + kepala + tepi(layar, '#8f3f78') + titik([[-80, -23, 4]], '#d8705f') + titik([[-68, -23, 4]], '#f7cf6b') + titik([[-56, -23, 4]], '#8fc7bb') + garis('M-40 -23H76', W) + jendela('M-80 -8H80V56H-80Z', kode + simbol, '#2b1236', KREM, 5) + tangan(-34) + tangan(34) + alas + cabang + daun(-86, 72, 34, 10, -150, '#5fa36a') + daun(-84, 78, 30, 9, 150, '#4f9a5b') + bunga(-92, 72, 17, 5, '#f7cfe0', '#f7cf6b', 14) + bintang(-74, -76, 8) + bintang(-90, -56, 4.500) + bintang(70, -84, 6);
};

// Email: surat dan pesawat kertas
P.surat = () => {
  const sisi = (n, L) => { const c = (L - n * 13) / (n + 1); let d = ''; for (let i = 0; i < n; i++) d += `h${f(c)}a6.5 6.5 0 0 0 13 0`; return d + `h${f(c)}`; }, putarSisi = (d, k) => d.replace(/h(-?[\d.]+)/g, (_, v) => (k === 1 ? `v${v}` : k === 2 ? `h-${v}` : `v-${v}`)).replace(/a6\.5 6\.5 0 0 0 13 0/g, k === 1 ? 'a6.5 6.5 0 0 0 0 13' : k === 2 ? 'a6.5 6.5 0 0 0 -13 0' : 'a6.5 6.5 0 0 0 0 -13');
  const perangko = 'M-86 -100' + sisi(7, 172) + putarSisi(sisi(8, 200), 1) + putarSisi(sisi(7, 172), 2) + putarSisi(sisi(8, 200), 3) + 'Z';
  const langit = sinar(0, 70, 220, 13, '#2a62a8', -180, 0) + C(34, -44, 20, '#f6e6a4') + awan(6, -40, .7, '#cfe4f5') + awan(-40, 14, .7, '#8fc2e4') + titik([[-10, -68], [40, -66], [8, -58, 1.8], [-58, -66, 1.8]], PUTIH);
  const cap = di(-64, -72, -8, 1, garis(bulat(0, 0, 17) + bulat(0, 0, 11.5) + 'M17 -7C23 -11 29 -3 35 -7C38 -9 42 -9 45 -7M17 0C23 -4 29 4 35 0C38 -2 42 -2 45 0M17 7C23 3 29 11 35 7C38 5 42 5 45 7', W * .8, KREM));
  const amplop = s('M-86 -26L-6 -86Q0 -90 6 -86L86 -26V66H-86Z', '#2f6cae') + kotak(-62, -78, 124, 100, 5, PUTIH) + hati(0, -56, 1.05, '#e58fae') + garis('M-46 -34H46M-46 -24H46M-46 -14H46', W * .9, '#b9d7f0') + s('M-86 -26L0 30L86 -26V58A8 8 0 0 1 78 66H-78A8 8 0 0 1 -86 58Z', '#8fc2e4') + garis('M-84 63L-18 19M84 63L18 19') + potong('M-86 52H86V58A8 8 0 0 1 78 66H-78A8 8 0 0 1 -86 58Z', polos('M-90 50H90V70H-90Z', PUTIH) + Array.from({ length: 10 }, (_, i) => polos(`M${-92 + i * 19} 70L${-84 + i * 19} 48h9l-8 22Z`, i % 2 ? '#2f6cae' : '#d8705f')).join('')) + garis('M-86 52H86') + garis('M-86 -26L0 30L86 -26V58A8 8 0 0 1 78 66H-78A8 8 0 0 1 -86 58Z');
  const segel = s(gumpal(Array.from({ length: 10 }, (_, i) => [16.500 * Math.cos(rad(i * 36)), 28 + 16.500 * Math.sin(rad(i * 36))]), .6), '#c94f5f') + hati(0, 29, .82, '#f2a48c');
  const pesawat = di(84, -86, -8, 1.1, s('M-34 4L28 -20L-8 14Z', PUTIH) + s('M-8 14L28 -20L10 24Z', '#b9d7f0') + s('M-8 14L-10 26L2 19Z', '#6fb0de')) + garis('M44 -76C22 -82 8 -112 -20 -108C-44 -104 -36 -84 -22 -90', W, LOGAM, ' stroke-dasharray="1 6"');
  return di(-2, -12, -7, [1, .88], tepi(perangko, KREM) + s('M-72 -86H72V86H-72Z', '#1d4f8f') + potong('M-72 -86H72V86H-72Z', langit) + garis('M-72 -86H72V86H-72Z')) + cap + di(4, 34, 4, 1.16, amplop + segel) + pesawat;
};

// LinkedIn: kartu nama
P.linkedin = () => {
  const luar = sim([[0, -94, 1], [38, -92], [92, -70, 1], [101, -14], [88, 44], [50, 88], [0, 112, 1]]), dalam = sim([[0, -78, 1], [34, -76], [77, -58, 1], [85, -12], [74, 37], [42, 74], [0, 95, 1]]);
  const N = [[-64, -44], [-30, -60], [66, -40], [74, 34], [-70, 40], [-46, 66], [40, 72], [0, 86], [30, -62], [-78, -6]], L = [[0, 1], [1, 8], [8, 2], [2, 3], [3, 6], [6, 7], [7, 5], [5, 4], [4, 9], [9, 0], [0, 5], [2, 6], [1, 4], [8, 3]];
  const jaring = garis(L.map(([a, b]) => `M${N[a].join(' ')}L${N[b].join(' ')}`).join(''), W * .8) + N.map(([x, y], i) => C(x, y, 4.500, ['#f7cf6b', '#d8705f', '#8fc7bb'][i % 3])).join('');
  const foto = bulat(0, 6, 28), wajah = s(K([[-27, 42, 1], [-23, 24], [-22, 6], [-14, -9], [0, -14], [14, -9], [22, 6], [23, 24], [27, 42, 1]]), '#3a2427') + s(K([[4, -8, 1], [4, -20], [9, -28], [14, -19], [13, -5, 1]]), PUTIH) + s(K([[-4, -8, 1], [-4, -20], [-9, -28], [-14, -19], [-13, -5, 1]]), PUTIH) + s('M-20 40C-20 24 20 24 20 40Z', PUTIH) + s('M-6 26L0 32L6 26L4 36H-4Z', '#e58fae') + s(K([[-13, 8], [-12, 18], [0, 25], [12, 18], [13, 8], [0, 0]]), '#fbdcc6') + polos('M2 -11C-10 -13 -18 -4 -17.500 14C-13.500 12.500 -11 9.500 -9.500 5.500C-9.500 8.500 -10 10.500 -11 12.500C-6.500 10.500 -3 7.500 -1 3.500C-1 6 -1.500 8 -2.500 10C2 7 4 1 4 -5C5 3 8 9 13 12.500C12 10 11.500 7.500 11.500 5C13 9.500 14.500 12 17.500 14C18 -4 12 -12 2 -11Z', '#3a2427') + titik([[-6.200, 15.500, 2], [6.200, 15.500, 2]], '#3a2427') + garis('M-3 19Q0 21.500 3 19', W * .8, '#a4505c') + titik([[-9.500, 19, 2.200], [9.500, 19, 2.200]], '#f2b0a6') + garis('M-15 -4.500C-10 -13.500 10 -13.500 15 -4.500', 3.600, '#a99bf0');
  const kartu = kotak(-48, -46, 96, 122, 10, PUTIH, ' stroke-width="3"') + s('M-48 -22V-36A10 10 0 0 1 -38 -46H38A10 10 0 0 1 48 -36V-22Z', '#167a6e') + kotak(-13, -41, 26, 7, 3.500, '#0b3336') + potong(foto, polos('M-40 -30H40V50H-40Z', '#bfe6d6') + di(0, 4, 0, 1.04, wajah)) + garis(foto, W + 2) + kotak(-32, 42, 64, 9, 4.500, '#167a6e') + kotak(-24, 56, 48, 6, 3, '#9cc7b8') + kotak(-16, 66, 32, 4, 2, '#d8c9a2', ' stroke="none"');
  const tali2 = selendang([[-42, -111], [-25, -93], [-8, -73], [-2, -58]], 11, '#d8705f') + selendang([[42, -111], [25, -93], [8, -73], [2, -58]], 11, '#e58a78') + kotak(-9, -64, 18, 14, 4, '#f7cf6b') + C(0, -46, 5, '#c9a76c');
  return tepi(luar, '#167a6e') + jendela(dalam, polos(dalam, '#0b3336') + jaring, '#0b3336', KREM, 5) + tali('M-86 34L-40 24M88 6L40 10', 3.500, '#8fc7bb') + orang(-92, 36, 19, '#167a6e', '#f7cf6b') + orang(94, 4, 19, '#a43f45', '#bfe6d6') + di(0, 10, 5, 1, kartu) + tali2 + bintang(-72, 78, 7) + bintang(80, 66, 9) + bintang(94, 48, 4.500);
};

// CV: gulungan dan pena bulu
P.cv = () => {
  const luar = sim([[0, -114, 1], [20, -100], [60, -96], [88, -72, 1], [81, -34], [92, 8], [84, 52], [100, 90, 1], [54, 90], [0, 110, 1]]), jd = 'M-64 72V-22A64 64 0 0 1 64 -22V72Z';
  const gulungan = (y, c) => kotak(-58, y, 116, 19, 9.500, c) + C(-48.500, y + 9.500, 9.500, '#d9c08a') + C(48.500, y + 9.500, 9.500, '#d9c08a') + garis(`M-48.500 ${y + 9.500}m-5 0a5 5 0 1 1 5 5a2.500 2.500 0 0 1 0 -5M48.500 ${y + 9.500}m5 0a5 5 0 1 0 -5 5a2.500 2.500 0 0 0 0 -5`, W * .8);
  const lembar = s('M-46 -58H46V62H-46Z', PUTIH) + kotak(-36, -44, 28, 32, 3, '#bfe0d6') + potong('M-36 -44H-8V-12H-36Z', C(-22, -32, 6.500, '#8a4a2a') + s('M-34 -12C-34 -26 -10 -26 -10 -12Z', '#8a4a2a')) + kotak(0, -43, 34, 7, 3, '#c94f3a') + garis('M0 -28H36M0 -20H30M0 -12H34', W, '#c9a76c') + kotak(-36, 0, 30, 6, 3, '#c94f3a') + garis('M-36 13H36M-36 21H28', W) + kotak(-36, 30, 24, 6, 3, '#c94f3a') + garis('M-36 43H34M-36 51H20', W);
  const bulu = pitaDari([[0, 46], [26, 12], [52, -26], [74, -62], [98, -104]], [5, 24, 34, 30, 3], 16), P0 = [[-28, 86], [6, 40], [52, -26], [98, -104]];
  const pena = s(bulu, '#5a9fae') + potong(bulu, polos(K([[-10, 44], [16, 0], [44, -44], [72, -86], [100, -112], [98, -104], [52, -26], [2, 44]]), '#a9d6dc') + garis('M20 22L34 24M30 6L48 8M40 -10L62 -8M50 -26L76 -26M60 -42L88 -44M70 -58L98 -62M12 22L14 8M24 4L24 -12M36 -14L36 -32M48 -32L48 -52M60 -50L62 -70M72 -68L76 -88', W * .7)) + garis(bulu) + garis(K(P0, false), 3.200) + s('M-28 86L-22 72L-14 77Z', '#3a2212');
  const tinta = s('M44 98V80C44 72 52 70 54 66V58H78V66C80 70 88 72 88 80V98Z', '#2a3a6e') + kotak(50, 50, 32, 9, 3, '#8fa9d6') + kotak(52, 80, 28, 11, 2, KREM) + garis('M57 85.500H75', W * .8);
  const segel = s('M-60 70L-70 104L-58 98L-50 108L-44 76Z', '#a4372c') + s('M-44 74L-34 106L-28 96L-16 100L-30 68Z', '#c94f3a') + s(gumpal(Array.from({ length: 11 }, (_, i) => [-44 + 19 * Math.cos(rad(i * 360 / 11)), 70 + 19 * Math.sin(rad(i * 360 / 11))]), .6), '#d8705f') + C(-44, 70, 12.500, '#c94f3a') + bintang(-44, 70, 10, '#fbe2a6', .3);
  return tepi(luar, '#a85a1c') + garis(simBuka([[0, -104, 1], [18, -91], [56, -87], [77, -67, 1], [71, -32], [81, 8], [74, 50], [86, 80, 1], [54, 80]]), W * .7) + jendela(jd, sinar(0, 6, 180, 16, '#5d3113'), '#3f1f0b', KREM) + di(-8, 2, -6, 1, gulungan(-74, '#ead8ae') + lembar + gulungan(58, '#ead8ae')) + tinta + segel + pena + bintang(-78, -86, 7) + bintang(-94, -66, 4);
};

// lomba: piala
P.piala = () => {
  const n = 16, T = Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? 98 : 113, a = rad(i * 360 / (n * 2) - 90); return [r * Math.cos(a), r * Math.sin(a), 1]; });
  const cawan = 'M-40 -56H40C41 -14 30 8 9 16V30C9 36 18 38 24 42H-24C-18 38 -9 36 -9 30V16C-30 8 -41 -14 -40 -56Z';
  const pegang = tali('M38 -46C70 -52 70 -8 28 0', 6, '#f0b85a'), dafnah = k => { let o = tali('M-14 92C-62 88 -92 50 -90 6', 3, '#4f9a5b'); [[-28, 90, 196], [-50, 80, 216], [-69, 62, 236], [-82, 40, 254], [-89, 16, 268]].forEach(([x, y, r], i) => { o += daun(x, y, 27, 8, r + 34, i % 2 ? '#7fb665' : '#5fa36a') + daun(x, y, 25, 8, r - 34, i % 2 ? '#5fa36a' : '#8fc67a'); }); return k < 0 ? cermin(o) : o; };
  return tepi(K(T), '#1d4f8f') + C(0, 0, 90, '#2f6cae') + paku(0, 0, 84.500, 32, 1.6) + jendela(bulat(0, 0, 75), sinar(0, -10, 150, 16, '#1b3f78') + [[-50, -36, 6], [52, -32, 7], [-54, 14, 4], [48, 30, 5]].map(a => bintang(...a, KREM)).join(''), '#0f2a52', KREM) + dafnah(1) + dafnah(-1) + pegang + cermin(pegang) + s(cawan, '#f7cf6b') + potong(cawan, polos('M8 -60H60V50H8C16 20 20 -20 8 -60Z', '#e6a63c') + polos('M-34 -60H-26C-28 -20 -20 0 -14 8C-30 0 -36 -30 -34 -60Z', '#fbeeb4')) + garis(cawan) + E(0, -56, 40, 8, '#fbeeb4') + s('M0 -38L5 -24L20 -23L8 -14L12 1L0 -8L-12 1L-8 -14L-20 -23L-5 -24Z', '#d8705f') + kotak(-34, 42, 68, 12, 3, '#a4372c') + kotak(-42, 54, 84, 22, 4, '#c94f3a') + kotak(-24, 59, 48, 12, 3, '#fbe2a6') + garis('M-15 65H15', W * .9) + bunga(0, 92, 14, 5, PUTIH, '#f0b85a');
};

// validasi: neraca
P.neraca = () => {
  const luar = sim([[0, -114, 1], [14, -98], [52, -96], [82, -78, 1], [82, -44], [106, -30, 1], [96, 10], [106, 48, 1], [80, 58], [70, 92, 1], [30, 94], [0, 110, 1]]), jd = 'M-66 74V-18A66 66 0 0 1 66 -18V74Z';
  const piring = x => garis(`M${x} -32L${x - 27} 18M${x} -32L${x + 27} 18M${x} -32V18`, W) + s(`M${x - 33} 18H${x + 33}C${x + 28} 42 ${x - 28} 42 ${x - 33} 18Z`, '#f0b85a') + s(`M${x - 33} 18H${x + 33}L${x + 31} 25H${x - 31}Z`, '#fbe2a6');
  const kubus = (x, y, c1, c2, c3) => s(`M${x} ${y - 9}L${x + 10} ${y - 4}V${y + 7}L${x} ${y + 12}L${x - 10} ${y + 7}V${y - 4}Z`, c2) + s(`M${x} ${y - 9}L${x + 10} ${y - 4}L${x} ${y + 1}L${x - 10} ${y - 4}Z`, c1) + s(`M${x} ${y + 1}L${x + 10} ${y - 4}V${y + 7}L${x} ${y + 12}Z`, c3);
  const B = ['#a9d6dc', '#5a9fae', '#2f7180'], M = ['#f2a48c', '#d8705f', '#a43f45'];
  return tepi(luar, '#167a6e') + jendela(jd, sinar(0, 80, 200, 12, '#14504c', -180, 0) + [[-46, -44, 6], [44, -48, 7], [0, 40, 5]].map(a => bintang(...a)).join(''), '#0b3336', KREM) + kubus(-76, 5, ...B) + kubus(-56, 5, ...B) + kubus(-66, -9, ...B) + kubus(66, 5, ...M) + piring(-66) + piring(66)
    + kotak(-5, -58, 10, 134, 3, KREM) + kotak(-26, 74, 52, 10, 4, '#f0b85a') + kotak(-40, 84, 80, 13, 5, '#c9853a') + tali('M-70 -34Q-34 -30 0 -52Q34 -30 70 -34', 6, '#f0b85a', 'round') + C(-68, -33, 5, '#d8705f') + C(68, -33, 5, '#d8705f') + C(0, -56, 11, '#f7cf6b') + garis('M-5 -56L-1 -52L6 -60', 3, '#167a6e') + mawar(0, -84, 17, PUTIH, '#dccfae', 4, .36);
};

// data satelit
P.satelit = () => {
  const bumi = bulat(-14, 30, 56), benua = K([[-60, 8], [-40, -14], [-14, -18], [-4, 0], [-22, 12], [-26, 32], [-44, 40], [-58, 30]]), benua2 = K([[8, 24], [28, 14], [44, 26], [38, 52], [16, 66], [2, 50]]);
  const orbit = 'M-103 34A108 30 -18 0 0 103 -34', belakang = 'M103 -34A108 30 -18 0 0 -103 34';
  const panel = x => kotak(x, -13, 38, 26, 2, '#3f6fb4') + garis(`M${x + 12.700} -13V13M${x + 25.300} -13V13M${x} 0H${x + 38}`, W * .8);
  const satelit = di(48, -62, 32, 1, garis('M-20 0H20', 4) + panel(-58) + panel(20) + kotak(-15, -19, 30, 38, 4, PUTIH) + kotak(-15, -7, 30, 12, 0, '#f0b85a') + C(0, 12, 4, '#d8705f') + s('M-13 19C-13 32 13 32 13 19Z', '#cfe4f5') + garis('M0 28V38') + C(0, 40, 3.500, '#d8705f'));
  const sinyal = garis('M27 -14A14 14 0 0 1 13 -28M27 -4A24 24 0 0 1 3 -28', 6.5) + garis('M27 -14A14 14 0 0 1 13 -28M27 -4A24 24 0 0 1 3 -28', 2.8, '#f7cf6b');
  return tepi(roda(100, 113, 24), '#1d3a72') + C(0, 0, 95, '#2b4c8c') + paku(0, 0, 89, 36, 1.6) + jendela(bulat(0, 0, 80), garis('M-90 -30H90M-90 -60H90', W * .5, '#3f6fb4') + titik([[-50, -52, 1.8], [-24, -64], [-62, -22], [2, -58, 1.8], [62, 30], [58, 54, 1.8], [-6, -44]], PUTIH) + bintang(-42, -36, 6, KREM) + bintang(64, 10, 6, KREM), '#101c48', KREM) + garis(belakang, W, LOGAM, ' stroke-dasharray="5 5"') + s(bumi, '#4f9fd0') + potong(bumi, s(benua, '#7fb665') + s(benua2, '#7fb665') + polos(K([[20, -30], [60, 10], [40, 80], [-20, 92], [30, 60], [36, 20]]), '#2f6cae', ' opacity=".55"')) + garis(bumi) + awan(-44, 58, .56, PUTIH) + awan(22, 66, .4, PUTIH) + tali(orbit, 4, '#f0b85a') + sinyal + satelit;
};

// dasbor
P.grafik = () => {
  const luar = sim([[0, -112, 1], [18, -98], [56, -100], [96, -92, 1], [92, -50], [102, -6], [92, 42], [98, 76, 1], [50, 80], [0, 84, 1]]);
  const isi = garis('M-70 34H70M-70 14H70M-70 -6H70M-70 -26H70', W * .5, '#5a48a4') + [[-62, 26, '#8fc7bb'], [-42, 42, '#f0b85a'], [-22, 34, '#8fc7bb'], [-2, 58, '#e58fae']].map(([x, h, c]) => s(`M${x} 48V${48 - h}h14V48Z`, c)).join('') + garis('M-66 4L-36 -14L-8 -4L22 -34', 3, KREM) + [[-66, 4], [-36, -14], [-8, -4], [22, -34]].map(([x, y]) => C(x, y, 4, '#d8705f')).join('') + s('M48 6V-18A24 24 0 0 1 69 18Z', '#f0b85a') + s('M48 6L69 18A24 24 0 1 1 48 -18Z', '#8470c4');
  const layar = kotak(-90, -56, 180, 122, 10, KREM, ' stroke-width="3"') + jendela('M-78 -44H78V52H-78Z', isi, '#231a4d', '#b7a8e6', 4);
  const kursor = di(58, 34, 0, 1.25, s('M0 0L26 12L14 16L20 28L14 31L8 19L0 27Z', PUTIH));
  const pot = s('M-106 72H-70L-75 100H-101Z', '#d8705f') + kotak(-109, 66, 42, 9, 3, '#e58a78'), tanaman = daun(-88, 66, 40, 11, -96, '#5fa36a') + daun(-88, 66, 36, 10, -140, '#4f9a5b') + daun(-86, 66, 34, 10, -48, '#7fb665');
  return tepi(luar, '#4a3a8c') + garis(simBuka([[0, -102, 1], [17, -89], [54, -91], [86, -84, 1], [83, -50]]), W * .7) + bintang(0, -78, 11, '#f7cf6b', .3) + bintang(-30, -76, 6) + bintang(30, -76, 6) + s('M-16 66H16L24 92H-24Z', '#8470c4') + kotak(-46, 90, 92, 12, 5, '#b7a8e6') + di(0, 4, 0, 1, layar) + tanaman + pot + kursor;
};

// kompas
P.kompas = () => {
  const jam = Array.from({ length: 8 }, (_, i) => di(0, 6, i * 45, 1, i % 2 ? garis('M0 -66V-56') : s('M0 -70L6 -58H-6Z', '#f7cf6b'))).join('');
  return C(0, -96, 13, 'none', ` stroke-width="${W + 5}"`) + C(0, -96, 13, 'none', ' stroke="#f0b85a" stroke-width="4.5"') + kotak(-15, -92, 30, 14, 4, '#f0b85a') + tepi(bulat(0, 8, 100), '#2f6cae') + paku(0, 8, 91, 32, 1.7) + jendela(bulat(0, 8, 78), polos('M-90 -80H90V8H-90Z', '#1d4f8f') + jam, '#0f2a52', KREM)
    + di(0, 8, 34, 1, s('M0 -60L17 0H-17Z', '#d8705f') + s('M0 60L17 0H-17Z', PUTIH) + polos('M0 -57L15 0H0Z', '#b04a42') + polos('M0 57L15 0H0Z', '#dccfae') + garis('M0 -60L17 0L0 60L-17 0Z')) + C(0, 8, 9, '#f7cf6b');
};

// statistika: kurva normal bertelinga kelinci
P.lonceng = () => {
  const luar = gumpal(Array.from({ length: 14 }, (_, i) => [98 * Math.cos(rad(i * 360 / 14 - 90)), 98 * Math.sin(rad(i * 360 / 14 - 90))]), .62), kurva = K([[-92, 57, 1], [-60, 53], [-42, 41], [-28, 14], [-15, -16], [0, -30], [15, -16], [28, 14], [42, 41], [60, 53], [92, 57, 1], [92, 60, 1], [-92, 60, 1]]);
  const telinga = s(K([[4, -24, 1], [2, -48], [10, -70], [22, -64], [22, -40], [15, -18, 1]]), PUTIH) + s(K([[9, -32], [9, -50], [14, -60], [18, -50], [15, -30]]), '#eaa6c4');
  const isi = polos(kurva, '#d07fae') + potong(kurva, polos('M-37 -40H37V70H-37Z', '#f2b6cf') + polos('M-20 -40H20V70H-20Z', PUTIH) + garis('M-37 0V60M37 0V60M-20 -30V60M20 -30V60', W * .9)) + garis(kurva);
  const muka = E(-8.500, 8, 3.600, 4.800, '#3a1836', 0, ' stroke="none"') + E(8.500, 8, 3.600, 4.800, '#3a1836', 0, ' stroke="none"') + s('M-3 14H3L0 17.500Z', '#e58fae') + garis('M0 17.500C-1 21 -6 21 -7 18.500M0 17.500C1 21 6 21 7 18.500');
  return tepi(luar, '#8f3f78') + jendela(bulat(0, 0, 80), sinar(0, 58, 160, 13, '#532050', -180, 0) + [[-46, -26, 6], [48, -30, 7], [-58, 6, 4], [60, 4, 4]].map(a => bintang(...a, KREM)).join('') + cermin(telinga) + telinga + isi + polos('M-90 60H90V90H-90Z', KREM) + garis('M-90 60H90M-54 60V68M-37 60V68M-20 60V68M0 60V68M20 60V68M37 60V68M54 60V68') + muka, '#3a1440', KREM);
};

module.exports = P;
