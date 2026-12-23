// Bikin ikon kepala dari avatar. Jalankan: npm i playwright, lalu node tools/bikin-ikon.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const akar = path.join(__dirname, '..'), baca = f => fs.readFileSync(path.join(akar, 'js', f), 'utf8');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 192, height: 192 } });
  await p.setContent('<body style="margin:0;background:transparent"><div id="x" style="width:192px;height:192px"></div>');
  for (const f of ['shape.js', 'chara.js']) await p.addScriptTag({ content: baca(f) });
  await p.evaluate(() => {
    const isi = window.CHARA.dara({ pose: 'sit', ikon: 1 }).replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
    document.getElementById('x').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -73 436 436" width="192" height="192" style="display:block"><defs><clipPath id="kp"><path d="M-20 -90H440V196H364A154 154 0 0 1 56 196H-20Z"/></clipPath>
      <radialGradient id="lg" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#ffe3f2"/><stop offset=".6" stop-color="#c3a8f2"/><stop offset="1" stop-color="#7a5ad8"/></radialGradient></defs>
      <circle cx="210" cy="196" r="158" fill="url(#lg)" stroke="#fff3d2" stroke-width="13"/><g clip-path="url(#kp)">${isi}</g>
      <path d="M52 196A158 158 0 0 0 368 196" fill="none" stroke="#fff3d2" stroke-width="13" stroke-linecap="round"/></svg>`;
  });
  await p.waitForTimeout(150);
  await p.screenshot({ path: path.join(akar, 'img', 'ikon-dara.png'), omitBackground: true }); await b.close();
})();
// hasilnya PNG 192px, lalu disalin jadi webp dan dikecilkan ke 96px
