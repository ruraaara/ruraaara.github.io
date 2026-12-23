// Papan judul: pin, papan, dan hiasan dari FLOWS di deco.js
{
  const S = window.SHP, D = window.DECO, { f, el, U } = S;
  const { EX, EY, BX0, BX1, BY0, BY1, BM } = D.PAPAN;
  const tr = (x, y, s = 1, r = 0) => `transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${f(s * 100) / 100})` : ''}"`;
  const hex2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => '#' + hex2(a).map((v, i) => Math.round(v + (hex2(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

  // bentuk papan
  function bandPath(kind) {
    const x0 = BX0, x1 = BX1, y0 = BY0, y1 = BY1, m = BM, h = y1 - y0;
    switch (kind) {
      case 'scroll': return `M${x0} ${y0}H${x1 - 44}C${x1 - 12} ${y0} ${x1 + 12} ${y0 + 12} ${x1 + 12} ${m}C${x1 + 12} ${y1 - 12} ${x1 - 12} ${y1} ${x1 - 44} ${y1}H${x0}Z`;
      case 'plaque': { const r = 14; return `M${x0} ${y0}H${x1 - r}A${r} ${r} 0 0 0 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 0 ${x1 - r} ${y1}H${x0}Z`; }
      case 'leaf': return `M${x0} ${y0}H${x1 - 70}C${x1 - 26} ${y0} ${x1 + 4} ${m - 18} ${x1 + 30} ${m}C${x1 + 4} ${m + 18} ${x1 - 26} ${y1} ${x1 - 70} ${y1}H${x0}Z`;
      case 'tail': return `M${x0} ${y0}H${x1 - h / 2}A${h / 2} ${h / 2} 0 0 1 ${x1 - h / 2} ${y1}H${x0}Z`;
      case 'ticket': { const xn = x1 - 54, r = 9; return `M${x0} ${y0}H${xn - r}A${r} ${r} 0 0 0 ${xn + r} ${y0}H${x1 - 10}Q${x1} ${y0} ${x1} ${y0 + 10}V${m - 10}A10 10 0 0 0 ${x1} ${m + 10}V${y1 - 10}Q${x1} ${y1} ${x1 - 10} ${y1}H${xn + r}A${r} ${r} 0 0 0 ${xn - r} ${y1}H${x0}Z`; }
      case 'undak': { const t = h / 4; return `M${x0} ${y0}H${x1 + 14}V${y0 + t}H${x1 - 8}V${y0 + t * 2}H${x1 + 8}V${y0 + t * 3}H${x1 + 24}V${y1}H${x0}Z`; }
      case 'arrow': return `M${x0} ${y0}H${x1 - 34}Q${x1 - 28} ${y0} ${x1 - 22} ${y0 + 6}L${x1 + 6} ${m - 4}Q${x1 + 10} ${m} ${x1 + 6} ${m + 4}L${x1 - 22} ${y1 - 6}Q${x1 - 28} ${y1} ${x1 - 34} ${y1}H${x0}Z`;
      case 'wave': return `M${x0} ${y0}H${x1 - 26}Q${x1 + 2} ${y0 + h * .22} ${x1 - 14} ${m - 4}Q${x1 - 30} ${m + 10} ${x1 - 4} ${y1}H${x0}Z`;
      default: return `M${x0} ${y0}H${x1 - h / 2}A${h / 2} ${h / 2} 0 0 1 ${x1 - h / 2} ${y1}H${x0}Z`;
    }
  }
  const garisKrem = w => mix(mix(w.a, '#ffffff', .55), '#ffe7b0', .5);
  function band(kind, w, k) {
    const d = bandPath(kind), cid = 'bnc' + k, deep = mix(w.c, '#000000', .3), krem = garisKrem(w), P = (warna, tebal, x = '') => `<path d="${d}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linejoin="round"${x}/>`;
    return `<clipPath id="${cid}"><path d="${d}"/></clipPath>
      <path d="${d}" fill="${deep}" stroke="${deep}" stroke-width="6" stroke-linejoin="round" opacity=".28" transform="translate(0 6)"/>
      ${P(deep, 8.4)}${P(krem, 4.8)}<path d="${d}" fill="url(#bnb${k})"/>
      <g clip-path="url(#${cid})">${D.noiseOn(`<path d="${d}"/>`, 'l', .12)}
        <rect x="${BX0}" y="${BY0}" width="${BX1 - BX0 + 40}" height="20" fill="url(#bnt${k})"/>
        ${P(deep, 4.4, ' opacity=".7"')}<g mask="url(#bnm${k})">${P(krem, 16.2, ' opacity=".62"')}</g></g>`;
  }
  // hiasan kecil. warna huruf kecil tidak ikut digeser SHP.tone
  const lc = c => (c || '').toLowerCase();
  const H = {
    flower: (x, y, r, c = '#ffffff', mid = '#f6c65f', n = 5, rot = -90) => D.bunga(x, y, r, lc(c), lc(mid), n, rot),
    flag: (x, y, s, c = '#ef8fb4') => D.benda(x, y, s, 0, D.gar('M0 0V-46', 1.5, s) + D.bid('M1 -45C9 -48 15 -42 26 -44.6Q22 -38 26 -31.400C15 -28.800 9 -34.800 1 -31.800Z', lc(c))),
    drop: (x, y, s, c = '#9fd0ff') => D.drop2(x, y, s, { c: lc(c) }),
    puff: (x, y, w, seed, c = '#ffffff', line = '#9db7f2') => D.puffCloud(x, y, w, seed, lc(c), lc(line)),
    // hang > 0 = digantung
    lantern: (x, y, s, body = '#f0924c', hang = 0) => hang ? D.lantern2(x, y, s * .9, { atap: lc(body) === '#ffc46b' ? '#8a72dc' : '#6a50bf', hang: hang * .6 }) : D.skyLantern(x, y, s * 2, { c: lc(body) }),
    plane: (x, y, s, rot, c = '#fffaf0', cs = '#f3c48e') => D.plane2(x, y, s, rot, { c: lc(c), shade: lc(cs) }),
    paw: (x, y, s, rot, c = '#ffc2e0') => D.paw2(x, y, s, rot, lc(c)),
    yarn: (x, y, r, c = '#f49ac2') => D.yarn2(x, y, r, lc(c)),
    bubble: (x, y, r) => D.bubble2(x, y, r),
    fish: (x, y, s, rot, c = '#8fd3ff') => D.fish2(x, y, s, rot, lc(c)),
    moon: (x, y, r, rot = 0) => D.moon2(x, y, r, '#ffe29a', rot),
    planet: (x, y, r, c, ring) => D.planet2(x, y, r, lc(c), ring ? lc(ring) : null),
    envelope: (x, y, s, rot) => D.envelope2(x, y, s, rot),
    page: (x, y, s, rot, v = 0) => D.paper(x, y, s, rot, v),
    tome: (x, y, s, rot, c = '#8e6bff', fl) => D.tome2(x, y, s, rot, lc(c), { flap: !!fl }),
    openBook: (x, y, s, rot, c = '#5fb8ff') => D.openBook2(x, y, s, rot, lc(c)),
    quill: (x, y, s, rot) => D.quill2(x, y, s, rot),
    leafy: (x, y, s, rot, c = '#8bd66b') => D.daunGugur(x, y, s, rot, lc(c)),
    sprout: (x, y, s, c = '#93cf78') => D.tunas(x, y, s, lc(c)),
    dragonfly: (x, y, s, rot) => D.capung(x, y, s, rot),
    heart: (x, y, s, c = '#ef8fb4') => D.heart2(x, y, s / 10, lc(c)),
    star: (x, y, r, rot = 0, c = '#ffdc7e') => D.bintang(x, y, r, lc(c), rot)
  };

  const PRESET = {
    fuwa: ['scroll', 'sky'], lumen: ['plaque', 'lights'], agrialert: ['leaf', 'field'], malas: ['tail', 'yarn'], cdc: ['ticket', 'planes'],
    arsip: ['undak', 'books'], inv: ['tail', 'space'], jejak: ['arrow', 'trail'], kontak: ['wave', 'mail']
  };

  let N = 0;
  function make(id, w, split = false) {
    const [bk, dk] = PRESET[id] || PRESET.fuwa, k = ++N, base = mix(w.c, w.d, .42);
    const parts = D.FLOWS[dk](w), back = parts[0], mid = parts.length > 2 ? parts[1] : '', front = parts[parts.length - 1];
    const d = bandPath(bk), defs = `<defs><linearGradient id="bnb${k}" gradientUnits="userSpaceOnUse" x1="${BX0 + 40}" y1="0" x2="${BX1}" y2="0"><stop offset="0" stop-color="${mix(base, w.c, .35)}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${mix(base, w.d, .55)}"/></linearGradient>
      <linearGradient id="bnt${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".2"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <mask id="bnm${k}"><path d="${d}" fill="none" stroke="#fff" stroke-width="16.2"/><path d="${d}" fill="none" stroke="#000" stroke-width="13"/></mask></defs>`;
    const vb = 'viewBox="0 0 720 220" aria-hidden="true"', B0 = `<g class="bn-back" data-layer="aliran-belakang">${back}</g><g data-layer="papan">${band(bk, w, k)}</g><g data-layer="aliran-papan">${mid}</g>`, F = `<g class="bn-front" data-layer="aliran-depan">${front}</g>`;
    // split: pin dipisah biar bisa bergerak sendiri
    return S.tone(split ? `<svg class="banner-art b-${id}" ${vb}>${defs}${B0}</svg><img class="banner-emb" src="img/pin/${id}.svg" alt="" width="240" height="240" decoding="async" fetchpriority="low"><svg class="banner-fr" ${vb}>${F}</svg>`
      : `<svg class="banner-art b-${id}" ${vb}>${defs}${B0}<image href="img/pin/${id}.svg" x="${EX - 108}" y="${EY - 108}" width="216" height="216"/>${F}</svg>`, S.hue(w.d));
  }

  window.BANNER = { make, H, mix };
}
