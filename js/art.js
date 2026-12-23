// Bingkai jendela dan planet
{
  const R = (seed) => { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const star4 = (x, y, s, k = .3) => window.SHP.star4(x, y, s, k);

  let uid = 0;
  // planet: gas, ring, earth, rock. seed memutar isinya
  function planet(kind, r, c, seed) {
    const D = window.DECO, rnd = R(seed), [base, light, dark, acc] = c, k = r / 14, B = 'M-14 0a14 14 0 1 1 28 0a14 14 0 1 1 -28 0Z', n1 = v => Math.round(v * 10) / 10;
    const belang = (y, t, warna, a = 1.1) => { const g = rnd() * 6.28, q = [-17, -9, 0, 9, 17], o = (u, i) => n1(u + Math.sin(g + i * 1.9) * a); return D.pol(D.kur([...q.map((x, i) => [x, o(y, i), i % 4 ? 0 : 1]), ...q.map((x, i) => [x, o(y + t, i + .5), i % 4 ? 0 : 1]).reverse()]), warna); };
    const putar = d => `<g transform="rotate(${Math.round(rnd() * 70 - 35)})">${d}</g>`;
    let isi = '';
    if (kind === 'gas') isi = putar(belang(-10.6, 3, light) + belang(-4.6, 3.6, D.mix(base, acc, .75)) + belang(2.4, 2.4, light) + belang(7.4, 3.4, D.mix(base, dark, .32)) + D.pol('M2.600 4.700a3.700 2.100 0 1 1 7.400 0a3.700 2.100 0 1 1 -7.400 0Z', D.mix(acc, dark, .22)));
    else if (kind === 'earth') isi = `<g transform="rotate(${Math.round(rnd() * 360)})">` + D.pol(D.kur([[-11, -8], [-5, -12], [2, -10.6], [3.4, -6], [-.6, -4], [-2.6, .4], [-7, -.6], [-10.6, -3]]) + D.kur([[4.600, .6], [9, -1.600], [13, 1], [11.600, 6.600], [7.400, 9.600], [5.400, 5.600]]) + D.kur([[-9, 6], [-4.600, 4.600], [-2.400, 7.600], [-5.400, 10.600], [-9.600, 9.400]]), acc) + '</g>'
      + D.gar('M-12 -5.600C-8 -7.600 -5 -5.400 -.600 -6.400M-2 6.400C2 4.800 5.600 7 10.600 5.400M-6.400 9.400C-4.600 8.800 -3 9.400 -1.600 9', 1, k, light);
    else if (kind === 'rock') isi = `<g transform="rotate(${Math.round(rnd() * 360)})">` + [[-5, -4, 3.700], [5.600, 2.200, 2.900], [-2.400, 6.600, 2.300], [4.200, -7.600, 1.900], [-10, 3.400, 1.500], [10.600, -3.400, 1.400], [1, -.6, 1]].map(([x, y, q]) => D.pol(`M${n1(x - q)} ${y}a${q} ${q} 0 1 1 ${n1(q * 2)} 0a${q} ${q} 0 1 1 ${n1(-q * 2)} 0Z`, D.mix(base, dark, .34))).join('') + '</g>';
    else isi = putar(belang(-8, 3.4, light) + belang(2.8, 4, D.mix(base, dark, .3)));
    const tb = D.tebal(k), cin = d => `<g transform="rotate(-18)" stroke-linecap="butt"><path d="${d}" stroke-width="${n1(2.600 + tb * 1.700)}"/><path d="${d}" stroke="${acc}" stroke-width="2.600"/></g>`, cincin = kind === 'ring';
    return D.benda(0, 0, k, 0, (cincin ? cin('M-24.500 0A24.500 6 0 0 1 24.500 0A24.500 6 0 0 1 -24.500 0Z') : '') + D.bid(B, base) + D.clip(`<path d="${B}"/>`, isi + D.pol('M4.600 -14C10 -5 9 6 -.600 14.600H15V-14Z', dark, ' opacity=".3"')) + D.gar(B) + (cincin ? cin('M-24.500 0A24.500 6 0 0 0 24.500 0') : ''));
  }

  // bingkai jendela
  const EMAS = '#c9a76c', KRIM = '#fff3d9';
  const PUNCAK = {
    cloud: '<path d="M-11 5C-20 5 -20 -6 -12 -7C-11 -16 2 -17 5 -10C12 -12 18 -5 14 0C17 3 14 5 11 5Z" fill="#fff8e8"/><path d="M-9 9Q-12.5 14.5 -9 16.500Q-5.5 14.5 -9 9ZM1 9Q-2.5 14.5 1 16.500Q4.5 14.5 1 9ZM11 9Q7.5 14.5 11 16.500Q14.5 14.5 11 9Z" fill="#9fd0ee"/>',
    lantern: '<path d="M5 -17A17 17 0 1 0 16 9A13.5 13.5 0 1 1 5 -17Z" fill="#f7dc94"/><circle cx="10" cy="-5" r="2.6" fill="#fff8e8"/><circle cx="15" cy="-13" r="1.9" fill="#fff8e8"/>',
    rice: '<path d="M0 18C-1 9 0 3 1 -4" fill="none"/><path d="M0 5C-14 5 -18 -5 -17 -12C-6 -12 0 -6 0 5Z" fill="#a9cf7a"/><path d="M1 -2C2 -13 9 -18 18 -17C18 -7 11 -1 1 -2Z" fill="#dcea9e"/>',
    paw: '<path d="M0 0C-7 0 -13 7 -11 13C-9 18 -4 16 0 15C4 16 9 18 11 13C13 7 7 0 0 0Z" fill="#f3a9c6"/><ellipse cx="-13" cy="-3" rx="4.2" ry="5.2" fill="#ffdbe8"/><ellipse cx="-5" cy="-11" rx="4.2" ry="5.4" fill="#ffdbe8"/><ellipse cx="5" cy="-11" rx="4.2" ry="5.4" fill="#ffdbe8"/><ellipse cx="13" cy="-3" rx="4.2" ry="5.2" fill="#ffdbe8"/>',
    plane: '<path d="M18 -16L-18 -2L-5 4Z" fill="#fff8e8"/><path d="M18 -16L-5 4L4 16Z" fill="#fbe3b8"/><path d="M-5 4L-4 14L0 9.500Z" fill="#e2a06a"/>'
  };
  function frame(p) {
    const w = p.warna, id = 'fr' + (++uid), mix = window.DECO.mix, tua = mix(w.c, '#000000', .3), sela = '#dedaf0', tepi = '#f5f3fc';
    const F = 'M28 140Q28 92 74 84L288 46Q320 8 352 46L566 84Q612 92 612 140L612 452Q612 476 588 476L52 476Q28 476 28 452Z';
    const O = 'M50 146Q50 108 86 102L294 68Q320 38 346 68L554 102Q590 108 590 146L590 446Q590 456 580 456L60 456Q50 456 50 446Z';
    const mid = 'M39 143Q39 100 80 93L291 57Q320 23 349 57L560 93Q601 100 601 143L601 448Q601 466 584 466L56 466Q39 466 39 448Z';
    const HX = (k, y = 0) => `M0 ${-40 * k + y}L${29 * k} ${-24 * k + y}Q${34 * k} ${-21 * k + y} ${34 * k} ${-15 * k + y}L${31 * k} ${15 * k + y}Q${30 * k} ${21 * k + y} ${25 * k} ${24 * k + y}L0 ${38 * k + y}L${-25 * k} ${24 * k + y}Q${-30 * k} ${21 * k + y} ${-31 * k} ${15 * k + y}L${-34 * k} ${-15 * k + y}Q${-34 * k} ${-21 * k + y} ${-29 * k} ${-24 * k + y}Z`;
    const r = R(p.id.length * 97 + 11), sinar = [...Array(12)].map((_, i) => { const a = (i + .25) / 12 * Math.PI, b = (i + .75) / 12 * Math.PI, t = (v, q) => `${(320 + Math.cos(v) * q * 1.6).toFixed(0)} ${(60 + Math.sin(v) * q * .62).toFixed(0)}`; return `M320 60L${t(a, 330)}L${t(b, 330)}Z`; }).join('');
    let stars = '';
    for (let i = 0; i < 14; i++) { const x = 90 + r() * 460, atas = 84 + Math.max(0, Math.abs(x - 320) - 26) * .163; stars += `<circle cx="${x.toFixed(0)}" cy="${(atas + r() * (132 - atas)).toFixed(0)}" r="${(.9 + r() * 1.1).toFixed(1)}"/>`; }
    const paku = [[52, 476], [588, 476]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${w.a}" stroke="${tua}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="10" fill="${w.a}" stroke="${EMAS}" stroke-width="2.6"/>`).join('');
    const engsel = [18, 602].map(x => `<rect x="${x}" y="139" width="20" height="18" rx="4" fill="${w.a}" stroke="${tua}" stroke-width="5"/><rect x="${x}" y="139" width="20" height="18" rx="4" fill="${w.a}" stroke="${EMAS}" stroke-width="2.4"/>`).join('');
    const bg = `<svg class="frame-bg" viewBox="0 0 640 530" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="${O}"/></clipPath></defs>
      <path d="${F}" fill="${tua}" opacity=".28" transform="translate(0 9)"/>
      <path d="${F}" fill="${tepi}" stroke="${tua}" stroke-width="6" stroke-linejoin="round"/><path d="${F}" fill="none" stroke="${EMAS}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="${mid}" fill="none" stroke="${sela}" stroke-width="9"/><path d="${mid}" fill="none" stroke="${EMAS}" stroke-width="1.4" opacity=".75"/>
      <path d="${O}" fill="${w.d}" stroke="${tua}" stroke-width="5"/><g clip-path="url(#${id})"><path d="${sinar}" fill="${w.c}" opacity=".55"/><g fill="#fff8e8">${stars}</g></g><path d="${O}" fill="none" stroke="${EMAS}" stroke-width="2"/>
      ${engsel}
      <path d="M112 470L62 464L82 490L62 516L112 508Z" fill="#dcd6ea" stroke="${tua}" stroke-width="5" stroke-linejoin="round"/><path d="M528 470L578 464L558 490L578 516L528 508Z" fill="#dcd6ea" stroke="${tua}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M112 470L62 464L82 490L62 516L112 508Z" fill="#dcd6ea" stroke="${EMAS}" stroke-width="2" stroke-linejoin="round"/><path d="M528 470L578 464L558 490L578 516L528 508Z" fill="#dcd6ea" stroke="${EMAS}" stroke-width="2" stroke-linejoin="round"/>
      ${paku}
      <path d="M108 466H532Q544 490 532 514H108Q96 490 108 466Z" fill="${tepi}" stroke="${tua}" stroke-width="5" stroke-linejoin="round"/><path d="M108 466H532Q544 490 532 514H108Q96 490 108 466Z" fill="none" stroke="${EMAS}" stroke-width="2" stroke-linejoin="round"/>
      <g transform="translate(320 34)" stroke-linejoin="round"><path d="${HX(1)}" fill="${tua}" stroke="${tua}" stroke-width="7"/><path d="${HX(1)}" fill="${w.c}" stroke="${EMAS}" stroke-width="3"/><path d="${HX(.82)}" fill="${KRIM}" stroke="${EMAS}" stroke-width="1.6"/><path d="${HX(.7)}" fill="${w.d}" stroke="${EMAS}" stroke-width="1.6"/>
        <g transform="translate(0 -1)" stroke="${EMAS}" stroke-width="1.6" stroke-linecap="round">${PUNCAK[p.motif] || ''}</g></g>
    </svg>`;
    const S = window.SHP, H = window.BANNER.H, w2 = p.warna;
    // (x, y) = titik tempel, m = 1 ke kanan, -1 ke kiri
    const lengan = (x, y, m) => { const D = window.DECO, d = 'M0 0C13 0 15 -26 31 -26C40 -26 45 -19 41 -14.500C38 -11.600 34 -14 35.400 -17'; return `<g transform="translate(${x} ${y}) scale(${m} 1)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${D.LOGAM}" stroke-width="5.600"/><path d="${d}" stroke="#f3cf8e" stroke-width="2.200"/><rect x="-4" y="-11" width="9" height="22" rx="3.500" fill="#8a72dc" stroke="${D.LOGAM}" stroke-width="1.700"/></g>`; };
    const FD = {
      cloud: () => H.puff(-46, 400, 150, 5) + H.puff(560, 150, 130, 8) + H.drop(24, 500, 1) + H.drop(48, 522, .7) + H.drop(640, 250, .8),
      lantern: () => H.lantern(-6, 250, .9, '#ff9f4a', 44) + lengan(26, 214, -1) + H.lantern(646, 290, .75, '#ffc46b', 50) + lengan(614, 262, 1) + H.lantern(30, 470, .55, '#f4b45c') + H.star(640, 160, 12, 12),
      rice: () => window.DECO.padi(-8, 540, 190, -1, 8, { batang: 2, helai: 4, searah: true }) + window.DECO.padi(634, 540, 158, 1, 5, { batang: 2, helai: 4, searah: true }) + H.flower(630, 250, 13) + H.flower(14, 300, 11, '#fff2b8', '#f0924c', 5, -60) + H.dragonfly(612, 178, .95, 214),
      paw: () => H.yarn(-4, 470, 34, w2.a) + H.paw(650, 250, 1.1, 18) + H.paw(628, 300, .9, 30) + H.bubble(20, 330, 14) + H.bubble(640, 470, 10) + H.fish(660, 380, 1.1, -20),
      plane: () => H.puff(-46, 420, 140, 41, '#fff6e8', '#e2a06a') + H.plane(640, 180, 1.1, -12) + H.plane(-14, 300, .8, 16) + `<path d="M600 230Q640 260 620 300" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="3 8" stroke-linecap="round"/>` + H.flag(650, 440, 1, w2.b)
    };
    const deco = `<svg class="frame-deco" viewBox="0 0 640 530" aria-hidden="true">
      ${(FD[p.motif] || (() => ''))()}
      <path d="${star4(600, 110, 12)}" fill="#fff"/><path d="${star4(44, 30, 9)}" fill="#FFF1B5"/>
    </svg>`;
    return { bg, deco };
  }

  const T = (s, p) => window.SHP ? window.SHP.tone(s, window.SHP.hue(p.warna.d)) : s;
  window.ART = Object.assign(window.ART || {}, { star4, planet, frame: p => { const r = frame(p); return { bg: r.bg, deco: T(r.deco, p) }; } });
}
