// Pin Badge Collection
const { W, LOGAM, f, rad, K, sim, simBuka, pitaDari, s, polos, garis, C, E, kotak, g, di, potong, bulat, poli, tali, jendela, bintang, titik, paku, sinar, daun, bunga, ikal, awan, permata, tepi, selendang, mawar, roda, gumpal, mapel, kelinci } = require('./pin-dasar.js');
const KREM = '#f3ead6', PUTIH = '#fbf8f1';
const P = {};

// Adaline: kucing dan papan X O
P.xo = () => {
  const luar = sim([[0, -112, 1], [10, -96], [48, -88], [76, -58], [82, -22, 1], [106, -4, 1], [84, 16, 1], [84, 62], [100, 92, 1], [58, 90], [0, 108, 1]]);
  const jd = 'M-63 76V-20A63 63 0 0 1 63 -20V76Z';
  const kucing = K([[-44, 30], [-40, 4], [-41, -16], [-39, -30, 1], [-37, -62, 1], [-17, -43], [0, -45], [17, -43], [37, -62, 1], [39, -30, 1], [41, -16], [40, 4], [44, 30]]);
  const pandang = sinar(0, 90, 220, 14, '#5a48a4', -180, 0) + C(0, -28, 53, '#f6e6a4') + polos(bulat(-30, -58, 6) + bulat(32, -50, 4) + bulat(24, -66, 3) + bulat(-44, -36, 3), '#e9d180') + [[-54, -2, 6], [55, -4, 6], [-50, -58, 5], [51, -56, 5]].map(a => bintang(...a, KREM)).join('');
  const badan = s(kucing, '#231b45') + s('M-34 -34L-33 -53L-20 -42Z', '#e7a3bd') + s('M34 -34L33 -53L20 -42Z', '#e7a3bd')
    + E(-19, -12, 10, 11, '#f7e9a8') + E(19, -12, 10, 11, '#f7e9a8') + polos('M-19 -22C-14.500 -15 -14.500 -9 -19 -2C-23.500 -9 -23.500 -15 -19 -22ZM19 -22C23.500 -15 23.500 -9 19 -2C14.500 -9 14.500 -15 19 -22Z', '#1a1740')
    + s('M-4 2H4L0 7Z', '#e7a3bd') + garis('M0 7C-1 13 -9 13 -10 8M0 7C1 13 9 13 10 8') + garis('M-34 2L-56 -3M-34 8L-55 11M34 2L56 -3M34 8L55 11', W * .75);
  let papan = kotak(-49, -49, 98, 98, 7, '#8a4a74') + kotak(-42, -42, 84, 84, 3, KREM), S = 28;
  for (let i = 0; i < 9; i++) if (i % 2) papan += polos(`M${-42 + (i % 3) * S} ${-42 + Math.floor(i / 3) * S}h${S}v${S}h${-S}Z`, '#d9cdf0');
  papan += garis('M-14 -42V42M14 -42V42M-42 -14H42M-42 14H42', W * .8);
  const X = (x, y) => di(x, y, 0, 1, garis('M-7 -7L7 7M7 -7L-7 7', 9.4) + garis('M-7 -7L7 7M7 -7L-7 7', 5, '#c94f5f')), O = (x, y) => C(x, y, 9.4, '#3f6fb4') + C(x, y, 4.2, KREM);
  papan += X(-28, -28) + O(0, -28) + X(28, 0) + O(-28, 0) + X(0, 0) + O(28, 28) + X(-28, 28);
  const cakar = x => s(K([[x - 13, 12], [x - 12, 0], [x, -6], [x + 12, 0], [x + 13, 12], [x, 17]]), '#231b45') + garis(`M${x - 4} 16V9M${x + 4} 16V9`, W * .8);
  const pita = s('M-66 66L-114 56L-103 74L-112 92L-60 98Z', '#b0577f') + s('M66 66L114 56L103 74L112 92L60 98Z', '#b0577f') + s('M-66 66L-60 98L-78 88L-80 70Z', '#6d2f55') + s('M66 66L60 98L78 88L80 70Z', '#6d2f55');
  return tepi(luar, '#4a3a86') + garis(simBuka([[0, -103, 1], [8, -89], [44, -81], [69, -54], [74, -18, 1], [90, -4, 1], [76, 12, 1]]), W * .7) + paku(0, -20, 73.5, 9, 2.3, LOGAM, 200, 340) + jendela(jd, pandang + badan, '#3b2f7c', KREM) + pita + di(0, 58, -7, 1, papan) + cakar(-32) + cakar(30);
};

// Poisson: ikan (arti kata poisson dalam bahasa Prancis)
P.poisson = () => {
  const R = 82, tinggi = [34, 66, 92, 80, 52, 28, 14];
  let batang = ''; tinggi.forEach((h, i) => { batang += s(`M${-70 + i * 20} 70V${70 - h * 1.25}h16V70Z`, i % 2 ? '#2f6cae' : '#24568f'); });
  const ombak = (y, c1, c2, dx) => { let o = ''; for (let x = -100 + dx; x < 110; x += 26) o += C(x, y, 17, c1) + C(x, y, 11, c2) + C(x, y, 5, c1); return o; };
  const pandang = batang + [[-52, -46, 6], [50, -52, 7], [60, -10, 5]].map(a => bintang(...a, PUTIH)).join('') + ombak(52, '#3f86c4', '#bfe0f2', 0) + ombak(65, '#24568f', '#8fc2e4', 13) + ombak(78, '#3f86c4', '#bfe0f2', 0);
  const tulang = [[-58, 30], [-44, 2], [-18, -20], [16, -28], [50, -14], [66, 14]], badan = pitaDari(tulang, [9, 24, 42, 48, 42, 10], 16);
  const ekor = s(K([[-56, 24, 1], [-78, 14], [-104, 22, 1], [-92, 34], [-96, 52, 1], [-78, 50], [-70, 66, 1], [-56, 50], [-50, 30, 1]]), '#e2705a') + garis('M-60 30L-94 25M-62 34L-88 44M-60 38L-72 58', W * .7);
  const punggung = s(K([[-34, -18, 1], [-30, -48], [4, -72, 1], [14, -56], [30, -52, 1], [28, -34, 1]]), '#e2705a') + garis('M-24 -26L-14 -56M-8 -34L4 -66M10 -38L18 -54', W * .7);
  const perut = s(K([[2, -4, 1], [-14, 14], [-16, 38, 1], [2, 34], [16, 24], [22, -2, 1]]), '#f2a48c') + garis('M6 2L-10 30M14 0L6 28', W * .7);
  let sisik = ''; for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) sisik += `M${-50 + i * 12 + (j % 2) * 6} ${-34 + j * 12 + Math.abs(i - 3.5) * 2.2}a6 6 0 0 0 12 0`;
  const ikan = ekor + punggung + s(badan, PUTIH) + potong(badan, polos(K([[-46, -30], [-18, -52], [6, -40], [-4, -18], [-30, -8]]), '#e2705a') + polos(K([[24, -44], [52, -34], [44, -16], [26, -22]]), '#e2705a') + garis(sisik, W * .6)) + garis(badan)
    + polos(K([[38, -40, 1], [58, -30], [74, 14, 1], [60, 22], [36, 6], [44, -16]]), PUTIH) + potong(badan, polos(K([[44, -40], [66, -20], [60, -10], [48, -20]]), '#e2705a')) + garis('M38 -37C48 -22 46 -4 34 7') + C(56, -4, 5.4, '#f7e9a8') + C(57, -4, 2.6, '#0f2a52', ' stroke="none"') + garis('M64 12C60 12 58 10 57 8', W * .9) + perut;
  const gulung = k => g(s(K([[112, 98, 1], [116, 60], [96, 40], [74, 46], [66, 62], [76, 72], [84, 64, 1], [82, 78], [66, 84], [40, 82], [0, 100, 1]]), '#2f6cae') + s(K([[112, 98, 1], [106, 78], [92, 84], [66, 94], [0, 100, 1]]), '#bfe0f2') + garis('M106 66C100 52 84 50 76 58M108 80C104 72 98 70 94 72', W * .7), k < 0 ? 'scale(-1 1)' : '');
  const tetes = (x, y, r, k) => di(x, y, r, k, s('M0 -11C5 -4 7 0 7 4A7 7 0 0 1 -7 4C-7 0 -5 -4 0 -11Z', '#bfe0f2') + garis('M-2.500 5A3 3 0 0 0 0 7.500', W * .6));
  return tepi(sim([[0, -116, 1], [12, -100], [40, -94], [92, -36], [94, 20], [60, 80], [0, 104, 1]]), '#1d4f8f') + C(0, -4, R + 12, '#173c6e') + paku(0, -4, R + 7.2, 26, 1.7) + jendela(bulat(0, -4, R), pandang, '#0f2a52', KREM) + ikan + g(s(K([[-112, 104, 1], [0, 92], [112, 104, 1], [0, 118]]), '#173c6e'), '') + gulung(1) + gulung(-1) + tetes(-84, -52, 18, 1) + tetes(92, -44, -20, .9) + tetes(100, 14, -10, .7) + permata(0, -106, 8, 11, ['#bfe0f2', '#6fb0de', '#2f6cae', PUTIH]);
};

// Orange juice: irisan jeruk jadi diagram lingkaran
P.jeruk = () => {
  const juring = (r0, r1, a0, a1, c) => { const p = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))], m = (a0 + a1) / 2, e = 7; return s(K([[...p(r0, m), 1], p(r1 * .72, a0 + 3), p(r1 - 3, a0 + e), p(r1 + .5, m), p(r1 - 3, a1 - e), p(r1 * .72, a1 - 3)]), c) + garis([a0 + (a1 - a0) * .35, a0 + (a1 - a0) * .66].map(a => `M${p(r1 * .42, m + (a - m) * .6).map(f).join(' ')}L${p(r1 * .84, a).map(f).join(' ')}`).join(''), W * .6); };
  const sudut = [0, 62, 104, 160, 200, 252, 300, 360], warna = ['#f2a63c', '#f7c566', '#e9853a', '#f2a63c', '#fbdc8e', '#e9853a', '#f7c566'];
  let iris = tepi(bulat(0, 0, 100), '#e0782a') + paku(0, 0, 95.500, 40, 1.3, '#f7c566') + C(0, 0, 90, KREM); sudut.slice(1).forEach((a, i) => { iris += juring(9, 83, sudut[i] - 76, a - 76, warna[i]); });
  const gl = 'M-38 -34L-29 92C-28 100 28 100 29 92L38 -34Z', air = 'M-60 -14H60V120H-60Z';
  const kolom = [[-19, 34], [-6, 56], [7, 44], [20, 72]].map(([x, h], i) => s(`M${x - 5.500} 86V${86 - h}h11V86Z`, ['#fbf0cf', '#c94f3a', '#fbf0cf', '#c94f3a'][i])).join('');
  const sedot = garis('M6 -20L22 -92L48 -104', 13) + garis('M6 -20L22 -92L48 -104', 8, KREM) + garis('M9 -34L16 -32M13 -52L20 -50M17 -70L24 -68M24 -93L28 -85M36 -99L39 -91', 5, '#c94f3a', ' stroke-linecap="butt"');
  const es = (x, y, r) => di(x, y, r, 1, kotak(-9, -9, 18, 18, 3, '#fdf6e0') + garis('M-4 -4H2', W * .7));
  const gelas = s(gl, '#fdf1d2') + potong(gl, polos(air, '#f4b04a') + kolom + garis('M-60 -14H60')) + es(-17, -14, -14) + es(4, -10, 18) + garis(gl) + E(0, -34, 38, 7, '#fff9e8') + garis('M-29 -20L-22 74', W * .8, '#fff9e8');
  const daunan = daun(-6, -90, 54, 15, -156, '#4f9a5b') + daun(-8, -92, 46, 13, -196, '#2f7a4a') + bunga(-34, -84, 17, 5, PUTIH, '#f2a63c', 12) + bunga(-62, -66, 12, 5, PUTIH, '#f2a63c', 40);
  const pita = s('M-30 74L-104 66L-92 84L-106 104L-28 98Z', '#c94f3a') + s('M30 74L104 66L92 84L106 104L28 98Z', '#c94f3a') + s('M-46 72L-28 98L-46 106Z', '#8a2a24') + s('M46 72L28 98L46 106Z', '#8a2a24');
  return iris + pita + di(0, 14, 0, 1, sedot + gelas) + daunan + bintang(70, -78, 9) + bintang(92, -60, 5) + titik([[82, -84, 1.8]]);
};

// Every repository: kunci kelinci, giginya cabang git
P.kunci = () => {
  const luar = sim([[0, -116, 1], [22, -92], [66, -62], [76, -30, 1], [96, -34, 1], [96, -8, 1], [82, 2, 1], [82, 66, 1], [100, 78, 1], [94, 104, 1], [44, 102, 1], [0, 116, 1]]);
  const jd = 'M-60 88V-22C-58 -52 -26 -74 0 -98C26 -74 58 -52 60 -22V88Z';
  const W6 = ['#7f9fd8', '#d8705f', '#4f63b4', '#8fb4e0', '#3f52a4', '#7f9fd8', '#5c76c8', '#b9d7f0'];
  const rak = (sx, baris) => baris.map(([y, h0], j) => { let x = sx, o = ''; for (let i = 0; i < 5; i++) { const w = [8, 10, 7, 9, 8][(i + j) % 5], h = h0 - [0, 6, 2, 9, 4][(i * 2 + j) % 5]; o += kotak(x, y - h, w, h, 1, W6[(i * 3 + j * 2 + (sx > 0 ? 1 : 0)) % 8]) + (i % 2 ? garis(`M${x} ${f(y - h * .72)}h${w}M${x} ${f(y - h * .28)}h${w}`, W * .55) : ''); x += w; } return o + kotak(sx - 3, y, 45, 5, 0, '#6d4f86'); }).join('');
  const pandang = sinar(0, -34, 160, 14, '#22307c') + rak(-62, [[-18, 26], [18, 30], [54, 30], [90, 30]]) + rak(21, [[-18, 26], [18, 30], [54, 30], [90, 30]]) + C(0, -34, 42, '#f0dca8') + C(0, -34, 36, '#22307c') + titik([[0, -76, 1.8], [-12, -70], [12, -70]]);
  const telinga = k => g(s(K([[8, -50, 1], [6, -80], [18, -104], [30, -84], [24, -48, 1]]), KREM) + s(K([[13, -56], [12, -78], [18, -92], [24, -78], [20, -56]]), '#e9a7bf'), k < 0 ? 'scale(-1 1)' : '');
  const kepala = telinga(1) + telinga(-1) + C(0, -34, 28, KREM) + C(0, -34, 17, '#16205a') + bintang(0, -34, 12, '#f0dca8', .3);
  const batang = kotak(-6, -8, 12, 104, 3, KREM) + kotak(-11, -8, 22, 7, 2.500, '#d8705f') + kotak(-9, 4, 18, 5, 2, KREM);
  const gigi = tali('M4 82H22C30 82 32 76 32 70V62', 5, KREM) + tali('M4 62H14', 5, KREM) + C(32, 58, 7, '#8fc7bb') + C(17, 62, 6, '#d8705f') + C(0, 96, 7.500, '#f0dca8');
  const pita = selendang([[-6, 21], [-34, 15], [-64, 21], [-90, 11], [-109, 18], [-106, 36]], 11, '#d8705f') + selendang([[6, 21], [34, 27], [64, 21], [90, 31], [109, 24], [106, 6]], 11, '#d8705f') + s(K([[0, 20], [-20, 8], [-28, 20], [-20, 32]]), '#d8705f') + s(K([[0, 20], [20, 8], [28, 20], [20, 32]]), '#d8705f') + C(0, 20, 6, '#a43f45');
  return tepi(luar, '#2a3a8c') + garis('M0 -104L-20 -84L-60 -56L-68 -26M0 -104L20 -84L60 -56L68 -26M-74 8V64L-88 78M74 8V64L88 78', W * .7) + titik([[-87, -20, 2.4], [87, -20, 2.4], [-91, 91, 2.4], [91, 91, 2.4]]) + jendela(jd, pandang, '#16205a', KREM) + kepala + batang + gigi + pita + permata(0, 106, 11, 10, ['#b9d7f0', '#7f93d6', '#4f63b4', PUTIH]);
};

// Self-Organizing Map: peta segi enam
P.som = () => {
  const atas = x => (x < -26 ? -34 - 12 * (x + 70) / 44 : x < 20 ? -46 + 12 * (x + 26) / 46 : -34 - 12 * (x - 20) / 46) + 40, t = (x, y) => [x, y + atas(x)];
  const panel = (x0, x1, c) => s('M' + [t(x0, -44), t(x1, -44), t(x1, 50), t(x0, 50)].map(p => p.map(f).join(' ')).join('L') + 'Z', c);
  const r = 8.4, warna = { a: '#d8705f', b: '#f0b85a', c: '#3f9f90', n: '#d9e4d3', m: '#a9cdbf' }, kel = {}; let baris = 0;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) {
    const x = -56 + i * r * 1.5, y = -31 + j * r * 1.732 + (i % 2) * r * .866; if (y > 45) continue;
    const da = Math.hypot(x + 46, y + 16), db = Math.hypot(x - 36, y + 22), dc = Math.hypot(x + 4, y - 34), k = da < 27 ? 'a' : db < 25 ? 'b' : dc < 23 ? 'c' : (i + j) % 3 ? 'n' : 'm';
    kel[k] = (kel[k] || '') + 'M' + Array.from({ length: 6 }, (_, q) => t(x + r * Math.cos(rad(q * 60)), y + r * Math.sin(rad(q * 60))).map(f).join(' ')).join('L') + 'Z'; baris++;
  }
  const peta = panel(-70, -26, KREM) + panel(-26, 20, '#e2d5b8') + panel(20, 66, KREM) + Object.entries(kel).map(([k, d]) => s(d, warna[k], ` stroke-width="${W * .7}"`)).join('') + garis(`M-26 ${f(atas(-26) - 44)}V${f(atas(-26) + 50)}M20 ${f(atas(20) - 44)}V${f(atas(20) + 50)}`);
  const penanda = di(36, -28, 8, 1.15, s('M0 0C-17 -21 -16 -42 0 -42C16 -42 17 -21 0 0Z', '#d8705f') + C(0, -26, 7, PUTIH));
  const lintang = garis('M0 -78V78M-78 0H78M0 -78C-54 -40 -54 40 0 78M0 -78C54 -40 54 40 0 78M-66 -40C-30 -28 30 -28 66 -40M-66 40C-30 28 30 28 66 40', W * .6, '#3f9f90');
  const sudut = [[0, -112], [112, 0], [0, 112], [-112, 0]].map(([x, y]) => permata(x * .93, y * .93, 9, 13, ['#bfe6d6', '#4fb09c', '#167a6e', PUTIH], x ? 90 : 0)).join('');
  return tepi(poli(0, 0, 114, 4), '#0f4f4b') + garis(poli(0, 0, 104, 4), W * .7) + C(0, 0, 86, '#167a6e') + paku(0, 0, 80.5, 32, 1.6) + jendela(bulat(0, 0, 72), lintang + [[-40, -52, 7], [48, 52, 6], [-14, -60, 4]].map(a => bintang(...a)).join(''), '#0b3336', KREM) + sudut + di(2, 2, -7, 1.24, peta) + penanda + mawar(-62, 62, 21, '#e58a78', '#d8705f', 4, .44, 45) + mawar(-62, 62, 34, PUTIH, '#dccfae', 4, .36) + C(-62, 62, 4.5, '#d8705f') + bintang(84, -62, 8) + bintang(96, -44, 4);
};

// PSO dan ABC: sarang lebah
P.lebah = () => {
  const kubah = sim([[0, -112], [36, -102], [64, -76], [82, -40], [93, 2], [97, 44], [93, 84, 1], [0, 90, 1]]);
  const lapis = [-86, -58, -28, 4, 36, 66].map((y, i) => garis(`M-110 ${y - 8}Q0 ${y + 20} 110 ${y - 8}`)).join('');
  let sarang = '', madu = ''; const r = 13; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * r * 1.732 + (j % 2 ? r * .866 : 0), y = 4 + j * r * 1.5, d = poli(x, y, r, 6); if ([[-1, -2], [-2, -1], [1, 2], [2, 1], [-2, 2], [0, 3], [-1, 3]].some(q => q[0] === i && q[1] === j)) madu += d; else sarang += d; }
  const jd = poli(0, 4, 66, 6), pandang = s(sarang, '#6d3b14', ` stroke-width="${W * .7}"`) + s(madu, '#f2b84a', ` stroke-width="${W * .7}"`) + s(K([[-70, -80, 1], [-70, -34], [-52, -28], [-44, -44], [-32, -46], [-26, -30], [-14, -28], [-8, -46], [8, -50], [14, -38], [26, -40], [34, -54], [70, -60], [70, -80, 1]]), '#f7cf6b');
  const perut = K([[-46, 6, 1], [-36, -14], [-10, -22], [14, -14], [18, 8], [2, 24], [-24, 24]]);
  const sayap = (p, l, r, c) => di(4, -14, r, 1, s(`M0 0C${p * .2} ${-l * 1.1} ${p * .8} ${-l * 1.2} ${p} ${-l * .1}C${p * .9} ${l * .8} ${p * .3} ${l * .7} 0 0Z`, c) + garis(`M4 0C${p * .4} ${-l * .3} ${p * .7} ${-l * .3} ${p * .88} ${-l * .1}M${p * .34} ${-l * .2}L${p * .5} ${-l * .8}M${p * .5} ${-l * .22}L${p * .66} ${l * .4}`, W * .7));
  const lebah = sayap(74, 24, -128, '#cfe4ef') + sayap(70, 24, -86, '#eef6fa') + garis('M-14 22L-20 36M2 24L0 38M18 16L22 32')
    + s(perut, '#f2b84a') + potong(perut, polos('M-40 -30h10v70h-10ZM-20 -30h11v70h-11ZM1 -30h9v70h-9Z', '#3d1f0c')) + garis(perut)
    + C(24, 0, 18, '#f7cf6b') + garis('M12 -8C15 -4 15 4 12 8', W * .8) + C(47, -3, 17, '#3d1f0c') + E(53, -5, 5.5, 7, PUTIH) + C(54.5, -4, 2.8, '#3d1f0c', ' stroke="none"') + E(44, 6, 3.6, 2.4, '#e58fae', 0, ' stroke="none"') + garis('M50 6C52 9 56 9 58 6', W * .9, KREM)
    + garis('M44 -19C42 -32 50 -38 58 -36M53 -18C54 -28 62 -30 68 -26') + C(59, -36, 3.4, '#f2b84a') + C(69, -25, 3.4, '#f2b84a');
  const kecil = (x, y, r, k = 1) => di(x, y, r, k, E(-2, -7, 5, 8, '#eef6fa', -24) + E(5, -7, 4.5, 7, '#cfe4ef', 20) + E(0, 0, 10, 6.5, '#f2b84a') + garis('M-3 -6V6M3 -6V6', 2.6, '#3d1f0c'));
  const jalur = garis('M62 -104C82 -112 102 -96 92 -80C84 -68 72 -80 84 -88C98 -96 112 -80 108 -60', W * .9, LOGAM, ' stroke-dasharray="1 5.5"');
  const kembang = daun(-64, 92, 46, 11, -148, '#4f9a5b') + daun(-58, 96, 40, 10, -20, '#2f7a4a') + daun(70, 98, 42, 10, -160, '#4f9a5b') + daun(80, 98, 32, 9, -50, '#2f7a4a') + bunga(-86, 74, 21, 6, PUTIH, '#e6a63c', 10) + bunga(-58, 90, 15, 5, '#e58fae', '#fbe2a6', 20) + bunga(86, 82, 18, 6, PUTIH, '#e6a63c', 24);
  return tepi(kubah, '#d28a2a') + potong(kubah, polos('M-110 -66Q0 -38 110 -66V-36Q0 -8 -110 -36ZM-110 -4Q0 24 110 -4V28Q0 56 -110 28ZM-110 58Q0 86 110 58V120H-110Z', '#e6a63c') + lapis) + garis(kubah, 3.4) + kotak(-106, 84, 212, 16, 6, '#7c4618') + garis('M-90 92H-40M-10 92H50M70 92H92', W * .7) + jendela(jd, pandang, '#4a260c', KREM) + di(-4, 12, -14, 1.24, lebah) + kembang + jalur + kecil(60, -104, -10, 1) + kecil(106, -52, 60, .85) + C(0, -112, 6, '#f7cf6b');
};

// Perceptron: roda gigi dan lampu neuron
P.perceptron = () => {
  const kaca = K([[0, -78], [36, -68], [56, -36], [48, 2], [28, 30], [22, 46, 1], [-22, 46, 1], [-28, 30], [-48, 2], [-56, -36], [-36, -68]]);
  const simpul = (x, y, r, c) => C(x, y, r, c), kawat = tali('M-28 -42L0 -4M0 -54L0 -4M28 -42L0 -4M0 -4V44', 3, '#8470c4', 'round');
  const lampu = s(kaca, '#fbeeb4') + potong(kaca, polos(K([[-60, -90], [-24, -84], [-40, -40], [-30, 10], [-20, 50], [-70, 50]]), '#fff8d8')) + garis(kaca) + kawat + simpul(-28, -42, 8.5, '#d8705f') + simpul(0, -56, 8.5, '#5fb3a3') + simpul(28, -42, 8.5, '#5a8bd0') + simpul(0, -4, 14, '#5a48a4') + bintang(0, -4, 9, '#fbeeb4', .3)
    + kotak(-24, 46, 48, 11, 4, '#8470c4') + kotak(-21, 57, 42, 10, 4, '#b7a8e6') + kotak(-24, 67, 48, 11, 4, '#8470c4') + kotak(-18, 78, 36, 9, 3, '#b7a8e6') + s('M-11 87H11L6 97H-6Z', '#4a3a8c');
  const kilat = [-150, -120, -60, -30].map(a => { const p = r => [r * Math.cos(rad(a)), -22 + r * Math.sin(rad(a))].map(f).join(' '); return `M${p(64)}L${p(72)}`; }).join('');
  const pita = s('M-22 60L-106 48L-94 68L-104 86L-22 90Z', '#5fb3a3') + s('M22 60L106 48L94 68L104 86L22 90Z', '#5fb3a3') + s('M-42 58L-22 60V90L-42 100Z', '#2f7a70') + s('M42 58L22 60V90L42 100Z', '#2f7a70');
  return tepi(roda(98, 114, 14), '#4a3a8c') + C(0, 0, 92, '#5a48a4') + paku(0, 0, 86, 28, 1.7) + jendela(bulat(0, 0, 77), sinar(0, -22, 170, 18, '#352a72') + garis(kilat, 3, '#fbeeb4') + [[-54, -34, 6], [54, -30, 6], [-60, 20, 4], [60, 24, 5]].map(a => bintang(...a)).join(''), '#241b56', KREM) + pita + di(0, 4, 0, 1.06, lampu);
};

// AdaBoost: tiga tunggul
P.pohon = () => {
  const T = [[-30, 70], [-74, 62], [-98, 22], [-92, -30], [-62, -74], [-22, -100], [22, -100], [62, -74], [92, -30], [98, 22], [74, 62], [30, 70]], mahkota = gumpal(T, .58);
  const batang = K([[-22, 56, 1], [-20, 84], [-34, 100], [-58, 108, 1], [-20, 110], [0, 104], [20, 110], [58, 108, 1], [34, 100], [20, 84], [22, 56, 1]]);
  const tunggul = (x, y, w, h, n) => { const b = K([[x - w * .5, y, 1], [x - w * .5, y + h * .55], [x - w * .66, y + h, 1], [x, y + h * 1.08], [x + w * .66, y + h, 1], [x + w * .5, y + h * .55], [x + w * .5, y, 1]]); let l = ''; for (let i = 1; i < 5; i++) l += `M${f(x - w * .5 + w * i / 5)} ${f(y + h * (i % 2 ? .3 : .42))}V${f(y + h * (i % 2 ? .82 : .92))}`; return s(b, '#8a5a34') + garis(l, W * .7) + E(x, y, w * .5, w * .19, '#f0dcb0') + Array.from({ length: n }, (_, i) => E(x, y, w * .5 * (i + 1) / (n + 1), w * .19 * (i + 1) / (n + 1), 'none', 0, ` stroke-width="${W * .7}"`)).join(''); };
  const pandang = sinar(0, -96, 200, 9, '#1d4a38', 20, 160) + s(K([[-90, 34, 1], [-50, 22], [-10, 30], [30, 20], [90, 32, 1], [90, 90, 1], [-90, 90, 1]]), '#2f7a4a') + titik([[-16, -50, 2], [8, -34, 1.6], [26, -52, 1.8], [-28, -18, 1.6], [2, -62, 1.5]], '#f7e08a');
  const burung = di(43, -8, 0, 1, s(K([[-14, 2], [-10, -12], [4, -18], [14, -10], [22, -8, 1], [15, -3], [10, 8], [-4, 12], [-22, 14, 1]]), PUTIH) + s(K([[-12, 2], [0, -4], [6, 4], [-6, 9]]), '#9cc7d8') + C(9, -9, 1.7, LOGAM, ' stroke="none"') + s('M15 -11L23 -8L15 -5Z', '#f2b84a'));
  const tunas = garis('M0 26C-2 14 0 6 2 -2', 3.4) + daun(1, 8, 28, 10, -34, '#9ccf7a') + daun(0, 12, 26, 9, -146, '#7fb665');
  return tepi(batang, '#6d4326') + garis('M-8 78C-8 92 -16 100 -30 104M8 78C8 92 16 100 30 104M0 76V98', W * .7) + tepi(mahkota, '#2f7a4a') + garis('M-84 36C-74 44 -62 42 -56 34M-88 -18C-78 -14 -72 -20 -72 -28M-52 -74C-44 -66 -34 -68 -30 -76M84 36C74 44 62 42 56 34M88 -18C78 -14 72 -20 72 -28M52 -74C44 -66 34 -68 30 -76', W * .8) + jendela(bulat(0, -14, 64), pandang, '#143a2c', KREM) + tunggul(-38, 14, 28, 24, 2) + tunggul(43, 8, 36, 32, 3) + burung + tunggul(0, 28, 56, 44, 4) + di(0, 4, 0, 1, tunas) + mapel(-72, 74, -22, 1.05, '#c9493a') + mapel(74, 86, 28, .72, '#e08a3a') + mapel(66, -92, 20, .5, '#c9493a');
};

// Cumulative logit: fase bulan di kurva S
P.sigmoid = () => {
  const luar = sim([[0, -118, 1], [9, -104], [44, -94], [74, -62], [84, -18], [110, 0, 1], [84, 18], [76, 56], [54, 82], [70, 108, 1], [32, 100], [0, 116, 1]]), jd = 'M-60 -2A60 82 0 1 1 60 -2A60 82 0 1 1 -60 -2Z';
  const pita4 = [[-90, '#5d4db0'], [-46, '#463896'], [-6, '#32277a'], [34, '#221a5c']].map(([y, c]) => polos(`M-70 ${y}H70V100H-70Z`, c)).join('') + garis('M-70 -46H70M-70 -6H70M-70 34H70', W * .8, LOGAM, ' stroke-dasharray="7 5"');
  const S1 = [[-74, 62], [-40, 60], [-16, 40], [0, 0], [14, -36], [36, -52], [74, -54]], jalan = pitaDari(S1, [15, 15, 15, 15, 15, 15, 15], 18);
  const tengah = K(S1, false);
  const bulan = (x, y, r, fase) => C(x, y, r, '#7f70c8') + (fase === 2 ? C(x, y, r, '#f6e6a4') + polos(bulat(x - r * .3, y - r * .25, r * .2) + bulat(x + r * .35, y + r * .2, r * .15), '#e2cb78') : fase === 1 ? s(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z`, '#f6e6a4') : s(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}A${f(r * 1.25)} ${f(r * 1.25)} 0 0 0 ${x} ${y - r}Z`, '#f6e6a4'));
  const pandang = pita4 + [[-30, -60, 7], [-44, -28, 4], [40, 14, 6], [28, 54, 5], [46, -14, 3.5]].map(a => bintang(...a, KREM)).join('') + titik([[-14, -70], [-50, -52], [50, 36], [14, 66], [-22, -34]], KREM) + s(jalan, '#eaa6c4') + garis(tengah, W, '#fbeef4', ' stroke-dasharray="7 6"');
  return tepi(luar, '#4a3a8c') + garis(simBuka([[0, -106, 1], [8, -96], [40, -86], [67, -57], [76, -14], [96, 0, 1], [76, 14], [68, 52], [48, 74]]), W * .7) + jendela(jd, pandang, '#221a5c', KREM) + bulan(-36, 26, 13, 0) + bulan(-24, -20, 15, 1) + bulan(52, -92, 24, 2) + kelinci(38, -60, .52, PUTIH) + awan(-58, 88, 1.05, '#cfc4ee') + awan(56, 90, 1.2, '#e9e2fa') + awan(-6, 100, .86, '#b7a8e6') + permata(-97, 0, 6, 9, ['#e9e2fa', '#b7a8e6', '#8470c4', PUTIH], 90) + permata(97, 0, 6, 9, ['#e9e2fa', '#b7a8e6', '#8470c4', PUTIH], 90);
};

// Dummy variables: dua topeng, 1 dan 0
P.topeng = () => {
  const luar = sim([[0, -106, 1], [20, -94], [58, -104], [92, -92, 1], [86, -62], [94, -20], [88, 28], [102, 72, 1], [74, 80], [42, 100], [0, 112, 1]]), jd = 'M-68 66V-58Q0 -98 68 -58V66Z';
  const tirai = k => g(s(K([[72, -84, 1], [24, -80, 1], [30, -44], [46, -14], [56, 4, 1], [50, 30], [54, 70, 1], [74, 70, 1]]), '#c9505f') + garis('M36 -80C40 -44 50 -20 58 2M50 -80C52 -44 58 -20 61 2M62 -80C63 -40 64 -16 64 2M58 8C54 30 58 50 62 68M62 8C62 30 66 50 68 68', W * .7) + s('M50 0H74V9H50Z', '#f0b85a'), k < 0 ? 'scale(-1 1)' : '');
  const rumbai = Array.from({ length: 7 }, (_, i) => { const x = -72 + i * 21; return s(`M${x} -92V-62A10.5 11 0 0 0 ${x + 21} -62V-92Z`, i % 2 ? '#a8374c' : '#c9505f'); }).join('');
  const pandang = sinar(0, 76, 190, 11, '#511a33', -180, 0) + [[-22, -34, 5], [30, -42, 4], [2, -48, 6]].map(a => bintang(...a)).join('') + tirai(1) + tirai(-1) + rumbai;
  const muka = K([[-35, -38, 1], [-14, -45], [0, -41], [14, -45], [35, -38, 1], [38, -6], [25, 27], [0, 43], [-25, 27], [-38, -6]]);
  const senang = s(muka, PUTIH) + s('M-27 -9C-22 -21 -12 -21 -7 -9C-13 -15 -21 -15 -27 -9ZM27 -9C22 -21 12 -21 7 -9C13 -15 21 -15 27 -9Z', '#3a1024') + s('M-21 9C-12 15 12 15 21 9C18 27 8 32 0 32C-8 32 -18 27 -21 9Z', '#3a1024') + s('M-12 25C-6 20 6 20 12 25C8 30 4 32 0 32C-4 32 -8 30 -12 25Z', '#d8705f') + E(-25, 4, 5.5, 3.6, '#eeb0ab', 0, ' stroke="none"') + E(25, 4, 5.5, 3.6, '#eeb0ab', 0, ' stroke="none"') + garis('M-28 -24C-22 -30 -12 -30 -7 -24M28 -24C22 -30 12 -30 7 -24') + permata(0, -30, 5, 8, ['#f7cf6b', '#f0b85a', '#c9853a']);
  const sedih = s(muka, '#8fa9d6') + s('M-27 -12C-22 -4 -12 -4 -7 -10C-10 -2 -24 1 -27 -12ZM27 -12C22 -4 12 -4 7 -10C10 -2 24 1 27 -12Z', '#24305e') + s('M-16 26C-12 12 12 12 16 26C10 19 -10 19 -16 26Z', '#24305e') + garis('M-28 -18C-22 -24 -14 -28 -8 -30M28 -18C22 -24 14 -28 8 -30') + s('M20 4C24 10 25 13 25 15A5 5 0 0 1 15 15C15 13 16 10 20 4Z', '#d5e6f6') + permata(0, -32, 5, 8, ['#d5e6f6', '#a9c4e8', '#5a78b4']);
  const angka = (x, y, n, c) => C(x, y, 13, c) + C(x, y, 9.4, 'none', ` stroke-width="${W * .7}"`) + (n ? garis(`M${x - 3} ${y - 3}L${x + .5} ${y - 6}V${y + 6}M${x - 3.5} ${y + 6}H${x + 4.5}`, 3, '#3a1024') : garis(`M${x} ${y - 6}C${x + 5} ${y - 6} ${x + 5} ${y + 6} ${x} ${y + 6}C${x - 5} ${y + 6} ${x - 5} ${y - 6} ${x} ${y - 6}Z`, 3, '#24305e'));
  const pita = selendang([[-44, 20], [-70, 30], [-84, 50], [-106, 58], [-108, 78], [-94, 88]], 9, '#f0b85a') + selendang([[56, -6], [82, 0], [92, 22], [110, 34], [108, 54], [96, 62]], 9, '#8fa9d6');
  return tepi(luar, '#7c2440') + garis(simBuka([[0, -97, 1], [20, -86], [56, -95], [82, -84, 1], [77, -58], [84, -20], [79, 28], [90, 65, 1]]), W * .7) + jendela(jd, pandang, '#34101f', KREM) + pita + di(32, -8, 15, .98, sedih) + di(-22, 20, -11, 1.14, senang) + s(K([[-78, 82, 1], [-40, 74], [0, 82], [40, 74], [78, 82, 1], [66, 98], [36, 94], [0, 106], [-36, 94], [-66, 98]]), '#a8374c') + garis('M-62 88C-40 82 -20 86 0 94C20 86 40 82 62 88', W * .7) + angka(-46, 88, 1, '#f7cf6b') + angka(46, 88, 0, '#a9c4e8') + bunga(0, 93, 15, 5, PUTIH, '#f0b85a');
};

// Linear regression: teropong, garis pandangnya garis regresi
P.garis = () => {
  const kubah = 'M-94 42V4A94 94 0 0 1 94 4V42Z', jd = 'M-76 36V4A76 76 0 0 1 76 4V36Z', g1 = x => 22 - x * .62;
  const B = [[-52, -16, 5], [-28, -26, 6], [-6, -12, 5], [10, -30, 5], [16, 20, 6], [30, 26, 5], [36, -14, 5], [52, 32, 4]];
  const pandang = sinar(58, -14, 190, 12, '#1b2c66') + garis(`M-90 ${g1(-90)}L90 ${g1(90)}`, 3, '#f7cf6b') + garis(B.map(([x, d]) => `M${x} ${f(g1(x))}V${f(g1(x) + d * 1.5)}`).join(''), W * .8, '#8fb4e0', ' stroke-dasharray="2 3"') + B.map(([x, d, r]) => bintang(x, g1(x) + d * 1.5, r + 2, PUTIH, .3)).join('') + titik([[-64, -14], [-20, -58], [8, -64], [-48, -40], [66, 20], [58, -52]], '#8fb4e0');
  const target = s('M58 -44Q61 -19 82 -14Q61 -9 58 16Q55 -9 34 -14Q55 -19 58 -44Z', '#fbeeb4') + bintang(58, -14, 8, '#f0b85a', .3);
  const teropong = di(-44, 44, -31.8, .92, kotak(-62, -9, 22, 18, 3, '#d8705f') + kotak(-44, -13, 30, 26, 3, KREM) + kotak(-16, -17, 50, 34, 3, PUTIH) + kotak(-18, -19, 8, 38, 2, '#4f86c6') + kotak(30, -21, 14, 42, 3, '#4f86c6') + E(44, 0, 6, 21, '#cfe4f5') + garis('M-6 -17V17M20 -17V17M-34 -13V13', W * .7) + kotak(-8, -28, 34, 8, 3, '#d8705f') + garis('M0 -20V-17M18 -20V-17'));
  const kaki = tali('M-38 54L-64 92M-38 54L-36 94M-38 54L-8 92', 5, '#8a5a34', 'round') + C(-38, 54, 9, '#f0b85a') + C(-38, 54, 3.4, '#8a5a34');
  let mistar = kotak(-112, 92, 224, 20, 3, KREM); for (let i = 1; i < 28; i++) mistar += garis(`M${-112 + i * 8} 92V${i % 5 ? 98 : 104}`, W * .7);
  const dinding = kotak(-88, 58, 176, 36, 0, '#3f6fb4') + garis('M-88 70H88M-88 82H88M-70 58V70M-30 58V70M10 58V70M50 58V70M-50 70V82M-10 70V82M30 70V82M70 70V82M-70 82V94M-30 82V94M10 82V94M50 82V94', W * .7);
  return tepi(kubah, '#2b4c8c') + garis('M-86 42V6A86 86 0 0 1 86 6V42M0 -90V-82M-46 -78L-41 -71M46 -78L41 -71M-80 -42L-73 -38M80 -42L73 -38', W * .8) + jendela(jd, pandang, '#101c48', KREM) + dinding + kotak(-104, 42, 208, 16, 3, '#1d3a72') + paku(0, 0, 0, 1, 0) + titik([-92, -66, 66, 92].map(x => [x, 50, 2.6])) + target + kaki + teropong + mistar + awan(74, 86, .76, '#cfe4f5') + awan(-86, 86, .58, '#e8f2fb') + garis('M0 -94V-115') + s('M0 -115L22 -108L0 -101Z', '#d8705f');
};

// Simulation: jam pasir
P.pasir = () => {
  const luar = sim([[0, -116, 1], [14, -100], [44, -106], [68, -96], [76, -76], [66, -58], [82, -34], [100, 0, 1], [82, 34], [66, 58], [76, 76], [68, 96], [44, 106], [14, 100], [0, 116, 1]]);
  const kaca = 'M-31 -74C-36 -40 -24 -16 -4 -2V4C-24 18 -36 42 -31 76H31C36 42 24 18 4 4V-2C24 -16 36 -40 31 -74Z';
  const dalam = polos('M-40 -80H40V80H-40Z', '#e4eef2') + s(K([[-44, -46, 1], [-16, -40], [0, -34], [16, -42], [44, -48, 1], [30, -10], [0, 4, 1], [-30, -10]]), '#f0b85a') + s('M-1.500 0H1.500V50H-1.500Z', '#f0b85a', ' stroke="none"') + s(K([[-40, 80, 1], [-31, 72], [-22, 54], [-12, 36], [-2, 54], [6, 72], [16, 80, 1]]), '#d8705f') + s(K([[-10, 80, 1], [0, 73], [8, 62], [16, 51], [24, 62], [31, 73], [40, 80, 1]]), '#f7cf6b') + titik([[-14, 24, 1.3], [6, 28, 1.3], [-6, 32, 1.2], [12, 38, 1.2], [-18, 34, 1.1]], '#c9853a');
  const tiang = x => tali(`M${x} -78V80`, 5, KREM) + C(x, 0, 5.5, '#d8705f') + C(x, -40, 4, '#f0b85a') + C(x, 40, 4, '#f0b85a');
  const tutup = (y, k) => kotak(-52, y, 104, 13, 5, '#c9853a') + kotak(-44, y + k * 11, 88, 9, 4, '#f0b85a');
  const pita = selendang([[-50, 42], [-76, 34], [-94, 46], [-110, 40], [-112, 22], [-100, 14]], 10, '#e58fae') + selendang([[50, -34], [76, -40], [94, -26], [110, -34], [111, -52], [98, -60]], 10, '#e58fae');
  const depan = s(K([[-66, 34, 1], [-30, 34], [0, 12], [30, -12], [64, -36, 1], [66, -22, 1], [34, 2], [4, 26], [-26, 48], [-62, 48, 1]]), '#e58fae') + garis('M-56 41C-28 42 -6 26 16 8C32 -6 46 -20 60 -28', W * .7);
  return tepi(luar, '#7c2440') + [[-56, -84, 1], [56, -84, -1], [-56, 84, -1], [56, 84, 1]].map(([x, y, k]) => ikal(x, y, 15, k, '#a8374c', y < 0 ? 90 : -90)).join('') + jendela(bulat(0, 0, 70), sinar(0, 0, 110, 20, '#511a33') + [[-52, -20, 7], [50, 26, 7], [-48, 28, 4], [50, -36, 4]].map(a => bintang(...a)).join(''), '#34101f', KREM) + pita + tiang(-42) + tiang(42) + s(kaca, '#e4eef2') + potong(kaca, dalam) + garis(kaca) + garis('M-24 -66C-27 -48 -22 -32 -14 -22', W * .9, '#fbf8f1') + tutup(-90, 1) + tutup(76, -1).replace('y="65"', 'y="67"') + bunga(-74, 74, 17, 5, PUTIH, '#f0b85a', 12) + daun(-62, 88, 32, 9, 24, '#5fa36a') + daun(-86, 84, 28, 8, 128, '#4f9a5b') + bunga(76, -72, 14, 5, PUTIH, '#f0b85a', 30) + permata(-94, 0, 5, 8, ['#f6c9d6', '#e58fae', '#a8374c'], 90) + permata(94, 0, 5, 8, ['#f6c9d6', '#e58fae', '#a8374c'], 90);
};

// Statistics in R: rak library(), 11 buku untuk 11 topik, tingginya membentuk kurva normal
P.pustaka = () => {
  const warna = ['#5a8bd0', '#f2c56a', '#3fa59c', '#d8705f', '#f3ead6', '#e6a63c', '#5a8bd0', '#3fa59c', '#f3ead6', '#d8705f', '#f2c56a'], l = 12.6, dasar = 50;
  const tinggi = i => 26 + 76 * Math.exp(-((i - 5) ** 2) / 9);
  const buku = warna.map((c, i) => { const x = (i - 5.5) * l, h = tinggi(i), y = dasar - h; return kotak(x, y, l, h, 2, c) + garis(`M${f(x + 1)} ${f(y + 8)}h${l - 2}M${f(x + 1)} ${dasar - 7}h${l - 2}`, W * .8); }).join('');
  const kurva = K([[-88, 20], ...warna.map((_, i) => [(i - 5) * l, dasar - tinggi(i) - 11]), [88, 20]], false);
  const luar = sim([[0, -114, 1], [30, -98], [74, -84], [98, -46], [104, 4], [92, 52], [60, 88], [0, 108, 1]]), dalam = sim([[0, -92, 1], [28, -80], [62, -68], [80, -38], [85, 2], [76, 44], [50, 72], [0, 88, 1]]);
  const pandang = polos('M-100 -100H100V100H-100Z', '#1d4f63') + sinar(0, 50, 170, 13, '#2a6b80', -180, 0) + [[-52, -40, 7], [54, -36, 6], [-66, -10, 5], [66, -8, 5]].map(a => bintang(...a, KREM)).join('');
  const rak = kotak(-98, 50, 196, 13, 4, '#c98a4b') + s('M-78 63H-60V70C-60 80 -70 84 -78 84Z', '#8f5a2c') + s('M78 63H60V70C60 80 70 84 78 84Z', '#8f5a2c');
  const plakat = s('M-31 57H31L37 78L31 99H-31L-37 78Z', '#f0b85a') + s('M-13 92V64H3C17 64 17 81 4 82L15 92H5L-4 82V92ZM-4 71V76H2C6 76 6 71 2 71Z', '#1d4f63', ' fill-rule="evenodd"');
  const tanaman = daun(84, 30, 30, 9, -128, '#3f8f63') + daun(86, 30, 28, 9, -46, '#3f8f63') + daun(85, 30, 40, 10, -88, '#5fae7a') + s('M72 30H98L93 50H77Z', '#d8705f') + kotak(69, 27, 32, 7, 2, '#e8907c');
  return tepi(luar, '#2f7f86') + garis(sim([[0, -103, 1], [29, -89], [68, -76], [89, -42], [94, 3], [84, 48], [55, 80], [0, 98, 1]]), W * .7) + jendela(dalam, pandang, '#1d4f63', KREM) + garis(kurva, 3.4, '#f7cf6b') + buku + rak + tanaman + plakat;
};

// Pengenal aktivitas: sensor HP menangkap langkah sepatu
P.langkah = () => {
  const gel = 'M-40 -8H-26L-18 -28L-7 16L4 -34L14 8L21 -8H40';
  const hp = di(-6, -22, -10, 1, kotak(-42, -72, 84, 142, 14, '#f3ead6') + kotak(-34, -60, 68, 116, 7, '#2b2360') + garis('M-9 -66H9', 3) + garis('M-34 -34H34M-34 18H34', W * .6) + C(0, -46, 5.5, '#f7cf6b') + garis(gel.replace('M-40', 'M-33').replace('H40', 'H33'), 4.4, '#7fe0c8'));
  const sepatu = di(16, 58, -8, 1.18, s(K([[-54, -34, 1], [-22, -38, 1], [-8, -20], [22, -8], [50, 0], [60, 16], [58, 24, 1], [-54, 24, 1], [-58, -6]]), '#e8776a') + s(K([[22, -8, 1], [46, -2], [60, 14], [59, 22, 1], [30, 22, 1], [20, 8]]), PUTIH) + s('M-54 -34L-22 -38L-26 -24L-55 -20Z', PUTIH) + s(K([[-46, 22, 1], [-34, 2], [-14, 0], [-2, 22, 1]]), '#f7cf6b') + kotak(-60, 21, 122, 13, 6, PUTIH) + garis('M-42 29H46', W * .8) + garis('M-12 -22L2 -30M0 -15L13 -23M12 -9L24 -17', 4.2, PUTIH));
  const gerak = garis('M-100 40H-70M-108 56H-72M-98 72H-70', 5, '#7fe0c8');
  return tepi(roda(99, 111, 18), '#5a4596') + C(0, 0, 93, '#6f58b4') + paku(0, 0, 87, 30, 1.6) + jendela(bulat(0, 0, 78), sinar(0, -10, 150, 16, '#4a3a92') + [[-56, -36, 6], [-60, 6, 5], [58, 12, 5]].map(a => bintang(...a, KREM)).join(''), '#3a2d7c', KREM) + hp + gerak + sepatu;
};

module.exports = P;
