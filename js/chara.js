// Dara dan robotnya. Pose: sit (beranda), wave (kontak), walk (jejak)
{
  const S = window.SHP, { f, el, U, taper, W } = S;
  const C = {
    hairL: '#1c0f13', hairD: '#2a171c', hair: '#3a2427', hairM: '#573740', hairT: '#6b4652',
    skin: '#ffeadf', skinS: '#f7cfc3', skinL: '#d98c84', blush: '#ff9db8',
    lid: '#27142c', lash2: '#a35c7e', irisD: '#3a1e78', iris: '#7653ec', irisM: '#a780f6', irisL: '#f5a6ea', pupil: '#220f4d',
    ear: '#ffd3ea', earP: '#ff94c8', earL: '#c9609f',
    jac: '#fdfcff', jacS: '#dcd6f7', jacL: '#7f75cf', trim: '#a8ddf7', trimS: '#7fc3ea', trimL: '#4f95c8', inner: '#2f2a6e',
    skirt: '#443da0', skirtD: '#2f2a7c', skirtL: '#201b5c', hem: '#a99ff2', boot: '#ffffff', lime: '#e8f957', limeL: '#93aa1c', sole: '#c9c0fb',
    gogF: '#ffffff', gogL: '#6f61c6', lens: '#3a2d97', lensL: '#8fa3ff', strap: '#8b7bea', strapD: '#6a59cf', strapL: '#43349e',
    pink: '#ff9dc9', pinkD: '#f06ba8', pinkL: '#b84f86', star: '#ffe066', starL: '#cf9420'
  };
  let N = 0;
  const cap2 = (a, b, w) => el.p(taper([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], W.blunt(w, 14), 4)) + el.c(a[0], a[1], w / 2) + el.c(b[0], b[1], w / 2);

  function eye(cx, cy, o, k, kedip) {
    const spike = (x0, y0, x1, y1, w) => `<path d="${taper([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - 1], [x1, y1]], W.lock(w, .9), 3)}" fill="${C.lid}"/>`;
    if (kedip) return `<g class="eye"><g transform="translate(${cx} ${cy}) scale(${o} 1)"><path d="${taper([[-31, 15], [-21, -1], [0, -10], [20, -5], [31, 5], [40, 16]], t => 10.6 * Math.pow(Math.sin(Math.PI * Math.min(1, .06 + t * .94)), .72), 6)}" fill="${C.lid}"/>${spike(25, -1, 45, -5, 6.4)}${spike(16, -7, 32, -18, 5.6)}</g></g>`;
    const E = 'M-27 2C-26 -22 2 -30 20 -24C28 -20 31 -10 30 0C30 22 16 36 0 36C-16 36 -28 22 -27 2Z', cid = 'ec' + k + (o > 0 ? 'r' : 'l');
    const lid = taper([[-29, 7], [-23, -14], [-5, -26], [15, -26], [30, -17], [43, -5]], t => 10.4 * Math.pow(Math.sin(Math.PI * (.07 + t * .93)), .72), 6);
    return `<g class="eye"><g transform="translate(${cx} ${cy}) scale(${o} 1)">
      <clipPath id="${cid}"><path d="${E}"/></clipPath><path d="${E}" fill="#fff"/>
      <g clip-path="url(#${cid})">
        <ellipse cx="1" cy="8" rx="23" ry="28" fill="${C.irisD}"/><ellipse cx="1" cy="11" rx="19.5" ry="23.5" fill="${C.iris}"/>
        <ellipse cx="1" cy="18" rx="17" ry="13" fill="${C.irisM}"/><ellipse cx="1" cy="25" rx="13.5" ry="8.5" fill="${C.irisL}"/>
        <ellipse cx="1" cy="7" rx="9" ry="12" fill="${C.pupil}"/><path d="M-30 -34H34V-6C20 -14 -10 -14 -30 2Z" fill="${C.irisD}" opacity=".5"/>
      </g>
      <path d="M-27 4C-28 22 -16 36 0 36C16 36 30 22 30 2" fill="none" stroke="#e7c2cf" stroke-width="1.6"/>
      <ellipse cx="-9" cy="-3" rx="7" ry="8.6" fill="#fff" transform="rotate(-16 -9 -3)"/><circle cx="10" cy="20" r="3.3" fill="#fff"/><circle cx="-5" cy="25" r="1.7" fill="#fff" opacity=".85"/>
      <path d="${S.star4(12, -6, 6.5)}" fill="#fff"/>
      <path d="${lid}" fill="${C.lid}"/>${spike(27, -18, 46, -22, 6.4)}${spike(17, -25, 34, -37, 6)}${spike(5, -28, 13, -38, 4)}
      <path d="${taper([[10, 35], [20, 31], [27, 23]], W.lens(3.4), 4)}" fill="${C.lash2}"/></g></g>`;
  }

  // tangan
  const TGN = {
    genggam: { s: '<path d="M-12 -7C-17 2 -16 17 -3 19.5C9 21 17 13 15.5 2C15 -3 13.500 -6 11 -8Z"/>'.replace('13.500', '13.5'), d: 'M-7.5 12V18M.5 13.500V19.5'.replace('13.500', '13.5') },
    buka: { s: el.e(0, 9, 14, 13.5) + [[-10, 13, -17.5, 25], [-3.8, 17, -6.6, 32], [4, 17, 6.6, 32], [10.4, 13, 17.5, 25]].map(([a, b, c, d]) => cap2([a, b], [c, d], 9.8)).join('') + cap2([10, 6], [23, 7.5], 9.4), d: 'M-7 7Q0 12.5 7.6 8' }
  };
  const tangan = ([x, y, rot, jenis, sx = 1]) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sx} 1)">${U(TGN[jenis].s, C.skin, C.skinL, 2.6)}<path d="${TGN[jenis].d}" fill="none" stroke="${C.skinL}" stroke-width="1.9" stroke-linecap="round" opacity=".8"/></g>`;
  const tanganSil = ([x, y, rot, jenis, sx = 1]) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sx} 1)">${TGN[jenis].s}</g>`;
  const mir = p => p.map(([x, y]) => [420 - x, y]);

  // L/R = lengan: t tulang, g tangan [x, y, putaran, jenis, cermin]; kaki = [tulang, putaran sepatu, skala]
  const LS = [[173, 320], [156, 338], [154, 363], [174, 382]];
  const POSE = {
    sit: {
      miring: -3, L: { t: LS, g: [180, 387, -58, 'genggam', -1], dl: 1 }, R: { t: mir(LS), g: [240, 387, 58, 'genggam', 1], dl: 1 },
      kaki: [[[[180, 418], [180, 446], [184, 472]], 4, .88], [[[240, 418], [240, 446], [236, 472]], -4, .88]]
    },
    wave: {
      miring: -5, L: { t: [[171, 322], [155, 335], [138, 330], [127, 309]], g: [122, 300, 166, 'buka', -1], dl: 0 }, R: { t: [[247, 320], [265, 338], [268, 361], [252, 377]], g: [247, 380, 70, 'genggam', 1], dl: 1 },
      kaki: [[[[191, 400], [189, 432], [190, 464]], 3, .9], [[[236, 398], [230, 416], [227, 433], [231, 449], [238, 462]], -4, .9]]
    },
    walk: {
      miring: 3, L: { t: [[173, 320], [153, 337], [149, 358], [164, 372]], g: [172, 379, -56, 'genggam', -1], dl: 1 }, R: { t: [[246, 320], [265, 331], [280, 346], [289, 362]], g: [294, 372, -24, 'genggam', 1], belakang: true },
      kaki: [[[[189, 400], [186, 432], [186, 464]], 4, .96], [[[231, 400], [234, 428], [234, 450]], -5, .86]]
    }
  };

  // bagian yang bergerak dapat lembar sendiri, biar avatarnya tidak digambar ulang terus
  function lembar(svg, kelas) {
    const buka = svg.slice(0, svg.indexOf('>') + 1), isi = svg.slice(buka.length, svg.lastIndexOf('</svg>')), re = /<(\/?)g\b[^>]*>/g;
    const lain = buka.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"'), out = [], terbuka = [];
    let mulai = 0, awal = '', m;
    const tutup = n => '</g>'.repeat(n), simpan = (s, k) => { if (s.replace(/<\/?g\b[^>]*>|\s/g, '')) out.push((out.length ? lain : buka).replace('class="', k ? `class="gerak ${k} ` : 'class="') + s + '</svg>'); };
    while ((m = re.exec(isi))) {
      const k = !m[1] && kelas.find(c => new RegExp(`class="[^"]*\\b${c}\\b`).test(m[0]));
      if (m[1]) { terbuka.pop(); continue; }
      if (!k) { terbuka.push(m[0]); continue; }
      simpan(awal + isi.slice(mulai, m.index) + tutup(terbuka.length));
      const a = re.lastIndex; let n = 1, t;                         // cari </g> pasangannya
      while (n && (t = re.exec(isi))) n += t[1] ? -1 : 1;
      awal = terbuka.join(''); mulai = re.lastIndex;
      simpan(awal + '<g>' + isi.slice(a, mulai) + tutup(terbuka.length), k);
    }
    simpan(awal + isi.slice(mulai));
    return `<span class="lembar">${out.join('')}</span>`;
  }

  function dara(o = {}) {
    if (o.lembar) return lembar(dara(Object.assign({}, o, { lembar: 0 })), o.pose === 'walk' ? ['kk0', 'kk1'] : ['lambai']);
    const pose = o.pose || 'sit', k = ++N, I = n => 'd' + n + k, sit = pose === 'sit', wave = pose === 'wave', P = POSE[pose];
    // rambut. helai = [tulang, lebar, lebar pangkal, lancip ujung]
    const hl = (w, a = .5, e = 1.3) => t => w * (t < .36 ? a + (1 - a) * Math.sin(Math.PI / 2 * t / .36) : Math.pow(Math.cos(Math.PI / 2 * (t - .36) / .64), e));
    const bentuk = ([p, w, a, e]) => el.p(taper(p, hl(w, a, e), 4));
    const garisH = (h, lw = 3) => { const [p, w, a, e] = h, q = p[p.length - 1], o = p[p.length - 2], d = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1, x = lw * 2.2, { tot } = S.rails(p, 1, 4), hh = hl(w, a, e);
      return el.p(taper(p.slice(0, -1).concat([[q[0] + (q[0] - o[0]) / d * x, q[1] + (q[1] - o[1]) / d * x]]), t => { const s = t * (tot + x); return hh(Math.min(1, s / tot)) + 2 * lw * Math.pow(Math.min(1, (tot + x - s) / (x * 2.6)), .8); }, 4)); };
    const gumpal = (dasar, helai, c, lw = 3) => `<g fill="${C.hairL}" stroke="${C.hairL}" stroke-width="${lw * 2}" stroke-linejoin="round">${dasar}</g>${S.fill(helai.map(h => garisH(h, lw)).join(''), C.hairL)}${S.fill(dasar + helai.map(bentuk).join(''), c)}`;
    const halus = (r, lw) => r.length < 3 ? '' : el.p(taper(r, t => .3 + lw * Math.pow(Math.sin(Math.PI * Math.pow(t, .8)), .9), 2));
    const tepi = ([p, w, a, e], sisi, dari = .4, sampai = .97, lw = 3) => halus(S.rails(p, hl(w, a, e), 4)[sisi].filter(q => q[2] >= dari && q[2] <= sampai).map(q => [q[0], q[1]]), lw);
    // k = -1 tepi kiri .. 1 tepi kanan
    const alur = ([p, w, a, e], k, dari, sampai, lw) => { const { A, B } = S.rails(p, hl(w, a, e), 4); return halus(A.map((q, i) => [q[0] * (1 - k) / 2 + B[i][0] * (1 + k) / 2, q[1] * (1 - k) / 2 + B[i][1] * (1 + k) / 2, q[2]]).filter(q => q[2] >= dari && q[2] <= sampai).map(q => [q[0], q[1]]), lw); };
    const YB = sit ? [-44, -30, -20, -6] : [0, 0, 0, 0], turun = ([p, ...r], j) => [p.map(([x, y], i) => [x, y + YB[j % 4] * Math.pow(i / (p.length - 1), 1.4)]), ...r];
    // sisi kanan = cermin sisi kiri, g = geseran kecil
    const cermin = (H, g) => H.map(([p, ...r], j) => [p.map(([x, y], i) => { const k = Math.pow(i / (p.length - 1), 2); return [420 - x + g[j][0] * k, y + g[j][1] * k]; }), ...r]);
    // bagian panjang, dari yang paling bawah
    const HK = [
      [[[150, 250], [124, 340], [111, 404], [115, 446], [136, 468], [166, 476]], 62, .8, 1.1],
      [[[140, 250], [117, 340], [104, 404], [88, 436], [54, 452]], 46, .8, 1.15],
      [[[132, 250], [112, 314], [104, 358], [87, 391], [57, 407], [24, 396]], 57, .8, 1.1],
      [[[122, 250], [107, 294], [100, 323], [86, 344], [63, 355], [35, 352]], 33, .8, 1.1]
    ];
    const HB = HK.concat(cermin(HK, [[-4, 2], [4, 6], [-2, -5], [2, 8]])).map(turun);
    // di ikon, helai luar dirapatkan biar tidak kepotong
    if (o.ikon) HB.forEach((h, i) => { if (i % 4 > 1) h[0] = h[0].map(([x, y]) => [x + (i > 3 ? -1 : 1) * Math.min(30, Math.max(0, (y - 140) * .5)), y]); });
    // rambut dalam
    const dalam = sit ? el.r(131, 200, 158, 200, 16) : el.p('M136 220L284 220C298 310 306 392 303 430C300 456 284 468 256 474C240 463 226 459 210 459C194 459 180 463 164 474C136 468 120 456 117 430C114 392 122 310 136 220Z');
    const alirD = sit ? '' : [[[152, 330], [149, 380], [158, 446]], [[268, 330], [271, 380], [262, 446]], [[207, 384], [205, 412], [208, 446]]].map((p, i) => el.p(taper(p, t => (i > 1 ? 2.6 : 3.6) * Math.pow(Math.sin(Math.PI * t), .8), 6))).join('');
    const dasarB = el.c(210, 178, 122) + dalam, backAll = dasarB + HB.map(bentuk).join('');
    const kiri = i => i < 4 ? 1 : -1;
    const helaiB = c => HB.map((h, i) => S.fill(bentuk(h), c) + S.fill(alur(h, .3 * kiri(i), .3, .92, 4) + alur(h, -.42 * kiri(i), .42, .86, 2.8), C.hairM, ' opacity=".7"') + S.fill(tepi(h, i < 4 ? 'B' : 'A', .34, .97, 3), C.hairL, ' opacity=".85"')).join('');
    const cap = 'M210 50C284 50 338 104 341 178C342 204 342 226 340 246L322 250C324 224 316 192 300 170L280 146L140 146L120 170C104 192 96 224 98 250L80 246C78 226 78 204 79 178C82 104 136 50 210 50Z';
    // lapisan atas, tiga undakan
    const JK = [
      [[[106, 166], [78, 214], [74, 268], [96, 314], [148, 341]], 48, .5, 1.1],
      [[[110, 166], [94, 214], [93, 262], [111, 298], [156, 317]], 38, .6, 1.1],
      [[[112, 150], [100, 200], [100, 246], [118, 276], [162, 291]], 30, .7, 1.1]
    ];
    const J = JK.concat(cermin(JK, [[-2, -4], [2, 3], [-1, -2]]));
    // poni
    const PN = [
      [[[214, 82], [166, 100], [134, 138], [116, 180], [104, 232]], 50, .6, 1.2],
      [[[222, 82], [264, 98], [292, 136], [306, 178], [316, 230]], 48, .6, 1.2],
      [[[216, 84], [188, 108], [168, 138], [150, 164], [122, 190]], 40, .6, 1.2],
      [[[222, 84], [251, 112], [268, 144], [283, 168], [306, 188]], 40, .6, 1.2],
      [[[214, 84], [206, 122], [202, 154], [192, 180], [172, 196]], 30, .6, 1.25],
      [[[220, 84], [227, 122], [225, 158], [215, 190], [194, 214]], 32, .6, 1.3],
      [[[224, 84], [237, 122], [240, 156], [234, 182], [216, 206]], 20, .6, 1.2]
    ];
    const atasP = el.p('M210 58C264 58 304 92 308 136L284 146L136 146L112 136C116 92 156 58 210 58Z'), bangs = atasP + PN.map(bentuk).join('');
    const juntai = el.p(cap) + J.map(bentuk).join('');
    const front = juntai + bangs;
    const parts = PN.map((h, i) => tepi(h, [0, 2, 4, 5, 6].includes(i) ? 'B' : 'A', .45, .97, 2.6)).join('');
    const belah = [[[213, 51], [190, 54], [166, 66]], [[222, 51], [246, 54], [268, 67]]].map(p => halus(p, 3.4)).join('');
    const alir = PN.map((h, i) => i > 5 ? '' : alur(h, [.2, -.2, .1, -.1, .1, -.1][i], .52, .93, 3)).join('');
    // kilau rambut
    const arcY = x => 300 - Math.sqrt(150 * 150 - (x - 212) * (x - 212)), flow = x => x < 221 ? (x < 196 ? [-.77, .64] : [-.56, .83]) : (x < 258 ? [.06, 1] : [.24, .97]), VAR = [1, .72, 1.12, .86, 1.04, .66, .98, 1.15, .78, .94, 1.08, .7, 1];
    const lens = (x0, x1, step, Lmax, v0) => { let s = ''; const n = Math.round((x1 - x0) / step); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, u = i / n, y = arcY(x) + 4, [fx, fy] = flow(x), L = (6 + Lmax * Math.pow(Math.sin(Math.PI * (.08 + .84 * u)), .9)) * VAR[(i + v0) % VAR.length]; s += el.p(S.leaf(x - fx * L * .42, y - fy * L * .42, x + fx * L * .58, y + fy * L * .58, 5.4, 0)); } return s; };
    const ring = lens(128, 214, 7.6, 14, 0) + lens(229, 298, 7.6, 13, 5);
    const ringSoft = el.p(taper([128, 150, 172, 194, 214].map(x => [x, arcY(x) + 4]), W.soft(15, .3), 4)) + el.p(taper([229, 252, 276, 298].map(x => [x, arcY(x) + 4]), W.soft(14, .3), 4));
    const glint = [[150, 166], [236, 250]].map(([x0, x1]) => { const arc = []; for (let x = x0; x <= x1 + .1; x += (x1 - x0) / 4) arc.push([x, arcY(x) - 1]); return el.p(taper(arc, W.lens(2.4, .7), 4)); }).join('');
    const kilauJ = j => [J[j], J[j + 3]].map((h, i) => alur(h, i ? .3 : -.3, .34, .86, 4.6)).join('');

    // badan
    const body = 'M192 293C180 296 172 306 169 324C166 344 163 360 155 378Q210 393 265 378C257 360 254 344 251 324C248 306 240 296 228 293Z';
    const hx = sit ? [118, 145, 172, 198, 222, 248, 275, 302] : [134, 156, 178, 199.5, 220.5, 242, 264, 286], hy = x => sit ? 436 - Math.pow((x - 210) / 92, 2) * 17 : 419 - Math.pow((x - 210) / 76, 2) * 10, wx = i => 160 + i * 100 / 7, wy = 374;
    let skirt = `M160 ${wy}` + (sit ? `C140 384 122 400 118 ${f(hy(118))}` : `C152 390 142 404 ${hx[0]} ${f(hy(hx[0]))}`);
    for (let i = 1; i < 8; i++) skirt += `Q${f((hx[i - 1] + hx[i]) / 2)} ${f(hy((hx[i - 1] + hx[i]) / 2) + 7)} ${hx[i]} ${f(hy(hx[i]))}`;
    skirt += sit ? `C298 400 280 384 260 ${wy}Z` : `C278 404 268 390 260 ${wy}Z`;
    const lipat = [1, 2, 3, 4, 5, 6].map(i => { const s = i < 4 ? 1 : -1, lb = sit ? 12 : 9; return `<path d="M${f(wx(i))} ${wy + 8}Q${f((wx(i) + hx[i]) / 2 + (hx[i] - wx(i)) * .2)} ${f((wy + hy(hx[i])) / 2)} ${hx[i]} ${f(hy(hx[i]) + 2)}L${hx[i] - s * lb} ${f(hy(hx[i]) + 6)}Q${f((wx(i) + hx[i]) / 2 - s * lb * .7)} ${f((wy + hy(hx[i])) / 2 + 6)} ${f(wx(i))} ${wy + 8}Z"/>`; }).join('');
    let hem = ''; for (let i = 0; i < 8; i++) hem += i ? `Q${f((hx[i - 1] + hx[i]) / 2)} ${f(hy((hx[i - 1] + hx[i]) / 2) - 1)} ${hx[i]} ${f(hy(hx[i]) - 8)}` : `M${hx[0]} ${f(hy(hx[0]) - 8)}`;
    // kaki
    const btS = '<path d="M-15 -4L15 -4L16 12C22 15 25 21 25 28C25 34 20 37 13 37L-13 37C-20 37 -25 34 -25 28C-25 21 -22 15 -16 12Z"/>';
    const btT = ([p, r, s]) => { const [x, y] = p[p.length - 1]; return `translate(${x} ${y}) rotate(${r}) scale(${s})`; };
    const lebarK = s => t => s / .9 * (40 - 15 * Math.pow(t, .8) + 2.4 * Math.sin(Math.PI * Math.max(0, (t - .45) / .55)));
    const kakiS = q => el.p(taper(q[0], lebarK(q[2]), 7)), sepatuS = q => `<g transform="${btT(q)}">${btS}</g>`;
    const sepatu = q => `<g transform="${btT(q)}">${U(btS, C.boot, C.jacL, 3)}<path d="M-25 27C-25 34 -20 37 -13 37L13 37C20 37 25 34 25 27C16 30.5 -16 30.5 -25 27Z" fill="${C.sole}"/><path d="M-13 17Q0 11 13 17" fill="none" stroke="${C.jacS}" stroke-width="3" stroke-linecap="round"/><ellipse cx="-11" cy="21" rx="5" ry="3" fill="#fff"/>${U(el.r(-19, -10, 38, 13, 6.5), C.lime, C.limeL, 2.2)}<path d="M-12 -6H4" stroke="#fbffd0" stroke-width="2.6" stroke-linecap="round"/></g>`;
    // lengan
    const TB = 33, tulang = l => S.open(l.t), sapu = (l, c, w) => `<path d="${tulang(l)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const ujung = l => { const n = l.t.length, s = S.sample(l.t, 12), p = s[s.length - 3], q = l.t[n - 1]; return [q, Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI]; };
    const isiLengan = l => {
      const [q, rot] = ujung(l), kiri = l.t[0][0] < 210, r = `transform="rotate(${f(rot)} ${q[0]} ${q[1]})"`, sk = kiri ? 1 : -1, px = q[0] + 8.7 * sk, py = q[1] - 18;
      const teduh = S.sample(l.t, 8).map(([x, y]) => [x + (kiri ? 1.5 : -1.5), y + 7]).slice(3, -1);
      return `<path d="${S.open(teduh)}" fill="none" stroke="${C.jacS}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>` + sapu(l, C.jac, 0).replace('stroke-width="0"', 'stroke-width="17"').replace(tulang(l), S.open(S.sample(l.t, 8).map(([x, y]) => [x - (kiri ? 1 : -1), y - 5]))) + (l.dl ? `<path d="${taper([[px - 13 * sk, py - 23], [px - 11 * sk, py - 11], [px - 1.5 * sk, py - 1]], t => .4 + 2.8 * Math.min(1, t * 1.4), 6)}" fill="${C.jacL}"/>` : '')
        + U(el.r(q[0] - 6, q[1] - 19, 12.5, 38, 6).replace('/>', ` ${r}/>`), C.jac, C.jacL, 2.6) + `<path d="M${q[0]} ${q[1] - 13}V${q[1] + 13}" stroke="${C.trim}" stroke-width="4.4" stroke-linecap="round" ${r}/>`;
    };
    const lengan = l => tangan(l.g) + sapu(l, C.jacL, TB + 6) + sapu(l, C.jac, TB) + isiLengan(l);
    const LL = [P.L, P.R], blk = LL.filter(l => l.belakang), dpn = LL.filter(l => !l.belakang), gerak = (l, s) => wave && l === P.L ? `<g class="lambai">${s}</g>` : s;

    // telinga
    const TL = 'M-15 6C-22 -18 -27 -48 -23 -78C-20 -102 -9 -119 1 -119C12 -119 22 -102 24 -77C27 -47 21 -18 15 6Z', TD = 'M-7.5 6C-13 -16 -17 -48 -14 -75C-12 -94 -5.5 -108 .8 -108C7.5 -108 13.5 -94 15 -74C17 -47 12.5 -16 7.5 6Z';
    const pasang = d => `<path d="${d}" transform="translate(151 66) rotate(-13)"/><path d="${d}" transform="translate(269 66) rotate(13) scale(-1 1)"/>`;
    const ears = pasang(TL), earIn = pasang(TD), TK = S.leaf(-8.5, -66, -2.5, -97, 4.6, -.12), earKilau = `<path d="${TK}" transform="translate(151 66) rotate(-13)"/><path d="${TK}" transform="translate(269 66) rotate(13)"/>`;
    const pods = [88, 332].map(x => el.r(x - 19, 200, 38, 64, 19)).join('');
    const rods = [[86, 206, 58, 138], [334, 206, 362, 138]].map(([a, b, c, d]) => el.p(taper([[a, b], [(a + c) / 2 + (c > a ? -4 : 4), (b + d) / 2], [c, d]], W.puff(9, 6), 4))).join(''), balls = el.c(58, 134, 11.5) + el.c(362, 134, 11.5);
    const pita = 'M85 208C72 104 131 43 210 43C289 43 348 104 335 208';     // bando headset
    const face = el.c(210, 198, 94) + el.e(210, 224, 100, 72);
    const kep = s => `<g transform="rotate(${P.miring} 210 292)">${s}</g>`;
    const sil = (sit ? el.r(196, 440, 28, 44, 10) : '') + kep(backAll + ears + pods + rods + balls + face + juntai + `<path d="${pita}" fill="none" stroke-width="10"/>`) + `<path d="${body}"/><path d="${skirt}"/>` + LL.map(l => tanganSil(l.g)).join('') + P.kaki.map(q => kakiS(q) + sepatuS(q)).join('') + (sit ? el.c(210, 370, 28) : wave ? el.r(182, 356, 66, 44, 8) : '');
    const bingkai = (c, w) => `<use href="#${I('s')}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>` + LL.map(l => sapu(l, c, TB + w)).join('');
    const star = (x, y, r, rot) => S.star5r(x, y, r, C.star, C.starL, rot);
    const mulut = pose === 'sit' ? '<path class="mouth" d="M195 260Q202.5 270 210 261.5Q217.5 270 225 260" fill="none" stroke="#9a3b62" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>'
      : `<g class="mouth"><path d="M193 258Q210 265 227 258C228 272 220 281 210 281C200 281 192 272 193 258Z" fill="#8c2f55" stroke="#8c2f55" stroke-width="3" stroke-linejoin="round"/><path d="M200 276C203 270 217 270 220 276C217 280 214 281 210 281C206 281 203 280 200 276Z" fill="#ff8fae"/><path d="M196 260Q210 265.5 224 260L223 263.5Q210 268 197 263.5Z" fill="#fff"/></g>`;
    // bintang dan surat
    const pegang = sit ? `<g data-layer="bintang-dipegang"><circle cx="210" cy="368" r="58" fill="url(#${I('gc')})"/>${star(210, 370, 31, -5)}<path d="M197 360L205 351" stroke="#fffbe0" stroke-width="5" stroke-linecap="round"/><path d="M203 372v4M217 371v4" stroke="#8a5a1a" stroke-width="3.4" stroke-linecap="round"/><path d="M207 379Q210.5 382.5 214 379" fill="none" stroke="#8a5a1a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="197" cy="379" rx="4" ry="2.4" fill="#ff9d7a" opacity=".8"/><ellipse cx="223" cy="378" rx="4" ry="2.4" fill="#ff9d7a" opacity=".8"/></g>`
      : wave ? `<g data-layer="surat" transform="rotate(-7 214 378)">${U(el.r(181, 355, 66, 46, 6), '#ffffff', C.jacL, 2.8)}<path d="M183 358L214 382L245 358" fill="${C.jacS}" stroke="${C.jacL}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M214 393C203 386 200 379 203.5 375C206.5 371.5 212 373 214 377.5C216 373 221.5 371.5 224.5 375C228 379 225 386 214 393Z" fill="${C.pinkD}" stroke="${C.pinkL}" stroke-width="2" stroke-linejoin="round"/></g>` : '';

    return `<svg class="dara pose-${pose}" viewBox="0 -64 420 564" role="img" aria-label="Chibi Dara: long layered brown hair with parted bangs and flipped-out ends, bunny-ear headphones, and goggles">
      <defs><g id="${I('s')}">${sil}</g><clipPath id="${I('f')}">${face}</clipPath><clipPath id="${I('h')}">${front}</clipPath><clipPath id="${I('b')}"><path d="${body}"/></clipPath><clipPath id="${I('r')}"><path d="${skirt}"/></clipPath>
        <linearGradient id="${I('gb')}" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="450"><stop offset="0" stop-color="${C.hairD}"/><stop offset=".55" stop-color="#35202a"/><stop offset="1" stop-color="#6b4653"/></linearGradient>
        <linearGradient id="${I('gd')}" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="372"><stop offset="0" stop-color="#432a2e"/><stop offset=".5" stop-color="${C.hair}"/><stop offset="1" stop-color="#7a505d"/></linearGradient>
        <radialGradient id="${I('gc')}"><stop offset="0" stop-color="#fff3b0" stop-opacity=".85"/><stop offset=".55" stop-color="#fff3b0" stop-opacity=".25"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
      <g data-layer="bayangan">${sit ? '<ellipse cx="210" cy="450" rx="136" ry="20" fill="#a8661c" opacity=".26"/>' : '<ellipse cx="210" cy="500" rx="84" ry="9" fill="#241b5e" opacity=".22"/>'}</g>
      <g data-layer="bingkai-stiker">${bingkai('#d3e2ff', 34)}${bingkai('#fff', 22)}</g>
      ${kep(`<g data-layer="telinga-kelinci"><g class="ears">${U(ears, C.ear, C.earL, 3)}${S.fill(earIn, C.earP)}${S.fill(earKilau, '#fff', ' opacity=".9"')}</g></g>
      <g data-layer="rambut-belakang">${gumpal(dasarB, HB, `url(#${I('gb')})`)}${sit ? '' : S.fill(dalam, '#2f1c23') + S.fill(alirD, C.hairM, ' opacity=".45"')}${helaiB(`url(#${I('gb')})`)}</g>`)}
      ${blk.length ? `<g data-layer="lengan-belakang">${blk.map(lengan).join('')}</g>` : ''}
      <g data-layer="kaki">${P.kaki.map((q, i) => `<g class="kk kk${i}">${U(kakiS(q), C.skin, C.skinL, 2.8)}<path d="${taper([[q[0][0][0] - 14, q[0][0][1] + 14], [q[0][0][0], q[0][0][1] + 20], [q[0][0][0] + 14, q[0][0][1] + 14]], () => 13, 4)}" fill="${C.skinS}"/>${sepatu(q)}</g>`).join('')}</g>
      <g data-layer="rok">${U(`<path d="${skirt}"/>`, C.skirt, C.skirtL, 3)}<g clip-path="url(#${I('r')})"><path d="M140 ${wy - 6}H280V${wy + 12}Q210 ${wy + 28} 140 ${wy + 12}Z" fill="${C.skirtD}"/>${S.fill(lipat, C.skirtD)}<path d="${hem}" fill="none" stroke="${C.hem}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>
      <g data-layer="jaket">${dpn.map(l => gerak(l, sapu(l, C.jacL, TB + 6))).join('')}${U(`<path d="${body}"/>`, C.jac, C.jacL, 3)}
      <g clip-path="url(#${I('b')})"><path d="M243 296C258 304 264 320 264 340C264 360 268 372 268 392L250 392C258 366 258 326 238 300Z" fill="${C.jacS}"/><path d="M174 286H246V300Q210 328 174 300Z" fill="${C.jacS}"/>
      <path d="M140 362Q210 380 280 362V400H140Z" fill="${C.trim}"/><path d="M140 362Q210 380 280 362" fill="none" stroke="${C.trimL}" stroke-width="2.4"/></g>
      <path d="M210 326V384" stroke="#bdb4ec" stroke-width="2.6" stroke-linecap="round"/>
      ${pose === 'walk' ? star(188, 344, 7.4, -10) : ''}</g>
      <g data-layer="pita">${U(el.p(S.leaf(210, 311, 180, 298, 20, .12)) + el.p(S.leaf(210, 311, 240, 298, 20, -.12)) + el.p(taper([[206, 312], [200, 325], [194, 337]], W.lock(12.5, .5), 3)) + el.p(taper([[214, 312], [220, 325], [226, 337]], W.lock(12.5, .5), 3)), C.pink, C.pinkL, 2.4)}${U(el.r(201.5, 302, 17, 15, 6.5), C.pinkD, C.pinkL, 1.8)}<ellipse cx="190" cy="301" rx="5" ry="2.4" fill="#fff" opacity=".8" transform="rotate(18 190 301)"/></g>
      ${kep(`<g data-layer="wajah">${U(face, C.skin, C.skinL, 2.8)}<g clip-path="url(#${I('f')})"><g transform="translate(0 7)" fill="${C.skinS}">${front}</g></g>
      <ellipse cx="141" cy="257" rx="21" ry="10.5" fill="${C.blush}" opacity=".6"/><ellipse cx="279" cy="257" rx="21" ry="10.5" fill="${C.blush}" opacity=".6"/>${[0, 1, 2].map(j => `<path d="M${129 + j * 9} 263L${135 + j * 9} 252M${267 + j * 9} 263L${273 + j * 9} 252" stroke="#ff7fa6" stroke-width="2.4" stroke-linecap="round"/>`).join('')}</g>
      <g data-layer="mata">${eye(162, 222, -1, k)}${eye(258, 222, 1, k, wave && o.kedip !== false)}</g>
      <g data-layer="hidung-mulut"><path d="M209 245L211.5 249" stroke="#e59a8c" stroke-width="2.6" stroke-linecap="round"/>${mulut}</g>
      <g data-layer="rambut-depan">${[0, 1].map(j => gumpal('', [J[j], J[j + 3]], `url(#${I('gd')})`) + S.fill(kilauJ(j), C.hairT, ' opacity=".8"')).join('')}${gumpal(el.p(cap) + atasP, [J[2], J[5]].concat(PN), `url(#${I('gd')})`)}<g clip-path="url(#${I('h')})">${S.fill(alir + belah, C.hairM, ' opacity=".75"')}${S.fill(parts, C.hairL, ' opacity=".7"')}${S.fill(kilauJ(2), C.hairT, ' opacity=".8"')}<g transform="translate(-3 -28)">${S.fill(ringSoft, '#4a2e35')}</g><g transform="translate(-4 -29)">${S.fill(ring, '#6e4853')}</g>${S.fill(glint, '#b98c98')}</g></g>
      <g data-layer="alis" fill="none" stroke="${C.hairT}" stroke-width="4" stroke-linecap="round"><path d="M145 183Q159 173 179 178"/><path d="M${wave ? '241 178Q261 168 277 180' : '241 178Q261 173 275 183'}"/></g>
      <g data-layer="goggles">${[1, -1].map(s => { const x = v => 210 - s * v, d = `M${x(56)} 80C${x(80)} 82 ${x(100)} 94 ${x(117)} 116L${x(111)} 128C${x(96)} 108 ${x(78)} 97 ${x(56)} 95Z`; return U(`<path d="${d}"/>`, C.strap, C.strapL, 2.2) + `<path d="M${x(60)} 84.5C${x(80)} 87 ${x(97)} 97 ${x(111)} 114" fill="none" stroke="#c3b8ff" stroke-width="2.4" stroke-linecap="round"/>`; }).join('')}
      ${U(el.c(178, 88, 26) + el.c(242, 88, 26) + el.r(196, 81, 28, 13, 6.5), C.gogF, C.gogL, 2.6)}
      ${[178, 242].map(x => `<circle cx="${x}" cy="88" r="19.5" fill="${C.lensL}"/><circle cx="${x - 2.6}" cy="84.6" r="17.2" fill="${C.lens}"/><rect x="${x - 12}" y="73" width="7" height="15" rx="3.5" fill="#fff" opacity=".9" transform="rotate(32 ${x - 8.5} 80.5)"/><circle cx="${x + 8}" cy="96" r="2.6" fill="#fff"/>`).join('')}${S.fill(el.c(210, 87.5, 2.6), '#cfc6ff')}</g>
      <g data-layer="headset"><path d="${pita}" fill="none" stroke="${C.gogL}" stroke-width="15" stroke-linecap="round"/><path d="${pita}" fill="none" stroke="#fff" stroke-width="9.5" stroke-linecap="round"/>
      ${U(rods, '#fff', C.gogL, 2.4)}${U(pods, '#fff', C.gogL, 3)}${[88, 332].map(x => `<path d="M${x - 19} 234V245A19 19 0 0 0 ${x + 19} 245V234Q${x} 254 ${x - 19} 234Z" fill="${C.jacS}"/><circle cx="${x}" cy="232" r="14" fill="#efeaff" stroke="#6fd6fb" stroke-width="4"/><circle cx="${x}" cy="232" r="6.4" fill="#b9a8ff"/><circle cx="${x - 2}" cy="230" r="2" fill="#fff"/>`).join('')}
      ${U(el.c(58, 134, 11.5), C.lime, C.limeL, 2.4)}${U(el.c(362, 134, 11.5), '#ff9ad6', '#c2549a', 2.4)}<circle cx="54" cy="130" r="3.6" fill="#fff"/><circle cx="358" cy="130" r="3.6" fill="#fff"/></g>
      <g data-layer="hiasan-rambut">${star(126, 166, 12.5, -10)}${star(299, 152, 10.5, 10)}${star(317, 179, 7, 0)}<g transform="translate(13 -17) rotate(-20 101 153)"><circle cx="101" cy="153" r="8" fill="#9fd7ff" stroke="#3f7fc0" stroke-width="1.8"/><ellipse cx="101" cy="153" rx="15" ry="4.4" fill="none" stroke="#c2549a" stroke-width="5"/><ellipse cx="101" cy="153" rx="15" ry="4.4" fill="none" stroke="#ff9ad6" stroke-width="2.6"/><path d="M93 153A8 8 0 0 1 109 153Z" fill="#9fd7ff"/><circle cx="98.5" cy="149.5" r="2.2" fill="#fff"/></g></g>`)}
      ${pegang}<g data-layer="lengan">${dpn.map(l => gerak(l, tangan(l.g) + sapu(l, C.jac, TB) + isiLengan(l))).join('')}</g>
    </svg>`;
  }

  function bot() {
    const k = ++N, sid = 'bs' + k, sc = 'bc' + k, gi = 'bg' + k, L = '#5E5896';
    const bW = t => 36 * Math.pow(Math.sin(Math.PI * (.12 + .875 * t)), .55), bIW = t => 15 * Math.pow(Math.sin(Math.PI * (.1 + .88 * t)), .6);
    const bSp = [[[92, 94], [84, 52], [76, 10], [72, -10]], [[148, 94], [156, 52], [164, 10], [168, -10]]];
    const ears = bSp.map(sp => el.p(taper(sp, bW, 5))).join(''), earIn = bSp.map(sp => taper(sp.map(([x, y]) => [x, y + 2]), bIW, 5));
    const body = el.c(120, 150, 84), discs = el.c(36, 150, 23) + el.c(204, 150, 23), arms = el.e(44, 206, 15, 12, -28) + el.e(196, 206, 15, 12, 28);
    const visor = 'M52 140C52 96 84 72 120 72C156 72 188 96 188 140C188 170 158 184 120 184C82 184 52 170 52 140Z';
    const keys = ['#FF8FD6', '#FFE066', '#7FE8FF', '#C6F432', '#B9A8FF', '#FF8FD6'];
    return `<svg class="bot" viewBox="-6 -28 252 290" role="img" aria-label="Round companion robot with bunny ears">
      <defs><g id="${sid}">${ears}${body}${discs}${arms}</g><clipPath id="${sc}">${body}</clipPath>
        <linearGradient id="${gi}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FF8A"/><stop offset=".55" stop-color="#FFC2A0"/><stop offset="1" stop-color="#FF8FD6"/></linearGradient></defs>
      <g data-layer="bayangan"><ellipse class="bot-glow" cx="120" cy="252" rx="52" ry="8" fill="#8FE8FF" opacity=".45"/></g>
      <g data-layer="bingkai-stiker"><use href="#${sid}" fill="#D3E2FF" stroke="#D3E2FF" stroke-width="30" stroke-linejoin="round"/>
      <use href="#${sid}" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/></g>
      <g class="bot-ears" data-layer="telinga">${U(ears, '#FFFFFF', L, 3)}
        ${earIn.map((d, i) => `<clipPath id="${sc}e${i}"><path d="${d}"/></clipPath><g clip-path="url(#${sc}e${i})">${['#E4FF6B', '#FF9AD6', '#7FE8FF'].map((c, j) => `<rect x="40" y="${-12 + j * 34}" width="160" height="36" fill="${c}"/>`).join('')}</g>`).join('')}</g>
      <g data-layer="lengan">${U(arms, '#FFFFFF', L, 2.6)}<ellipse cx="37.5" cy="210" rx="7" ry="5" fill="#E4FF6B" transform="rotate(-28 37.5 210)"/><ellipse cx="202.5" cy="210" rx="7" ry="5" fill="#E4FF6B" transform="rotate(28 202.5 210)"/></g>
      <g data-layer="badan">${U(body, '#F4F3FA', L, 3.2)}
      <g clip-path="url(#${sc})"><circle cx="120" cy="150" r="84" fill="#D9D5EE"/><circle cx="110" cy="140" r="80" fill="#F7F6FC"/>
        <path d="M28 184Q120 240 212 184V240H28Z" fill="#E4F35C"/><path d="M212 188Q196 236 120 240H212Z" fill="#C6D838"/><path d="M28 184Q120 240 212 184" fill="none" stroke="#FFFFFF" stroke-width="3.4" opacity=".9"/></g>
      </g><g data-layer="visor-wajah">${U(`<path d="${visor}"/>`, '#1C1533', '#0F0A20', 2.4)}
      <path d="M58 140C60 102 88 82 120 82C152 82 180 102 182 140" fill="none" stroke="#3B2E63" stroke-width="3"/>
      <path d="${taper([[64, 126], [74, 100], [96, 86]], W.lens(10), 4)}" fill="#fff" opacity=".32"/><circle cx="106" cy="84" r="3" fill="#fff" opacity=".45"/>
      <ellipse cx="94" cy="128" rx="20" ry="20" fill="#FF9AD6" opacity=".18"/><ellipse cx="146" cy="128" rx="20" ry="20" fill="#FF9AD6" opacity=".18"/>
      <g class="bot-eye"><ellipse cx="94" cy="128" rx="13.5" ry="15.5" fill="url(#${gi})"/><ellipse cx="146" cy="128" rx="13.5" ry="15.5" fill="url(#${gi})"/>
        <ellipse cx="89.5" cy="121.5" rx="4.4" ry="5.8" fill="#fff"/><ellipse cx="141.5" cy="121.5" rx="4.4" ry="5.8" fill="#fff"/><circle cx="99.5" cy="136" r="2.4" fill="#fff" opacity=".9"/><circle cx="151.5" cy="136" r="2.4" fill="#fff" opacity=".9"/></g>
      <path d="M111 149Q120 160 129 149" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="72" y="148" width="15" height="6.5" rx="3.2" fill="#FF7FB6"/><rect x="153" y="148" width="15" height="6.5" rx="3.2" fill="#FF7FB6"/>
      </g><g data-layer="headphone">${U(discs, '#FFFFFF', L, 3)}${[36, 204].map(x => `<circle cx="${x}" cy="150" r="15" fill="#5FE0FF"/><circle cx="${x}" cy="150" r="10" fill="#fff"/><circle cx="${x}" cy="150" r="5.5" fill="#C9B8FF"/>`).join('')}
      </g><g data-layer="panel">${U('<rect x="98" y="194" width="44" height="29" rx="9"/>', '#24203F', '#141128', 1.8)}
      ${keys.map((c, i) => `<rect x="${104 + (i % 3) * 11.5}" y="${199.5 + Math.floor(i / 3) * 10}" width="8.8" height="7.6" rx="2.6" fill="${c}"/>`).join('')}
      </g><g data-layer="stiker"><g transform="translate(66 197) rotate(-14)">${S.U(S.flower(0, 0, 13, 5, -90), '#FF8FD6', '#C2549A', 1.4)}<circle r="4" fill="#FFE066"/></g>
      <path d="M176 186C170 180 172 174 177 175C179 175.4 180 177 180.4 178.4C181 177 182.6 175.6 184.6 176C189 177 187.6 184 176 186Z" fill="#FF6FAE"/></g>
    </svg>`;
  }

  function moon() {
    const arc = [165, 140, 115, 90, 65, 40, 15].map(d => [Math.cos(d * Math.PI / 180) * 200, Math.sin(d * Math.PI / 180) * 200]);
    const body = taper(arc, W.lens(92, .62), 6), inner = taper(arc.map(([x, y]) => [x * .93, y * .93 - 8]), W.lens(18, .8), 6);
    const craters = [[-120, 128, 16, 9, -30], [-40, 186, 22, 11, -6], [64, 176, 14, 8, 12], [140, 112, 11, 7, 40], [-150, 70, 8, 6, -50]].map(([x, y, a, b, r]) => el.e(x, y, a, b, r)).join('');
    return `<svg class="moon" viewBox="-250 -40 500 300" aria-hidden="true">
      <defs><radialGradient id="mg${++N}"><stop offset="0" stop-color="#FFF6D8" stop-opacity=".5"/><stop offset=".5" stop-color="#FFF6D8" stop-opacity=".2"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient>
        <linearGradient id="mb${N}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7D6"/><stop offset=".6" stop-color="#FFE08A"/><stop offset="1" stop-color="#F2B94E"/></linearGradient></defs>
      <ellipse data-layer="cahaya" cx="0" cy="100" rx="290" ry="210" fill="url(#mg${N})"/><g data-layer="bulan">
      ${U(`<path d="${body}"/>`, `url(#mb${N})`, '#B9822B', 3.4)}<clipPath id="mc${N}"><path d="${body}"/></clipPath>
      <g clip-path="url(#mc${N})"><g fill="#F0C46A" opacity=".75">${craters}</g><path d="${inner}" fill="#fff" opacity=".75"/></g></g><g data-layer="bintang">
      ${S.star5r(-196, -2, 14, '#FFE066', '#D49B1E', -12)}${S.star5r(206, 6, 10, '#FFE066', '#D49B1E', 14)}
      <path d="${S.star4(-150, 230, 12)}" fill="#fff"/><path d="${S.star4(180, 222, 9)}" fill="#FFE9A8"/></g>
    </svg>`;
  }

  window.CHARA = { dara, bot, moon };
}
