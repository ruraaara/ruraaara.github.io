// Meteor, cuma jalan saat bagian malam kelihatan
window.METEOR = (() => {
  const S = window.SHP, layer = document.getElementById('meteors');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLS = [['#9fe3ff', '#5f8bff'], ['#ffc4e6', '#a98bff'], ['#ffe9a0', '#ff9f5c'], ['#b8fff0', '#5fc8e8']];
  let on = false, timer = 0;
  function spawn() {
    if (!on || document.hidden || !layer) return;
    const [c1, c2] = COLS[Math.floor(Math.random() * COLS.length)];
    const len = 170 + Math.random() * 170, w = 3.4 + Math.random() * 1.8, ang = 20 + Math.random() * 24, rad = ang * Math.PI / 180;
    const el = document.createElement('div');
    el.className = 'meteor';
    el.innerHTML = `<svg viewBox="${-len - 12} -34 ${len + 46} 68" width="${len + 46}" height="68" style="left:${-len - 12}px">${S.meteor(len, w, c1, c2, Math.random() * 97, ang)}</svg>`;
    const x0 = innerWidth * (.08 + Math.random() * .7), y0 = innerHeight * Math.random() * .4 - 30;
    const dist = innerWidth * (.35 + Math.random() * .25), x1 = x0 + Math.cos(rad) * dist, y1 = y0 + Math.sin(rad) * dist;
    layer.appendChild(el);
    const a = el.animate([
      { transform: `translate(${x0}px,${y0}px) rotate(${ang}deg) scale(.5)`, opacity: 0 },
      { opacity: 1, offset: .18 },
      { opacity: 1, offset: .72 },
      { transform: `translate(${x1}px,${y1}px) rotate(${ang}deg) scale(1)`, opacity: 0 }
    ], { duration: 1000 + Math.random() * 600, easing: 'cubic-bezier(.25,.1,.45,1)' });
    a.onfinish = () => el.remove();
  }
  function loop() { spawn(); timer = setTimeout(loop, 2400 + Math.random() * 3200); }
  return {
    set(night) {
      if (reduce || !layer) return;
      if (night && !on) { on = true; clearTimeout(timer); timer = setTimeout(loop, 700); }
      else if (!night && on) { on = false; clearTimeout(timer); }
    }
  };
})();
