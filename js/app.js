// Merakit halaman dari data.js
{
  const D = window.PORTO, A = window.ART, B = window.BANNER, C = window.CHARA, SC = window.SCENE, S = window.SHP, G = window.gsap, ST = window.ScrollTrigger;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anim = !!G && !reduce;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const UI = {
    replay: '<path d="M4.6 12a7.4 7.4 0 1 0 2.2-5.3M4.6 4.4v3.9h3.9"/>',
    code: '<path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.6 5l-3.2 14"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    ext: '<path d="M14 4.5h5.5V10M19.5 4.5l-8 8M17.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 6 7h5"/>',
    skip: '<path d="M5 6l7 6-7 6M12 6l7 6-7 6"/>',
    mail: '<path d="M5.5 6h13A1.5 1.5 0 0 1 20 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-9A1.5 1.5 0 0 1 5.5 6ZM4.6 7.4 12 13l7.4-5.6"/>',
    cup: '<path d="M7 4h10v4.5a5 5 0 0 1-10 0ZM7 5.5H4.5v1.2A3.3 3.3 0 0 0 7.6 10M17 5.5h2.5v1.2a3.3 3.3 0 0 1-3.1 3.3M12 13.5v3.5M8.5 20h7l-.8-3h-5.4Z"/>'
  };
  const ui = (k, w = 2.4) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI[k]}</svg>`;
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const tgl = s => `${BLN[+s.slice(5, 7) - 1]} ${+s.slice(8, 10)}, ${s.slice(0, 4)}`;
  const repo = n => n + (n === 1 ? ' repo' : ' repos');
  const catColor = name => { const t = D.inventaris.alat.find(a => a.n.toLowerCase().startsWith(name.toLowerCase().slice(0, 5))); return t ? D.kategori[t.k].warna[0] : '#9B7BFF'; };
  // a terang, b aksen, c gelap, d tengah
  const SECW = {
    beranda: { a: '#f4c8e2', b: '#ffd98a', c: '#2e2a74', d: '#7b68d6' },
    arsip: { a: '#c9d4fb', b: '#ffd98a', c: '#1f2a72', d: '#4e66d4' },
    inventaris: { a: '#b2e6e0', b: '#ffd98a', c: '#1b2a52', d: '#3f9ea0' },
    jejak: { a: '#f6c7c0', b: '#ffd98a', c: '#5a2c63', d: '#d0729f' },
    kontak: { a: '#bcdaf4', b: '#f6b4d2', c: '#26357c', d: '#5a7ee0' }
  };
  const PAL = [{ a: '#d8cdf6', b: '#ffd98a', c: '#352a78', d: '#8a6be0' }, { a: '#f8cde0', b: '#ffd98a', c: '#6a2f58', d: '#de7fae' }, { a: '#c9ddf8', b: '#ffd98a', c: '#24427e', d: '#5a8be0' }, { a: '#bfe8e0', b: '#ffd98a', c: '#1c4c4e', d: '#3fa59c' }, { a: '#fde0c4', b: '#ffcf7a', c: '#6a3a24', d: '#e08f52' }];
  const prOf = id => (D.proyek.find(q => q.id === id) || {}).prestasi;
  const colorsOf = id => { const p = D.proyek.find(q => q.id === id); return p ? p.warna : (SECW[id] || SECW.beranda); };
  const NIGHT = { beranda: 1, lumen: 1, arsip: 1, inventaris: 1, jejak: 1, kontak: 1 };

  // [teks, gold | purple]
  const medal = (pr, cls = 'medal') => pr ? `<span class="${cls} ${esc(pr[1])}">${ui('cup', 2.2)}${esc(pr[0])}</span>` : '';
  // gambar judul cuma dipakai kalau teksnya masih sama dengan data.js
  const logoOf = (id, title) => { const J = (window.JUDUL || {})[id]; return J && J.teks === title ? J : null; };
  const logoImg = (id, J, malas = true) => `<img src="img/judul/${id}.svg" alt="${esc(J.baca)}" width="${J.w}" height="${J.h}" style="left:${J.kiri}%;top:${J.atas}%;width:${J.lebar}%" decoding="async"${malas ? ' loading="lazy"' : ''}>`;
  // kecil = versi ikon
  const pin = (id, kecil, malas = true) => `<img class="emb" src="img/pin/${kecil ? 'kecil/' : ''}${id}.svg" alt="" width="240" height="240" decoding="async"${malas ? ' loading="lazy"' : ''}>`;
  const pinOf = id => id === 'inventaris' ? 'inv' : id;
  const banner = (id, w, title, ctx, hid, pr) => { const J = logoOf(id, title); return `<div class="banner${J ? ' logo' : ''}" style="--bc:${w.c}">${B.make(id, w, true)}<h2 id="${hid}" style="--n:${title.length}">${J ? logoImg(id, J) : esc(title)}</h2>${ctx ? `<p class="ctx${pr ? ' has-medal' : ''}">${medal(pr)}${esc(ctx)}</p>` : ''}</div>`; };
  function twinkles(id) {
    const g = S.rng(id.length * 131 + id.charCodeAt(0)), cols = ['#fffbea', '#ffe9a0', '#ffd6ec', '#d8ecff'];
    let s = '';
    for (let i = 0; i < 5; i++) {
      const left = i % 2 ? 86 + g() * 12 : 1 + g() * 12, top = 8 + g() * 74, sz = 14 + g() * 16;
      s += `<i class="twk" style="left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;--s:${sz.toFixed(0)}px;--d:${(-g() * 3).toFixed(2)}s"><svg viewBox="-12 -12 24 24"><path d="${S.star4(0, 0, 11)}" fill="${cols[i % 4]}"/></svg></i>`;
    }
    return s;
  }
  const bg = id => `<div class="sec-bg" style="background:${SC.gradOf(id)}"><div class="scene"></div>${twinkles(id)}${SC.floaters(id)}</div>`;

  // HUD
  const ikonDara = '<img class="emb" src="img/ikon-dara.webp" alt="" width="192" height="192" decoding="async">';
  $('#brandMedal').innerHTML = ikonDara;
  $('#exIc').innerHTML = pin('kompas', 1, false);
  $('#replay').innerHTML = ui('replay');
  $('#ghBtn').innerHTML = ui('code');
  $('#ktBtn').innerHTML = ui('mail') + '<b>Contact</b>';
  $('#skip').innerHTML = ui('skip', 2.6);
  if (reduce) $('#replay').hidden = true;

  // beranda
  function hero() {
    const coins = D.koin.map(([n, l, g]) => `<li><span class="ci">${pin(g, 1, false)}</span><b>${esc(n)}</b><small>${esc(l)}</small></li>`).join('');
    const halo = `<svg class="halo" viewBox="-300 -300 600 600" aria-hidden="true">
      <defs><radialGradient id="haloG"><stop offset="0" stop-color="#FBF2E2" stop-opacity=".5"/><stop offset=".6" stop-color="#EBC3D3" stop-opacity=".16"/><stop offset="1" stop-color="#EBC3D3" stop-opacity="0"/></radialGradient></defs>
      <circle r="290" fill="url(#haloG)"/><circle r="232" fill="none" stroke="#FFFBF2" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="2 7"/>
      <circle r="206" fill="none" stroke="#E9D7A8" stroke-opacity=".5" stroke-width="3"/><circle r="198" fill="none" stroke="#FFFBF2" stroke-opacity=".25" stroke-width="1"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="${S.star4(Math.cos(r) * 206, Math.sin(r) * 206, a % 90 ? 7 : 12)}" fill="#F3E6C4"/>`; }).join('')}
    </svg>`;
    const JN = logoOf('dara', D.sapaan + ' ' + D.nama);
    return `<section class="sec hero" id="beranda" data-scene="beranda" aria-labelledby="t-hero">
      ${bg('beranda')}
      <div class="sec-inner hero-grid">
        <div class="hero-art">
          ${halo}
          <div class="seat"><div class="float">${C.moon()}<div class="chibi">${C.dara({ pose: 'sit' })}</div></div></div>
          <div class="buddy"><div class="float2">${C.bot()}</div></div>
        </div>
        <div class="hero-text">
          ${JN ? `<h1 class="name logo" id="t-hero"><img src="img/judul/dara.svg" alt="${esc(JN.baca)}" width="${JN.w}" height="${JN.h}" fetchpriority="high"></h1>` : `<p class="hello">${esc(D.sapaan)}</p><h1 class="name" id="t-hero"><span class="nm-o" aria-hidden="true">${esc(D.nama)}</span><span class="nm-f">${esc(D.nama)}</span><svg class="nm-star" viewBox="-20 -20 40 40" aria-hidden="true"><path d="${A.star4(0, 0, 19)}" fill="#ecca85" stroke="#4A4560" stroke-width="1.6"/></svg><svg class="nm-star2" viewBox="-20 -20 40 40" aria-hidden="true"><path d="${A.star4(0, 0, 19)}" fill="#fff"/></svg></h1>`}
          <p class="role"><span class="ri">${pin('lonceng', 1, false)}</span>${esc(D.peran)}</p>
          <p class="bio">${esc(D.bio)}</p>
          <ul class="coins">${coins}</ul>
          <a class="cta" href="#${esc(D.proyek[0].id)}" data-go><span class="ci">${ui('down', 3)}</span>Start exploring</a>
        </div>
      </div>
      <div class="hint" aria-hidden="true">${ui('down', 3)}${ui('down', 3)}</div>
    </section>`;
  }

  // layar proyek
  const corner = `<svg viewBox="-12 -12 24 24"><path d="${A.star4(0, 0, 11)}" fill="#ecca85" stroke="#8a7350" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  function proj(p, i) {
    const w = p.warna, f = A.frame(p), href = p.demo || p.repo, host = (p.demo && p.situs) || href.replace(/^https?:\/\//, '').replace(/\/$/, '');
    const cta = p.demo ? p.demoLabel : 'View on GitHub';
    const steps = p.langkah.map(([b, t], k) => `<li><span class="num">${['I', 'II', 'III', 'IV'][k]}</span><span class="st"><b>${esc(b)}</b><span class="sd">${esc(t)}</span></span><span class="ok">${ui('check', 3.2)}</span></li>`).join('');
    const rew = p.temuan.map(([n, l, r]) => `<li class="${esc(r)}"><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('');
    const tools = p.alat.map(a => `<li style="--k:${catColor(a)}">${esc(a)}</li>`).join('');
    const pager = D.proyek.map((q, k) => `<li class="${k === i ? 'on' : ''}"></li>`).join('');
    return `<section class="sec proj" id="${esc(p.id)}" data-proj="${i}" data-scene="${esc(p.id)}" style="--a:${w.a};--b:${w.b};--c:${w.c};--d:${w.d};--e:${w.e || w.d}" aria-labelledby="t-${esc(p.id)}">
      ${bg(p.id)}
      <div class="sec-inner">
        <div class="proj-body">
          ${banner(p.id, w, p.judul, p.konteks, 't-' + p.id, p.prestasi)}
          <a class="window" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(cta + ': ' + p.judul)}">
            ${f.bg}<span class="shot"><img src="${esc(p.gambar)}" alt="${esc(p.alt)}" width="1200" height="750" decoding="async"></span>${f.deco}
            <span class="lbl">${ui(p.demo ? 'ext' : 'code')}${esc(host)}</span>
            <span class="go"><i>${ui(p.demo ? 'ext' : 'code', 2.6)}</i>${esc(cta)}</span>
          </a>
          <article class="card">
            <span class="corner c1">${corner}</span><span class="corner c2">${corner}</span><span class="corner c3">${corner}</span><span class="corner c4">${corner}</span>
            <div class="card-top"><span class="tags"><span class="tag">Mission</span>${medal(p.prestasi, 'tag prize')}</span><ol class="pager" aria-label="Project ${i + 1} of ${D.proyek.length}">${pager}</ol></div>
            <p class="misi">${esc(p.tanya)}</p>
            <ol class="steps">${steps}</ol>
            <p class="rew-h">Findings</p>
            <ul class="rewards">${rew}</ul>
            <ul class="tools" aria-label="Tools used">${tools}</ul>
            <div class="acts">${p.demo ? `<a class="btn pri" href="${esc(p.demo)}" target="_blank" rel="noopener"><i>${ui('ext', 2.6)}</i>${esc(p.demoLabel)}</a><a class="btn sec2" href="${esc(p.repo)}" target="_blank" rel="noopener">${ui('code')}Code on GitHub</a>`
              : `<a class="btn pri" href="${esc(p.repo)}" target="_blank" rel="noopener"><i>${ui('code', 2.6)}</i>Code on GitHub</a>`}</div>
          </article>
        </div>
      </div>
    </section>`;
  }

  // koleksi lencana
  function arsip() {
    const t = D.arsip, gh = D.github.replace(/\/$/, ''), s = t.sorotan;
    const kartu = (url, w, it) => `<li style="--bw:${w.d};--ba:${w.a}"><a href="${esc(url)}" target="_blank" rel="noopener"><span class="md">${pin(it.pin)}</span><b>${esc(it.judul).replace(/-/g, '\u2060-\u2060')}</b><small>${esc(it.ket)}</small><em>${esc(it.alat)}</em></a></li>`;
    const items = t.item.map((it, k) => kartu(gh + '/' + it.repo, PAL[k % PAL.length], it)).join('') + (t.semua ? kartu(gh + '?tab=repositories', PAL[t.item.length % PAL.length], t.semua) : '');
    return `<section class="sec arsip" id="arsip" data-scene="arsip" aria-labelledby="t-arsip">
      ${bg('arsip')}
      <div class="sec-inner">
        <div class="sec-head row">${banner('arsip', SECW.arsip, t.judul, '', 't-arsip')}<p class="sub">${esc(t.sub)}</p></div>
        <div class="arsip-grid"><ul class="badges">${items}</ul>
          <a class="rare" href="${esc(gh + '/' + s.repo)}" target="_blank" rel="noopener"><span class="tag">${esc(s.judul)}</span><img src="${esc(s.gambar)}" alt="${esc(s.alt)}" width="900" height="905" loading="lazy" decoding="async"><p>${esc(s.ket)}</p></a>
        </div>
      </div>
    </section>`;
  }

  // galaksi alat
  function inv() {
    const t = D.inventaris, K = D.kategori;
    const legend = Object.values(K).map((c, i) => `<li><svg viewBox="-30 -30 60 60" aria-hidden="true">${window.DECO.setebal(3, () => A.planet(c.planet, c.planet === 'ring' ? 14 : 20, c.warna, i + 3))}</svg>${esc(c.nama)}</li>`).join('');
    const skills = t.keahlian.map(([h, p, g]) => `<div class="skill"><span class="md">${pin(g, 1)}</span><span><b>${esc(h)}</b><span>${esc(p)}</span></span></div>`).join('');
    return `<section class="sec inv" id="inventaris" data-scene="inventaris" aria-labelledby="t-inv">
      ${bg('inventaris')}
      <div class="sec-inner">
        <div class="sec-head row">${banner('inv', SECW.inventaris, t.judul, '', 't-inv')}<p class="sub">${esc(t.sub)}</p></div>
        <div class="inv-grid">
          <div class="galaxy" id="galaxy"><svg id="gal" role="group" aria-label="Planet chart: one planet per tool"></svg><div class="tip" id="tip" aria-live="polite"></div></div>
          <aside class="skills"><ul class="legend">${legend}</ul>${skills}</aside>
        </div>
      </div>
    </section>`;
  }
  let galSel = 0;
  // hp/up = setengah lebar dan tinggi planet, hl = setengah lebar nama
  function ukurPlanet(nodes, svg) {
    const K = D.kategori;
    if (nodes[0].hl == null) {
      const cx = document.createElement('canvas').getContext('2d');
      cx.font = '700 13px ' + getComputedStyle(svg).fontFamily;
      nodes.forEach(n => { n.hl = cx.measureText(n.a.n).width / 2 + 5; });
    }
    nodes.forEach(n => {
      n.hp = Math.max(n.r * (K[n.a.k].planet === 'ring' ? 1.6 : 1) + 5, n.r * .74 + 14);
      n.hw = Math.max(n.hp, n.hl); n.up = Math.max(n.r + 6, n.r * .74 + 14); n.dn = n.r + 26;
    });
  }
  // geser planet yang bertumpuk
  function pisahkan(p, q) {
    if (Math.abs(p.x - q.x) > p.hw + q.hw + 3 || p.y + p.dn + 2 < q.y - q.up || q.y + q.dn + 2 < p.y - p.up) return 0;
    let n = 0;
    for (let u = 0; u < 4; u++) {
      const a = u > 1, b = u & 1, pw = a ? p.hl : p.hp, qw = b ? q.hl : q.hp,
        ox = Math.min(p.x + pw, q.x + qw) - Math.max(p.x - pw, q.x - qw) + 3,
        oy = Math.min(a ? p.y + p.dn : p.y + p.r + 5, b ? q.y + q.dn : q.y + q.r + 5) - Math.max(a ? p.y + p.r + 5 : p.y - p.up, b ? q.y + q.r + 5 : q.y - q.up) + 2;
      if (ox <= 0 || oy <= 0) continue;
      n++;
      if (ox < oy * 1.3) { const s = (q.x >= p.x ? 1 : -1) * ox * .52; p.x -= s; q.x += s; } else { const s = (q.y >= p.y ? 1 : -1) * oy * .52; p.y -= s; q.y += s; }
    }
    return n;
  }
  // laptop: yang terbesar di tengah, sisanya disebar lalu saling dorong
  function susunLaptop(nodes, W, H, TW, TH, svg) {
    let terbaik = null;
    for (let coba = 0; coba < 40; coba++) {
      if (coba && coba % 4 === 0) nodes.forEach(n => { n.r *= .955; });
      ukurPlanet(nodes, svg);
      [...nodes].sort((x, y) => y.r - x.r).forEach((n, j) => { const a = j * 2.4 + (coba % 4) * 1.7, d = Math.sqrt((j + .35) / nodes.length); n.x = W * .53 + Math.cos(a) * d * (W * .5 - n.hw); n.y = H * .52 + Math.sin(a) * d * (H * .5 - n.r); });
      let tabrak = 1;
      for (let it = 0; it < 400 && tabrak; it++) {
        tabrak = 0;
        for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) tabrak += pisahkan(nodes[i], nodes[j]);
        nodes.forEach(n => {
          // pojok kiri atas buat kartu keterangan
          const dx = TW + 16 - (n.x - n.hw), dy = TH + 16 - (n.y - n.up); if (dx > 0 && dy > 0) { if (dx < dy) n.x += dx; else n.y += dy; }
          n.x = Math.max(n.hw + 4, Math.min(W - n.hw - 4, n.x)); n.y = Math.max(n.up + 2, Math.min(H - n.dn, n.y));
        });
      }
      if (!tabrak) return;
      if (!terbaik || tabrak < terbaik[0]) terbaik = [tabrak, nodes.map(n => [n.x, n.y, n.r])];
    }
    nodes.forEach((n, i) => { [n.x, n.y, n.r] = terbaik[1][i]; });
  }
  // HP: planet disusun berbaris
  function susunHP(nodes, W, svg) {
    const g = S.rng(20);
    ukurPlanet(nodes, svg);
    // selang-seling besar kecil
    const q = [...nodes].sort((a, b) => b.r - a.r), antre = [];
    while (q.length) { antre.push(q.shift()); if (q.length) antre.push(q.pop()); }
    let y = 4, balik = false;
    while (antre.length) {
      const baris = []; let sisa = W;
      for (let i = 0; i < antre.length;) if (antre[i].hw * 2 <= sisa || !baris.length) { sisa -= antre[i].hw * 2; baris.push(antre.splice(i, 1)[0]); } else i++;
      if (balik) baris.reverse();
      const tinggi = Math.max(...baris.map(n => n.up + n.dn)), sela = Math.max(0, sisa) / baris.length;
      let x = 0;
      baris.forEach(n => { n.x = x + n.hw + sela * (.2 + g() * .6); n.y = y + n.up + (tinggi - n.up - n.dn) * g(); x += n.hw * 2 + sela; });
      y += tinggi + 2; balik = !balik;
    }
    svg.style.height = Math.ceil(y) + 'px';
    return Math.ceil(y);
  }
  function galaxy() {
    const box = $('#galaxy'), svg = $('#gal'), tip = $('#tip');
    if (!box) return;
    svg.style.height = '';
    const W = svg.clientWidth, pojok = getComputedStyle(tip).position === 'absolute', sempit = W < 560, small = sempit && !pojok;
    let H = svg.clientHeight;
    if (!W || !H) return;
    const K = D.kategori, list = D.inventaris.alat;
    const nodes = list.map((a, i) => ({ a, i, r: (sempit ? 10 : 13) + (sempit ? 8 : 10.5) * Math.sqrt(a.di.length) }));
    if (small) H = susunHP(nodes, W, svg);
    else susunLaptop(nodes, W, H, pojok ? tip.offsetWidth || 250 : -99, pojok ? tip.offsetHeight || 130 : -99, svg);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const orb = [1, .72, .46].map(f => `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${(W * .48 * f).toFixed(0)}" ry="${(H * .4 * f).toFixed(0)}" fill="none" stroke="#B8AFD6" stroke-opacity=".25" stroke-dasharray="3 8"/>`).join('');
    svg.innerHTML = `<g aria-hidden="true">${window.DECO.galaksi(W * (small ? .5 : .54), H * .53, small ? W * .7 : Math.min(W * .56, H * .78), { seed: 9, rot: small ? -38 : -14, pipih: small ? .62 : .56, op: .85, bintang: small ? 260 : 460 })}${orb}</g>` + nodes.map(n => {
      const c = K[n.a.k];
      return `<g class="pl" tabindex="0" role="button" data-i="${n.i}" aria-label="${esc(n.a.n)}, used in ${repo(n.a.di.length)}" transform="translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})">
        <g class="pop">${A.planet(c.planet, n.r, c.warna, n.i + 5)}<circle class="ring-f" r="${(n.r + 8).toFixed(1)}"/></g>
        <text y="${(n.r + 19).toFixed(1)}">${esc(n.a.n)}</text>
        <g transform="translate(${(n.r * .74).toFixed(1)} ${(-n.r * .74).toFixed(1)})"><circle r="11" fill="#fbf3e1" stroke="#c9a76c" stroke-width="1.7"/><text class="cnt" y="4.5">${n.a.di.length}</text></g>
      </g>`;
    }).join('');
    const pos = {};
    nodes.forEach(n => { pos[n.i] = n; });
    const show = i => {
      galSel = i;
      const n = pos[i], a = n.a, c = K[a.k];
      $$('.pl', svg).forEach(g => g.classList.toggle('on', +g.dataset.i === i));
      tip.innerHTML = `<b>${esc(a.n)}</b><small>${esc(c.nama)}</small><p>Used in ${repo(a.di.length)}: ${esc(a.di.join(', '))}.</p>`;
      tip.classList.add('on');
    };
    $$('.pl', svg).forEach(g => { const i = +g.dataset.i; ['mouseenter', 'focus', 'click'].forEach(ev => g.addEventListener(ev, () => show(i))); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(i); } }); });
    show(galSel);
  }

  // jejak
  // balon udara: [titik ke-, lebar, warna, warna kedua, warna pita]
  const BALON = [[1, 104, '#ff9fc4', '#fff3dc'], [4, 128, '#8fb8ff', '#ffffff'], [7, 96, '#ffc873', '#fff6e0', '#e8935a'], [10, 118, '#b9a0ff', '#fff0fa']];
  function jejak() {
    const t = D.jejak;
    const cps = t.item.map((it, k) => {
      return `<li class="cp" data-k="${k}"><span class="pin">${pin(it.ke || it.pin || (it.jenis === 'lomba' ? 'piala' : 'arsip'), 1)}</span>
        <svg class="flag" viewBox="0 0 30 40" aria-hidden="true">${B.H.flag(3, 39, .78, k % 2 ? '#8fb8ff' : '#f08fb8')}</svg>
        <div class="cpcard"><div class="cpt"><time datetime="${esc(it.t)}">${tgl(it.t)}</time>${it.jenis === 'lomba' ? (prOf(it.ke) ? medal(prOf(it.ke), 'lomba prize') : '<span class="lomba">Competition</span>') : ''}</div><b>${esc(it.judul)}</b><span>${esc(it.ket)}</span>${it.ke ? `<a class="see" href="#${esc(it.ke)}" data-jump>See project</a>` : ''}</div></li>`;
    }).join('');
    return `<section class="sec jejak" id="jejak" data-scene="jejak" aria-labelledby="t-jejak">
      ${bg('jejak')}
      <div class="sec-inner">
        <div class="sec-head row">${banner('jejak', SECW.jejak, t.judul, '', 't-jejak')}<p class="sub">${esc(t.sub)}</p></div>
        <div class="road" id="road">
          <svg class="road-svg" id="roadSvg" aria-hidden="true"></svg>
          ${BALON.map(([k, w, c, c2, tua], i) => `<i class="flt balon" data-b="${k}" aria-hidden="true" style="--w:${w}px;--a:fl-bob;--t:${7 + i * 1.3}s;--d:${-i * 2.1}s;--r0:-2deg;--r1:2.5deg"><svg viewBox="-46 -80 92 158">${window.DECO.balon(0, 0, 1, { c, c2, tua })}</svg></i>`).join('')}
          <ol class="cps">${cps}</ol>
          <div class="walker w-bot" id="wBot"><div class="flip"><div class="inner">${C.bot()}</div></div></div>
          <div class="walker w-dara" id="wDara"><div class="flip"><div class="inner">${C.dara({ pose: 'walk', lembar: 1 })}</div></div></div>
        </div>
      </div>
    </section>`;
  }
  const RD = { samples: [], cpL: [], total: 0, cur: -2, size: {}, min: 0, vis: false };
  // posisi di jalan dihitung sendiri, getPointAtLength terlalu lambat
  function titikJalan(pts, naik, turun, tarik) {
    const T = [[pts[0][0], pts[0][1] - naik, 0]], N = pts.length;
    const tambah = (x, y) => { const a = T[T.length - 1]; T.push([x, y, a[2] + Math.hypot(x - a[0], y - a[1])]); };
    tambah(...pts[0]);
    for (let k = 0; k < N - 1; k++) {
      const [x1, y1] = pts[k], [x2, y2] = pts[k + 1];
      for (let i = 1; i <= 160; i++) { const t = i / 160, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; tambah((a + b) * x1 + (c + d) * x2, a * y1 + b * (y1 + tarik) + c * (y2 - tarik) + d * y2); }
    }
    tambah(pts[N - 1][0], pts[N - 1][1] + turun);
    let j = 1;
    return L => {
      while (j < T.length - 1 && T[j][2] < L) j++;
      while (j > 1 && T[j - 1][2] > L) j--;
      const a = T[j - 1], b = T[j], t = Math.min(1, (L - a[2]) / (b[2] - a[2] || 1));
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };
  }
  function layoutRoad() {
    const box = $('#road'), svg = $('#roadSvg');
    if (!box) return;
    const Wc = box.clientWidth, narrow = Wc < 760, items = D.jejak.item, N = items.length;
    // layar sempit: sisakan tempat buat keterangan
    const tumpuk = innerWidth <= 960, gap = narrow ? 210 : 230, top = tumpuk ? 190 : 150, bottom = 150, Hc = top + (N - 1) * gap + bottom;
    box.style.height = Hc + 'px';
    const X = k => narrow ? (k % 2 ? 62 : 34) : (k % 2 ? Wc * .64 : Wc * .36);
    const pts = items.map((_, k) => [X(k), top + k * gap]);
    const awal = tumpuk ? 58 : pts[0][1] - 106;
    let d = `M${pts[0][0]} ${awal}L${pts[0][0]} ${pts[0][1]}`;
    for (let k = 0; k < N - 1; k++) { const [x1, y1] = pts[k], [x2, y2] = pts[k + 1]; d += `C${x1} ${y1 + gap * .55} ${x2} ${y2 - gap * .55} ${x2} ${y2}`; }
    d += `L${pts[N - 1][0]} ${pts[N - 1][1] + 120}`;
    const W1 = narrow ? 34 : 50;
    svg.setAttribute('viewBox', `0 0 ${Wc} ${Hc}`);
    svg.innerHTML = `<defs><linearGradient id="gRoad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${Hc}"><stop offset="0" stop-color="#E6E0F0"/><stop offset=".45" stop-color="#F4E5EB"/><stop offset="1" stop-color="#F6EEE2"/></linearGradient></defs>
      <path class="rd-shadow" d="${d}" stroke-width="${W1 + 8}" transform="translate(0 8)"/>
      <path class="rd-edge" d="${d}" stroke-width="${W1 + 8}"/>
      <path class="rd-face" id="rdFace" d="${d}" stroke-width="${W1}"/>
      <path class="rd-done" id="rdDone" d="${d}"/>
      <path class="rd-line" d="${d}"/>
      <g id="rdSide"></g>`;
    const total = $('#rdFace').getTotalLength(), titik = titikJalan(pts, pts[0][1] - awal, 120, gap * .55);
    RD.total = total; RD.samples = [];
    for (let L = 0; L <= total; L += 4) RD.samples.push([L, ...titik(L)]);
    const done = $('#rdDone'); done.style.strokeDasharray = `${total} ${total}`; done.style.strokeDashoffset = total;
    // hiasan pinggir jalan
    const kiri = box.getBoundingClientRect().left;
    let side = '';
    for (let L = 60, k = 0; L < total - 40; L += narrow ? 150 : 170, k++) {
      const p = titik(L), q = titik(L + 2);
      let nx = -(q[1] - p[1]), ny = q[0] - p[0]; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
      const sgn = k % 2 ? 1 : -1, off = W1 / 2 + 26, y = p[1] + ny * off * sgn;
      let x = p[0] + nx * off * sgn;
      if (narrow && x > Wc * .2) continue;
      if (narrow) x = Math.max(x, 15 - kiri);
      else if (pts.some(([X1, Y1], j) => Math.abs(y - Y1) < 86 && (j % 2 ? x > X1 + 34 : x < X1 - 34))) continue; // tempat kartu
      side += k % 3 === 0 ? B.H.flower(x, y, 10, '#ffffff', '#f6c65f', 5, k * 20) : k % 3 === 1 ? B.H.star(x, y, 8, k * 25) : B.H.sprout(x, y, 1);
    }
    $('#rdSide').innerHTML = side;
    RD.cpL = pts.map(([x, y]) => { let best = 0, bd = 1e9; for (const s of RD.samples) { const dd = Math.hypot(s[1] - x, s[2] - y); if (dd < bd) { bd = dd; best = s[0]; } } return best; });
    $$('.cp', box).forEach((li, k) => {
      li.style.left = pts[k][0] + 'px'; li.style.top = pts[k][1] + 'px';
      li.classList.toggle('l', !narrow && k % 2 === 0); li.classList.toggle('r', narrow || k % 2 === 1);
      const card = $('.cpcard', li);
      card.style.width = narrow ? Math.max(180, Wc - pts[k][0] - 60) + 'px' : '';
    });
    $$('.balon', box).forEach(b => { const k = +b.dataset.b, lb = b.offsetWidth; b.style.left = (k % 2 ? Wc * .15 - lb / 2 : Wc * .87 - lb / 2) + 'px'; b.style.top = pts[k][1] - lb * 1.05 + 'px'; });
    const wd = $('#wDara'), wb = $('#wBot');
    RD.size = { d: [wd.offsetWidth, wd.offsetHeight], b: [wb.offsetWidth, wb.offsetHeight] };
    // mulai dari titik pertama biar tidak nutupin judul
    RD.min = (RD.samples.find(s => s[2] >= RD.size.d[1] + (narrow ? RD.size.b[1] - 22 : -8)) || [0])[0];
    if (!narrow) RD.min = Math.max(RD.min, RD.cpL[0]);
    RD.jarak = narrow ? RD.size.d[1] - 4 : 98;
    RD.cur = -2;
    moveWalkers(true);
  }
  const sampleAt = L => RD.samples[Math.max(0, Math.min(RD.samples.length - 1, Math.round(L / 4)))];
  let walkTimer = 0;
  function moveWalkers(force) {
    const box = $('#road');
    if (!box || !RD.samples.length || (!RD.vis && !force)) return;
    const r = box.getBoundingClientRect(), target = innerHeight * .58 - r.top;
    let lo = 0, hi = RD.samples.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (RD.samples[mid][2] < target) lo = mid + 1; else hi = mid; }
    const L = Math.max(RD.min, RD.samples[lo][0]);
    const place = (el, l, [w, h], flip) => {
      const s = sampleAt(l), s2 = sampleAt(l + 8);
      el.style.transform = `translate3d(${(s[1] - w / 2).toFixed(1)}px,${(s[2] - h + 12).toFixed(1)}px,0)`;
      const dx = s2[1] - s[1];
      if (Math.abs(dx) > .3) flip.style.transform = dx < 0 ? 'scaleX(-1)' : '';
    };
    const wd = $('#wDara'), wb = $('#wBot');
    place(wd, L, RD.size.d, wd.firstElementChild);
    place(wb, Math.max(0, L - RD.jarak), RD.size.b, wb.firstElementChild);
    $('#rdDone').style.strokeDashoffset = RD.total - L;
    let cur = -1;
    RD.cpL.forEach((cl, k) => { if (L >= cl - 6) cur = k; });
    if (cur !== RD.cur) { RD.cur = cur; $$('.cp', box).forEach((li, k) => { li.classList.toggle('done', k <= cur); li.classList.toggle('cur', k === cur); }); }
    if (!force) {
      box.classList.add('moving');
      clearTimeout(walkTimer);
      walkTimer = setTimeout(() => box.classList.remove('moving'), 180);
    }
  }

  // kontak
  function kontak() {
    const t = D.kontak, pij = window.SCENE.pijakan();
    const nodes = [
      ['GitHub', D.github, (D.github || '').replace(/^https?:\/\//, ''), 'github', ''],
      ['Email', D.email ? 'mailto:' + D.email : '', D.email, 'surat', D.email],
      ['LinkedIn', D.linkedin, (D.linkedin || '').replace(/^.*linkedin\.com\//, '').replace(/\/$/, ''), 'linkedin', ''],
      ['CV', D.cv, 'Download PDF', 'cv', '']
    ].filter(n => n[1]).map(([k, href, val, g, copy]) => {
      const buka = k === 'CV' ? ' download' : k === 'Email' ? '' : ' target="_blank" rel="noopener"';
      return `<li><a class="node" href="${esc(href)}"${buka} aria-label="${k}: ${esc(val)}"><span class="md">${pin(g)}</span><span class="nm">${k}</span></a>${copy ? `<button class="copy" type="button" data-copy="${esc(copy)}">Copy email</button>` : ''}</li>`;
    }).join('');
    return `<section class="sec kontak" id="kontak" data-scene="kontak" aria-labelledby="t-kontak">
      ${bg('kontak')}
      <div class="sec-inner kontak-grid">
        <div class="kontak-art"><div class="float"><i class="pijak">${pij[0]}</i>${C.dara({ pose: 'wave', lembar: 1 })}<i class="pijak">${pij[1]}</i></div><div class="k-bot"><div class="float2">${C.bot()}</div></div></div>
        <div>
          <div class="sec-head">${banner('kontak', SECW.kontak, t.judul, '', 't-kontak')}<p class="sub">${esc(t.sub)}</p></div>
          <ul class="nodes">${nodes}</ul>
          <p class="note" aria-live="polite"></p>
        </div>
      </div>
      <p class="foot">© ${new Date().getFullYear()} ${esc(D.nama)}</p>
    </section>`;
  }

  // rakit halaman
  const main = $('#main');
  main.innerHTML = hero() + D.proyek.map(proj).join('') + arsip() + inv() + jejak() + kontak();
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    const note = $('.kontak .note');
    try { await navigator.clipboard.writeText(b.dataset.copy); note.textContent = 'Email address copied.'; }
    catch (e) { note.textContent = `Couldn’t copy automatically. The address is ${b.dataset.copy}`; }
  }));
  const SECS = $$('.sec');
  SECS.forEach(s => { s._w = colorsOf(s.id); });
  function renderScenes() { SECS.forEach((s, i) => SC.render(s, SECS[i + 1])); }

  // menu bawah
  const MENU = [['beranda', 'Home']].concat(D.proyek.map(p => [p.id, p.label])).concat([['arsip', 'Badges'], ['inventaris', 'Galaxy'], ['jejak', 'Trail'], ['kontak', 'Contact']]);
  const iconFor = (id, kecil) => id === 'beranda' ? ikonDara : pin(pinOf(id), kecil, false);
  const dock = $('#dock');
  const mid = (MENU.length - 1) / 2;
  dock.innerHTML = `<ul>${MENU.map(([id, l], k) => `<li style="--y:${(Math.pow((k - mid) / mid, 2) * 8).toFixed(1)}px"><a href="#${id}" data-jump data-id="${id}" aria-label="${esc(l)}">${iconFor(id, 1)}</a><span class="lb" aria-hidden="true">${esc(l)}</span></li>`).join('')}</ul>`;

  // eksplorasi
  const exPct = $('#exPct'), exBar = $('#exBar'), explore = $('#explore'), unlockEl = $('#unlock');
  let maxP = 0, unlocked = false;
  // yang dihitung cuma bagian yang benar-benar dilihat
  const SEG = 200, seen = new Uint8Array(SEG);
  let seenN = 0, seen0 = 0, prevY = null;
  function explored(y) {
    const H = document.documentElement.scrollHeight, dekat = prevY !== null && Math.abs(y - prevY) < innerHeight * 4;
    const a = dekat ? Math.min(y, prevY) : y, b = (dekat ? Math.max(y, prevY) : y) + innerHeight + 1;
    prevY = y;
    for (let i = Math.max(0, Math.floor(a / H * SEG)), n = Math.min(SEG, Math.ceil(b / H * SEG)); i < n; i++) if (!seen[i]) { seen[i] = 1; seenN++; }
    if (!seen0) seen0 = seenN;
    return seenN >= SEG ? 1 : (seenN - seen0) / (SEG - seen0);
  }
  try { unlocked = localStorage.getItem('dara-menu') === '1'; } catch (e) {}
  const setPct = p => { const v = Math.round(p * 100); exPct.textContent = v + '%'; exBar.style.transform = `scaleX(${v / 100})`; explore.setAttribute('aria-valuenow', v); };
  function openDock(celebrate) {
    document.body.classList.add('unlocked');
    explore.classList.add('full'); maxP = 1; setPct(1);
    if (!celebrate || !anim) { dock.classList.add('open'); return; }
    unlockEl.innerHTML = `<div class="uc">${ikonDara}<b>100% explored</b></div>`;
    window.FX.burst(SECW.beranda);
    const uc = $('.uc', unlockEl);
    G.timeline()
      .set(unlockEl, { visibility: 'visible' })
      .fromTo(uc, { scale: 0, rotation: -40, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .7, ease: 'back.out(2)' })
      .to(uc, { y: 70, scale: .25, opacity: 0, duration: .6, ease: 'power2.in' }, '+=1.1')
      .add(() => dock.classList.add('open'))
      .fromTo('.dock li', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: .05, duration: .4, ease: 'back.out(2.4)' }, '+=.1')
      .set(unlockEl, { visibility: 'hidden' });
  }
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try { localStorage.setItem('dara-menu', '1'); } catch (e) {}
    openDock(true);
  }
  let lastY = 0, ticking = false;
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight, y = window.scrollY;
    if (!unlocked) { const p = explored(y); if (p > maxP + .004 || p >= .985) { maxP = Math.max(maxP, p); setPct(maxP); } if (maxP >= .985) unlock(); }
    if (dock.classList.contains('open')) { const dy = y - lastY; if (Math.abs(dy) > 6) { dock.classList.toggle('away', dy > 0 && y < h - 40); lastY = y; } } else lastY = y;
    moveWalkers();
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
  addEventListener('mousemove', e => { if (e.clientY > innerHeight - 110 && dock.classList.contains('away')) dock.classList.remove('away'); }, { passive: true });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { RD.vis = e.isIntersecting; if (RD.vis) moveWalkers(true); }), { rootMargin: '200px 0px' }).observe($('#road'));
  else RD.vis = true;

  // lompat antarbagian
  async function jump(id, smooth) {
    const el = document.getElementById(id);
    if (!el) return;
    if (smooth || !anim) { el.scrollIntoView({ behavior: anim ? 'smooth' : 'auto' }); return; }
    await window.FX.cover(colorsOf(id), iconFor(id));
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    prevY = window.scrollY;
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-jump],[data-go]');
    if (!a) return;
    e.preventDefault();
    jump(a.getAttribute('href').slice(1), a.hasAttribute('data-go'));
  });
  $('#replay').addEventListener('click', () => { window.scrollTo(0, 0); if (window.playIntro) window.playIntro(); });

  // animasi masuk
  const enterTl = {};
  function buildEnter(sec) {
    const tl = G.timeline({ paused: true });
    if (sec.classList.contains('proj')) {
      tl.from($('.banner', sec), { x: -90, opacity: 0, duration: .7, ease: 'back.out(1.5)' })
        .from($('.banner .banner-emb', sec), { rotation: -120, scale: .4, duration: .85, ease: 'back.out(1.8)' }, 0)
        .from($$('.pager li', sec), { scale: 0, stagger: .05, duration: .3, ease: 'back.out(3)' }, .9)
        .from($('.window', sec), { scale: .86, opacity: 0, duration: .8, ease: 'back.out(1.4)' }, .1)
        .fromTo($('.shot', sec), { clipPath: 'circle(0% at 50% 45%)' }, { clipPath: 'circle(80% at 50% 45%)', duration: 1, ease: 'power2.inOut' }, .35)
        .from($('.frame-deco', sec), { opacity: 0, duration: .6 }, .6)
        .from($('.card', sec), { y: 60, opacity: 0, duration: .7, ease: 'power3.out' }, .2)
        .from($$('.steps li', sec), { y: 18, opacity: 0, stagger: .09, duration: .45, ease: 'power2.out' }, .55)
        .from($$('.rewards li', sec), { scale: .5, opacity: 0, stagger: .09, duration: .55, ease: 'back.out(2.2)' }, .85)
        .from($$('.ok', sec), { scale: 0, stagger: .1, duration: .35, ease: 'back.out(3)' }, 1.05)
        // gerakkan pembungkusnya, .btn sudah punya transition sendiri
        .from($$('.tools li, .acts', sec), { y: 10, opacity: 0, stagger: .04, duration: .35 }, 1.1);
    } else if (sec.id === 'arsip') {
      tl.from($('.sec-head', sec), { x: -80, opacity: 0, duration: .7, ease: 'back.out(1.5)' })
        .from($$('.badges li', sec), { scale: .4, opacity: 0, stagger: .05, duration: .5, ease: 'back.out(2)' }, .2)
        .from($('.rare', sec), { rotation: 6, y: 60, opacity: 0, duration: .8, ease: 'back.out(1.6)' }, .35);
    } else if (sec.id === 'inventaris') {
      tl.from($('.sec-head', sec), { x: -80, opacity: 0, duration: .7, ease: 'back.out(1.5)' })
        .from($$('.pl .pop', sec), { scale: 0, transformOrigin: '50% 50%', stagger: .045, duration: .55, ease: 'back.out(2.2)' }, .2)
        .from($$('.skill, .legend', sec), { y: 30, opacity: 0, stagger: .06, duration: .5, ease: 'power3.out' }, .3);
    } else if (sec.id === 'jejak' || sec.id === 'kontak') {
      tl.from($('.sec-head', sec), { x: -80, opacity: 0, duration: .7, ease: 'back.out(1.5)' });
      if (sec.id === 'kontak') tl.from($('.kontak-art', sec), { y: 80, opacity: 0, duration: .8, ease: 'back.out(1.6)' }, .1).from($$('.nodes li', sec), { scale: .5, opacity: 0, stagger: .08, duration: .5, ease: 'back.out(2.2)' }, .3);
    }
    return tl;
  }
  function activate(sec) {
    SECS.forEach(s => { if (s !== sec) s.classList.remove('on'); });
    sec.classList.add('on');
    $$('.dock a').forEach(a => a.classList.toggle('on', a.dataset.id === sec.id));
    if (window.METEOR) window.METEOR.set(!!NIGHT[sec.id]);
    if (enterTl[sec.id] && !sec.dataset.seen) { sec.dataset.seen = '1'; enterTl[sec.id].play(); }
  }
  // kedip
  if (!reduce) setInterval(() => {
    if (document.hidden) return;
    $$('.sec.on svg.dara, .sec.on svg.bot').forEach(s => { s.classList.add('blink'); setTimeout(() => s.classList.remove('blink'), 170); });
  }, 4300);

  function layoutAll() { galaxy(); layoutRoad(); renderScenes(); if (ST) ST.refresh(); }
  let rz = 0, lastW = innerWidth;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (Math.abs(innerWidth - lastW) > 2 || !SECS[0].querySelector('.scene svg')) { lastW = innerWidth; layoutAll(); } }, 180); });

  galaxy();
  layoutRoad();
  renderScenes();
  if (G && ST) {
    G.registerPlugin(ST);
    SECS.forEach(sec => {
      if (anim && sec.id !== 'beranda') enterTl[sec.id] = buildEnter(sec);
      ST.create({ trigger: sec, start: 'top 60%', end: 'bottom 40%', onToggle: self => { if (self.isActive) activate(sec); } });
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { galaxy(); layoutRoad(); renderScenes(); if (ST) ST.refresh(); });
  // judul lain dimuat belakangan, dari yang paling jauh
  const siapkanJudul = () => $$('img[src^="img/judul/"][loading]').reverse().forEach((g, i) => setTimeout(() => { g.loading = 'eager'; }, 100 * i));
  if (document.readyState === 'complete') siapkanJudul(); else addEventListener('load', siapkanJudul);

  window.APP = {
    jump,
    enter(fast) {
      document.body.classList.add('ready');
      document.documentElement.style.overflow = '';
      if (anim) {
        const k = fast ? .6 : 1;
        G.fromTo('.hud > *', { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: .6 * k, stagger: .08, ease: 'back.out(1.6)' });
        G.fromTo('.hero .halo', { scale: .3, opacity: 0 }, { scale: 1, opacity: 1, duration: .9 * k, ease: 'back.out(1.6)' });
        G.fromTo('.hero .seat', { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: .9 * k, ease: 'back.out(1.5)', delay: .12 * k });
        G.fromTo('.hero .buddy', { x: 90, opacity: 0, rotation: 30 }, { x: 0, opacity: 1, rotation: 0, duration: .9 * k, ease: 'back.out(1.8)', delay: .28 * k });
        G.fromTo('.hero-text > *', { x: 46, opacity: 0 }, { x: 0, opacity: 1, duration: .6 * k, stagger: .07 * k, delay: .2 * k, ease: 'power3.out' });
      }
      if (unlocked) openDock(false);
      const h = location.hash.slice(1);
      if (h && h !== 'beranda' && document.getElementById(h)) setTimeout(() => jump(h, false), 300);
      onScroll();
    },
    hide() { document.body.classList.remove('ready'); document.documentElement.style.overflow = 'hidden'; }
  };
}
