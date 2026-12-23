// Plugin Figma buat merapikan dan bikin aset. Pasang: Plugins > Development > Import plugin from manifest
const BATCH1 = 'Aset Genshin · Batch 1 (tutorial)', BATCH2 = 'Aset Genshin · Batch 2 (tutorial)';

async function main() {
  const page = figma.root.children.find(p => p.name.indexOf('2 ·') === 0) || figma.currentPage;
  await figma.setCurrentPageAsync(page);

  const R2 = n => Math.round(n * 100) / 100;
  const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
  const rgba = (h, a = 1) => Object.assign(hex(h), { a });
  const linLR = (c0, c1) => ({ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: rgba(c0) }, { position: 1, color: rgba(c1) }] });
  const linTB = (c0, c1) => ({ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: rgba(c0) }, { position: 1, color: rgba(c1) }] });
  const solid = (h, o = 1) => ({ type: 'SOLID', color: hex(h), opacity: o });
  const rng = seed => { let s = seed % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  function closedPath(P) { const N = P.length; let d = `M ${R2(P[0][0])} ${R2(P[0][1])}`; for (let i = 0; i < N; i++) { const p0 = P[(i - 1 + N) % N], p1 = P[i], p2 = P[(i + 1) % N], p3 = P[(i + 2) % N]; d += ` C ${R2(p1[0] + (p2[0] - p0[0]) / 6)} ${R2(p1[1] + (p2[1] - p0[1]) / 6)} ${R2(p2[0] - (p3[0] - p1[0]) / 6)} ${R2(p2[1] - (p3[1] - p1[1]) / 6)} ${R2(p2[0])} ${R2(p2[1])}`; } return d + ' Z'; }
  function openPath(P) { let d = `M ${R2(P[0][0])} ${R2(P[0][1])}`; for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || P[i + 1]; d += ` C ${R2(p1[0] + (p2[0] - p0[0]) / 6)} ${R2(p1[1] + (p2[1] - p0[1]) / 6)} ${R2(p2[0] - (p3[0] - p1[0]) / 6)} ${R2(p2[1] - (p3[1] - p1[1]) / 6)} ${R2(p2[0])} ${R2(p2[1])}`; } return d; }
  const polyPath = (P, close = true) => 'M ' + P.map(p => R2(p[0]) + ' ' + R2(p[1])).join(' L ') + (close ? ' Z' : '');
  const T = (P, ox, oy, s = 1) => P.map(([x, y]) => [ox + x * s, oy + y * s]);
  const circ = (cx, cy, rx, ry = rx, n = 24) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; P.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return P; };
  function ell(cx, cy, rx, ry, rot = 0) { const a0 = rot * Math.PI / 180; return circ(0, 0, rx, ry, 18).map(([x, y]) => [cx + x * Math.cos(a0) - y * Math.sin(a0), cy + x * Math.sin(a0) + y * Math.cos(a0)]); }
  function outline(items, grow = 0) {
    const E = items.map(([x, y, rx, ry]) => [x, y, Math.max(1, rx + grow), Math.max(1, (ry || rx) + grow)]);
    let wx = 0, wy = 0, ws = 0; E.forEach(([x, y, rx, ry]) => { const a = rx * ry; wx += x * a; wy += y * a; ws += a; });
    const cx = wx / ws, cy = wy / ws, pts = [];
    E.forEach(([x, y, rx, ry], k) => { const n = Math.max(28, Math.round((rx + ry) * .9)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; if (E.every(([x2, y2, rx2, ry2], j) => j === k || ((px - x2) / rx2) ** 2 + ((py - y2) / ry2) ** 2 > 1.002)) pts.push([px, py, Math.atan2(py - cy, px - cx)]); } });
    pts.sort((a, b) => a[2] - b[2]);
    const step = Math.min(...E.map(e => Math.min(e[2], e[3]))) * .38, sm = [];
    pts.forEach(p => { const q = sm[sm.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= step) sm.push([p[0], p[1]]); });
    while (sm.length > 4 && Math.hypot(sm[0][0] - sm[sm.length - 1][0], sm[0][1] - sm[sm.length - 1][1]) < step * .6) sm.pop();
    return sm;
  }
  function sample(P, n) { const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || P[i + 1]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } } out.push(P[P.length - 1].slice(0, 2)); return out; }
  function limbPts(P, wf, n = 10) { const S = sample(P, n), N = S.length, A = [], B = []; for (let i = 0; i < N; i++) { const a = S[Math.max(0, i - 1)], b = S[Math.min(N - 1, i + 1)]; let nx = a[1] - b[1], ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m; const w = Math.max(.15, wf(i / (N - 1))) / 2; A.push([S[i][0] + nx * w, S[i][1] + ny * w]); B.push([S[i][0] - nx * w, S[i][1] - ny * w]); } return A.concat(B.reverse()).filter((_, i) => i % 2 === 0); }
  function vec(parent, d, name, fills, strokes, sw, align) { const v = figma.createVector(); v.name = name; v.vectorPaths = [{ windingRule: 'NONZERO', data: d }]; v.fills = fills || []; if (strokes) { v.strokes = strokes; v.strokeWeight = sw; v.strokeCap = 'ROUND'; v.strokeJoin = 'ROUND'; v.strokeAlign = align || 'CENTER'; } else v.strokes = []; parent.appendChild(v); return v; }
  const line = (parent, P, name, c, w, o = 1) => vec(parent, openPath(P), name, [], [solid(c, o)], w);
  function tut(parent, d, o, name = '') {
    const g = o.dir === 'TB' ? linTB : linLR, out = [];
    if (o.rw) out.push(vec(parent, d, (name + ' bingkai luar').trim(), [], [g(o.rim0, o.rim1)], o.rw, 'OUTSIDE'));
    out.push(vec(parent, d, (name + ' isi dalam').trim(), [g(o.in0, o.in1)]));
    if (o.contour !== false && o.cream) { out.push(vec(parent, d, (name + ' kontur krem').trim(), [], [solid(o.cream)], (o.inset || 2) + (o.cw || 1), 'INSIDE')); out.push(vec(parent, d, (name + ' penutup kontur').trim(), [], [g(o.in0, o.in1)], o.inset || 2, 'INSIDE')); }
    return out;
  }
  // efeknya disalin dari daun contoh
  const DEFAULT_FX = [{ type: 'TEXTURE', visible: true, noiseSize: 1.5, radius: 4, clipToShape: false }, { type: 'NOISE', noiseType: 'MONOTONE', visible: true, color: { r: 1, g: 1, b: 1, a: .1 }, noiseSize: 1, density: 1 }];
  const cleanFx = e => {
    if (e.type === 'NOISE') { const n = { type: 'NOISE', noiseType: e.noiseType, visible: e.visible, color: { r: e.color.r, g: e.color.g, b: e.color.b, a: e.color.a }, noiseSize: e.noiseSize, density: e.density }; if (e.noiseType === 'DUOTONE') n.secondaryColor = Object.assign({}, e.secondaryColor); if (e.noiseType === 'MULTITONE') n.opacity = e.opacity; return n; }
    if (e.type === 'TEXTURE') return { type: 'TEXTURE', visible: e.visible, noiseSize: e.noiseSize, radius: e.radius, clipToShape: e.clipToShape };
    const c = Object.assign({}, e); delete c.boundVariables; return c;
  };
  const atlas1 = page.children.find(n => n.type === 'FRAME' && n.name === BATCH1);
  const groups1 = atlas1 ? atlas1.findAll(n => n.type === 'GROUP') : [];
  const olive = groups1.find(g => g.name === 'daun pinus olive');
  const REF = olive && olive.effects.length ? olive.effects.map(cleanFx) : DEFAULT_FX;
  const fxFor = (noiseHex) => REF.map(e => e.type === 'NOISE' ? Object.assign({}, e, { color: Object.assign(hex(noiseHex), { a: e.color.a }) }) : Object.assign({}, e));

  // batch 1
  let applied = 0;
  for (const g of groups1) {
    if (g === olive || !g.effects.some(e => e.type === 'NOISE' || e.type === 'TEXTURE')) continue;
    const own = g.effects.find(e => e.type === 'NOISE');
    g.effects = REF.map(e => e.type === 'NOISE' && own ? Object.assign({}, e, { color: { r: own.color.r, g: own.color.g, b: own.color.b, a: e.color.a } }) : Object.assign({}, e));
    applied++;
  }

  // batch 2
  for (const n of page.children.slice()) if (n.type === 'FRAME' && n.name === BATCH2) n.remove();
  const atlas = figma.createFrame(); atlas.name = BATCH2; atlas.fills = []; atlas.clipsContent = false;
  page.appendChild(atlas);
  atlas.x = atlas1 ? atlas1.x : 2520; atlas.y = atlas1 ? atlas1.y + atlas1.height + 120 : 700;
  let cx = 0, cy = 0, rowH = 0;
  const cells = [];
  function cell(name, w, h) { if (cx + w > 1600) { cx = 0; cy += rowH + 40; rowH = 0; } const f = figma.createFrame(); f.name = name; f.fills = []; f.clipsContent = false; f.resize(w, h); f.x = cx; f.y = cy; atlas.appendChild(f); cx += w + 40; rowH = Math.max(rowH, h); cells.push(f); return f; }
  function finish(f, nodes, name, noiseHex) { const g = figma.group(nodes, f); g.name = name; g.effects = noiseHex ? fxFor(noiseHex) : []; return g; }
  function maskGroup(f, maskD, items, name) { const m = vec(f, maskD, 'mask', [solid('#000000')]); m.isMask = true; const g = figma.group([m].concat(items), f); g.name = name; return g; }

  const PAL = {
    lonceng: { rim0: '#272a7a', rim1: '#3d42a6', in0: '#5763dc', in1: '#e9e6ff', cream: '#f6f3ff', dir: 'TB' },
    daunTua: { rim0: '#1d4b38', rim1: '#2f6b52', in0: '#3d8a68', in1: '#6fb88f', cream: '#cdeccf' },
    daunMuda: { rim0: '#3b7a4e', rim1: '#5a9a68', in0: '#86cf9e', in1: '#c4ecc8', cream: '#f0fff0' },
    gunung: { rim0: '#2a2060', rim1: '#3f338a', in0: '#a79df0', in1: '#6458be', cream: '#e6e0ff' },
    benangPink: { rim0: '#8e2a6e', rim1: '#b04a8c', in0: '#ff9fcf', in1: '#ffd6ea', cream: '#fff0f8' },
    benangUngu: { rim0: '#5a3a9e', rim1: '#7556bf', in0: '#b9a2ff', in1: '#e6dcff', cream: '#f6f0ff' },
    ikan: { rim0: '#2c5fa8', rim1: '#3f78c4', in0: '#6fbcf0', in1: '#c4e8ff', cream: '#eef9ff' },
    kaki: { rim0: '#8e2a6e', rim1: '#a8438a', in0: '#ffb3d9', in1: '#ffe0ef', cream: '#fff4fa' },
    kertas: { rim0: '#8a5a2a', rim1: '#a7753e', in0: '#efd39a', in1: '#fff6dc', cream: '#ffffff' },
    batu: { rim0: '#262260', rim1: '#3b3680', in0: '#7f7ab8', in1: '#b9b5e2', cream: '#dcd9f5' },
    planet: { rim0: '#14404a', rim1: '#1f5f68', in0: '#bfeee6', in1: '#3f9ea0', cream: '#e6fffb' },
    bulan: { rim0: '#8a6a1a', rim1: '#a98426', in0: '#f6dc8e', in1: '#fff6d6', cream: '#fffbea' },
    peach: { rim0: '#8a4a3a', rim1: '#a8604c', in0: '#f2b8a0', in1: '#ffe2d6', cream: '#fff3ec' },
    lila: { rim0: '#4a3a8e', rim1: '#5f4fa8', in0: '#c9b8ff', in1: '#efe8ff', cream: '#fbf8ff' },
    hortBiru: { rim0: '#2c3f9a', rim1: '#3f55b8', in0: '#8fb4ff', in1: '#dce8ff' },
    hortPink: { rim0: '#8e2a56', rim1: '#a8436e', in0: '#f6b4d2', in1: '#ffe4f0' },
    amplop: { rim0: '#3d55b8', rim1: '#5268c8', in0: '#e6eafb', in1: '#ffffff', cream: '#ffffff' },
    hati: { rim0: '#8e2a56', rim1: '#a8436e', in0: '#ff8fbf', in1: '#ffd0e4', cream: '#fff0f6' },
    lampion: { rim0: '#7a2e10', rim1: '#9a4418', in0: '#ff9f4a', in1: '#ffd27a', cream: '#ffe9b8' },
    lampionLangit: { rim0: '#7a2e10', rim1: '#a3461a', in0: '#ff9a4a', in1: '#ffe6a6', cream: '#fff2c8', dir: 'TB' },
    semak: { rim0: '#1f5a3a', rim1: '#2f7a4e', in0: '#5fb07a', in1: '#a8e0b0', cream: '#e4f8e0' },
    bungaKecil: { rim0: '#b9488a', rim1: '#c96aa0', in0: '#ffffff', in1: '#ffe3f3' }
  };
  const W = (o, rw, inset, cw) => Object.assign({}, o, { rw, inset, cw });
  const Wn = (o, rw) => Object.assign({}, o, { rw, contour: false });

  function firework(name, c, c2, ln) {
    const f = cell(name, 180, 180), X = 90, Y = 90, r = 78, nodes = [];
    nodes.push(vec(f, closedPath(circ(X, Y, r * .9)), 'cahaya', [solid(c, .14)]));
    for (let i = 0; i < 16; i++) {
      const a = (-90 + i * 22.5) * Math.PI / 180, lg = i % 2 === 0, R = r * (lg ? 1 : .64), r0 = r * (lg ? .2 : .26), wd = r * (lg ? .13 : .1), ca = Math.cos(a), sa = Math.sin(a);
      const sp = [[X + ca * r0, Y + sa * r0], [X + ca * (r0 + R) / 2, Y + sa * (r0 + R) / 2], [X + ca * R, Y + sa * R]];
      nodes.push(vec(f, closedPath(limbPts(sp, t => wd * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.45)), .75), 6)), 'sinar ' + (i + 1), [solid(lg ? c : c2)], [solid(ln)], 1.4, 'OUTSIDE'));
      nodes.push(vec(f, closedPath(circ(X + ca * R * 1.14, Y + sa * R * 1.14, r * (lg ? .05 : .036), undefined, 10)), 'titik ' + (i + 1), [solid(lg ? c : c2)]));
    }
    nodes.push(vec(f, closedPath(circ(X, Y, r * .14)), 'inti', [solid('#fff6dc')], [solid(ln)], 1.4, 'OUTSIDE'));
    nodes.push(vec(f, polyPath([[X, Y - 24], [X + 5, Y - 5], [X + 24, Y], [X + 5, Y + 5], [X, Y + 24], [X - 5, Y + 5], [X - 24, Y], [X - 5, Y - 5]]), 'kilau', [solid('#ffffff')]));
    return finish(f, nodes, name, null);
  }
  firework('kembang-api/emas', '#ffd36b', '#ff8f5a', '#7a2e14');
  firework('kembang-api/pink', '#ffb8da', '#ffd36b', '#7a2450');

  { const f = cell('lampion-langit', 80, 100), X = 40, Y = 52, n = [];
    n.push(vec(f, closedPath(circ(X, Y + 4, 34)), 'cahaya', [solid('#ffe9a8', .22)]));
    n.push(...tut(f, closedPath(T([[-16, -21], [-8, -27], [0, -28.5], [8, -27], [16, -21], [14.4, -1], [12.6, 18], [6, 21.5], [0, 22.5], [-6, 21.5], [-12.6, 18], [-14.4, -1]], X, Y)), W(PAL.lampionLangit, 2.2, 2.6, 1.3), 'badan'));
    n.push(line(f, T([[-5, -26], [-4.2, 0], [-3.6, 20]], X, Y), 'rusuk kiri', '#b4521e', 1.3, .6), line(f, T([[5, -26], [4.2, 0], [3.6, 20]], X, Y), 'rusuk kanan', '#b4521e', 1.3, .6));
    n.push(vec(f, closedPath(ell(X, Y + 19.5, 10, 3)), 'mulut', [solid('#7a3a1a')]), vec(f, closedPath(ell(X, Y + 16, 4.6, 3)), 'api', [solid('#fffbe0')]));
    finish(f, n, 'lampion langit', '#ffe6a6'); }

  { const f = cell('gunung/ungu', 230, 190), bx = 115, by = 184, h = 172, wd = 210, P = [[-.5, 0], [-.4, .3], [-.24, .48], [-.14, .8], [-.06, 1], [.03, 1], [.12, .86], [.16, .66], [.26, .58], [.36, .48], [.42, .26], [.5, 0]].map(([u, v]) => [bx + u * wd, by - v * h]);
    const n = tut(f, closedPath(P), W(PAL.gunung, 2.6, 4, 1.6), 'gunung');
    [[[-.32, .36], [-.14, .44], [.02, .36]], [[-.2, .64], [-.08, .71], [.05, .63]], [[.12, .34], [.26, .4], [.38, .28]], [[.16, .56], [.22, .6], [.3, .54]]].forEach((L, i) => n.push(line(f, L.map(([u, v]) => [bx + u * wd, by - v * h]), 'lapisan batu ' + (i + 1), '#e6e0ff', 2, .75)));
    n.push(line(f, [[-.47, .05], [-.38, .3], [-.22, .48], [-.13, .8], [-.05, .97]].map(([u, v]) => [bx + u * wd, by - v * h]), 'cahaya punggung', '#ffd59a', 2.2, .9));
    finish(f, n, 'gunung ungu', '#e6e0ff'); }

  { const f = cell('bunga-lonceng/biru', 90, 112), X = 45, Y = 14, s = 3.2, n = [];
    n.push(line(f, T([[0, 22], [0, 30]], X, Y, s), 'putik', '#c9c4f6', 3));
    n.push(vec(f, closedPath(circ(X, Y + 30.8 * s, 5.4)), 'kepala putik', [solid('#ffd76b')], [solid('#2a2a7e')], 1.4, 'OUTSIDE'));
    n.push(...tut(f, closedPath(T([[-4, 0], [-6.5, 5], [-8.6, 10], [-9, 15], [-10.5, 18.8], [-13.5, 20.5], [-8.5, 21], [-6, 19.2], [-3, 23], [0, 25.5], [3, 23], [6, 19.2], [8.5, 21], [13.5, 20.5], [10.5, 18.8], [9, 15], [8.6, 10], [6.5, 5], [4, 0]], X, Y, s)), W(PAL.lonceng, 2.2, 2.6, 1.4), 'kelopak'));
    n.push(line(f, T([[-1.6, 4], [-3.6, 12], [-6, 19]], X, Y, s), 'urat kiri', '#3d42a6', 1.6, .5), line(f, T([[1.6, 4], [3.6, 12], [6, 19]], X, Y, s), 'urat kanan', '#3d42a6', 1.6, .5));
    n.push(vec(f, closedPath(limbPts(T([[-4.6, 3.5], [-7.2, 9], [-7.8, 14.5]], X, Y, s), t => 5 * Math.sin(Math.PI * t), 6)), 'kilau', [solid('#ffffff', .85)]));
    n.push(...tut(f, polyPath(T([[-5.2, 1.2], [-8.6, -2.6], [-2.6, -.6], [0, -4.6], [2.6, -.6], [8.6, -2.6], [5.2, 1.2]], X, Y, s)), Wn(PAL.daunTua, 1.4), 'kelopak hijau'));
    finish(f, n, 'bunga lonceng biru', '#e9e6ff'); }
  { const f = cell('kuncup-lonceng', 56, 80), X = 28, Y = 12, s = 3, n = [];
    n.push(...tut(f, closedPath(T([[-3.4, 0], [-6, 5], [-6, 12], [0, 17], [6, 12], [6, 5], [3.4, 0]], X, Y, s)), W(PAL.lonceng, 2, 2.2, 1.2), 'kuncup'));
    n.push(...tut(f, polyPath(T([[-4, 1], [-6, -2.2], [-1.6, -.4], [0, -3.6], [1.6, -.4], [6, -2.2], [4, 1]], X, Y, s)), Wn(PAL.daunTua, 1.2), 'kelopak hijau'));
    finish(f, n, 'kuncup lonceng', '#e9e6ff'); }

  for (const [k, p] of [['tua', PAL.daunTua], ['muda', PAL.daunMuda]]) {
    const f = cell('daun/' + k, 130, 64), sp = [[8, 40], [64, 22], [122, 30]], n = tut(f, closedPath(limbPts(sp, t => 34 * Math.pow(Math.sin(Math.PI * Math.min(1, t * .98 + .01)), .8), 8)), W(p, 1.8, 2.4, 1.1), 'daun');
    n.push(line(f, sample(sp, 8).slice(2, -3), 'tulang daun', p.cream, 2.2, .95));
    finish(f, n, 'daun ' + k, p.cream);
  }

  for (const [k, p] of [['pink', PAL.benangPink], ['ungu', PAL.benangUngu]]) {
    const f = cell('bola-benang/' + k, 110, 110), X = 55, Y = 55, r = 46, n = tut(f, closedPath(circ(X, Y, r, r, 32)), W(p, 2.4, 3, 1.4), 'bola');
    const wraps = [[[-.85, -.2], [0, -1.05], [.7, -.55]], [[-.95, .2], [0, -.55], [.92, .05]], [[-.7, .62], [.1, -.05], [.78, .55]], [[-.25, -.95], [.35, 0], [-.05, .97]]].map((L, i) => line(f, L.map(([u, v]) => [X + u * r, Y + v * r]), 'benang ' + (i + 1), p.rim1, 3.4, .7));
    n.push(maskGroup(f, closedPath(circ(X, Y, r - 2, r - 2, 32)), wraps, 'lilitan'));
    n.push(vec(f, closedPath(ell(X - r * .4, Y - r * .45, r * .2, r * .11, -35)), 'kilau', [solid('#ffffff', .85)]));
    finish(f, n, 'bola benang ' + k, p.cream);
  }

  { const f = cell('ikan', 110, 72), n = [], p = PAL.ikan;
    n.push(...tut(f, closedPath([[70, 36], [100, 14], [94, 36], [100, 58]]), Wn(p, 1.8), 'ekor'));
    n.push(...tut(f, closedPath([[38, 22], [50, 6], [62, 20]]), Wn(p, 1.8), 'sirip'));
    n.push(...tut(f, closedPath(circ(48, 36, 30, 19, 28)), W(p, 2, 2.6, 1.3), 'badan'));
    n.push(line(f, [[60, 26], [65, 36], [60, 46]], 'insang', p.rim1, 2, .6));
    n.push(vec(f, closedPath(circ(32, 32, 4)), 'mata', [solid('#1d3f74')]), vec(f, closedPath(circ(31, 30.5, 1.4, 1.4, 8)), 'kilau mata', [solid('#ffffff')]));
    finish(f, n, 'ikan', p.cream); }

  { const f = cell('jejak-kaki', 72, 72), n = [], p = PAL.kaki;
    [[14, 28], [27, 16], [45, 16], [58, 28]].forEach(([x, y], i) => n.push(...tut(f, closedPath(circ(x, y, 7.4, 8.4, 16)), Wn(p, 1.8), 'jari ' + (i + 1))));
    n.push(...tut(f, closedPath(circ(36, 48, 17, 14, 24)), W(p, 1.8, 2.2, 1.1), 'telapak'));
    finish(f, n, 'jejak kaki', p.cream); }

  { const f = cell('label-kode', 100, 64), n = [], rr = (x, y, w, h, r) => { const P = []; [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]].forEach(([cx0, cy0, a0]) => { for (let k = 0; k <= 4; k++) { const a = (a0 + k * 22.5) * Math.PI / 180; P.push([cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r]); } }); return polyPath(P); };
    n.push(...tut(f, rr(10, 12, 80, 40, 18), Object.assign({}, PAL.amplop, { rim0: '#4a3a8e', rim1: '#6a52c0', rw: 2, contour: false })));
    n.push(vec(f, polyPath([[38, 24], [28, 32], [38, 40]], false), 'kurung kiri', [], [solid('#8a6be0')], 3.6), vec(f, polyPath([[62, 24], [72, 32], [62, 40]], false), 'kurung kanan', [], [solid('#8a6be0')], 3.6), vec(f, polyPath([[54, 21], [46, 43]], false), 'garis miring', [], [solid('#8a6be0')], 3.6));
    finish(f, n, 'label kode', null); }

  { const f = cell('pita-kertas', 220, 70), sp = [[10, 40], [60, 22], [110, 46], [160, 24], [210, 40]];
    finish(f, tut(f, closedPath(limbPts(sp, t => 18 * Math.min(1, t / .06, (1 - t) / .06), 8)), W(PAL.kertas, 1.6, 2.2, 1), 'pita'), 'pita kertas', null); }
  { const f = cell('pesawat-kertas', 110, 62), n = [];
    n.push(vec(f, polyPath([[100, 30], [8, 6], [36, 33]]), 'sayap atas', [linLR('#ffffff', '#eef2ff')], [solid('#3a4aa8')], 1.6, 'OUTSIDE'));
    n.push(vec(f, polyPath([[100, 30], [36, 33], [20, 56]]), 'sayap bawah', [solid('#d3dbff')], [solid('#3a4aa8')], 1.6, 'OUTSIDE'));
    n.push(vec(f, polyPath([[100, 30], [36, 33], [28, 45]]), 'lipatan', [solid('#b6c2f2')]));
    n.push(line(f, [[80, 22], [24, 10]], 'kilau', '#ffffff', 2, .9));
    finish(f, n, 'pesawat kertas', null); }

  for (const [k, c] of [['biru', '#a9b8ff'], ['lila', '#c6a8ff']]) {
    const f = cell('kristal/' + k, 72, 132), X = 36, Y = 124, h = 112, hw = 18, ln = '#232a78', n = [];
    const bl = [-hw, 0], bm1 = [-hw * .15, hw * .22], bm2 = [hw * .38, hw * .18], br = [hw, 0], sl = [-hw, -h * .6], sm1 = [-hw * .15, -h * .63], sm2 = [hw * .38, -h * .61], sr = [hw, -h * .58], tp = [hw * .06, -h];
    const mx = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) + (parseInt(b.slice(i, i + 2), 16) - parseInt(a.slice(i, i + 2), 16)) * t).toString(16).padStart(2, '0')).join('');
    const face = (P, col, nm) => vec(f, polyPath(T(P, X, Y)), nm, [solid(col)]);
    n.push(vec(f, polyPath(T([bl, sl, tp, sr, br, bm2, bm1], X, Y)), 'siluet', [solid(c)], [solid(ln)], 2, 'OUTSIDE'));
    n.push(face([bl, sl, sm1, bm1], mx(c, '#ffffff', .4), 'sisi kiri'), face([bm1, sm1, sm2, bm2], c, 'sisi tengah'), face([bm2, sm2, sr, br], mx(c, ln, .32), 'sisi kanan'), face([sl, tp, sm1], mx(c, '#ffffff', .72), 'faset kiri'), face([sm1, tp, sm2], mx(c, '#ffffff', .45), 'faset tengah'), face([sm2, tp, sr], mx(c, '#ffffff', .12), 'faset kanan'));
    n.push(line(f, T([[-hw * .62, -h * .08], [-hw * .62, -h * .3], [-hw * .62, -h * .48]], X, Y), 'kilau', '#ffffff', 2.4, .85));
    finish(f, n, 'kristal ' + k, null);
  }

  { const f = cell('batu', 150, 92), g = rng(41), P = circ(75, 52, 64, 34, 10).map(([x, y]) => { const k = .86 + g() * .24; return [75 + (x - 75) * k, 52 + (y - 52) * k]; });
    const n = tut(f, closedPath(P), W(PAL.batu, 2.4, 3.6, 1.6), 'batu');
    n.push(line(f, [[40, 50], [56, 42], [72, 46]], 'retak 1', '#3b3680', 2, .7), line(f, [[86, 64], [100, 58], [114, 60]], 'retak 2', '#3b3680', 2, .7));
    finish(f, n, 'batu', '#dcd9f5'); }

  { const f = cell('planet-cincin/teal', 290, 176), X = 145, Y = 88, r = 56, rx = 124, ry = 24, rot = -12 * Math.PI / 180, n = [];
    const arc = (from, to) => { const P = []; for (let i = 0; i <= 30; i++) { const a = from + (to - from) * i / 30, x = Math.cos(a) * rx, y = Math.sin(a) * ry; P.push([X + x * Math.cos(rot) - y * Math.sin(rot), Y + x * Math.sin(rot) + y * Math.cos(rot)]); } return P; };
    const ring = (P, nm) => [line(f, P, nm + ' garis', '#14203f', 12), line(f, P, nm, '#f2d27a', 7.4), line(f, P, nm + ' kilau', '#fff6d8', 2)];
    n.push(...ring(arc(Math.PI, 2 * Math.PI), 'cincin belakang'));
    n.push(...tut(f, closedPath(circ(X, Y, r, r, 40)), Object.assign({}, PAL.planet, { rw: 2.6, inset: 3.6, cw: 1.6 }), 'planet'));
    const bands = [[-.1, -40, -24], [.1, -18, -2], [.3, 10, 22]].map(([_, a, b], i) => line(f, [[X - r - 6, Y + a], [X, Y + a - 14], [X + r + 6, Y + a + 2]], 'pita awan ' + (i + 1), '#e6fffb', 7, .35));
    n.push(maskGroup(f, closedPath(circ(X, Y, r - 2, r - 2, 40)), bands, 'pita planet'));
    n.push(vec(f, closedPath(ell(X - 20, Y - 30, 13, 6.5, -30)), 'kilau', [solid('#ffffff', .75)]));
    n.push(...ring(arc(0, Math.PI), 'cincin depan'));
    finish(f, n, 'planet bercincin teal', '#e6fffb'); }
  { const f = cell('bulan-sabit', 150, 150), A = [75, 75, 62], B = [100, 58, 52];
    // busur luar
    const phi = Math.atan2(B[1] - A[1], B[0] - A[0]), outer = [], inner = [];
    for (let i = 0; i < 180; i++) { const a = phi + i / 180 * 2 * Math.PI, x = A[0] + Math.cos(a) * A[2], y = A[1] + Math.sin(a) * A[2]; if (Math.hypot(x - B[0], y - B[1]) > B[2]) outer.push([x, y]); }
    // busur dalam
    const psi = Math.atan2(B[1] - A[1], B[0] - A[0]);
    for (let i = 0; i < 180; i++) { const a = psi + i / 180 * 2 * Math.PI, x = B[0] + Math.cos(a) * B[2], y = B[1] + Math.sin(a) * B[2]; if (Math.hypot(x - A[0], y - A[1]) < A[2]) inner.push([x, y]); }
    const last = outer[outer.length - 1];
    if (Math.hypot(inner[0][0] - last[0], inner[0][1] - last[1]) > Math.hypot(inner[inner.length - 1][0] - last[0], inner[inner.length - 1][1] - last[1])) inner.reverse();
    finish(f, tut(f, polyPath(outer.concat(inner).filter((_, i) => i % 2 === 0)), W(PAL.bulan, 2.4, 3, 1.4), 'bulan'), 'bulan sabit', '#fff6d6'); }
  for (const [k, p] of [['peach', PAL.peach], ['lila', PAL.lila]]) { const f = cell('planet-kecil/' + k, 60, 60), n = tut(f, closedPath(circ(30, 30, 22, 22, 28)), W(p, 2, 2.6, 1.2), 'planet'); n.push(vec(f, closedPath(ell(22, 21, 6, 3.4, -35)), 'kilau', [solid('#ffffff', .85)])); finish(f, n, 'planet kecil ' + k, p.cream); }

  for (const [k, p, dome] of [['biru', PAL.hortBiru, '#4a5fb0'], ['pink', PAL.hortPink, '#b0577e']]) {
    const f = cell('hortensia/' + k, 124, 112), X = 62, Y = 60, n = [], g = rng(k === 'biru' ? 9 : 4);
    n.push(...tut(f, closedPath(circ(X, Y + 3, 40, 38, 28)), { rim0: p.rim0, rim1: p.rim1, in0: dome, in1: p.rim1, rw: 2, contour: false }, 'kubah'));
    const pts = []; for (let i = 0; i < 10; i++) { const a = i * 2.4 + g() * .5, d = 44 * .72 * Math.sqrt((i + .5) / 10); pts.push([X + Math.cos(a) * d, Y + Math.sin(a) * d * .86]); }
    pts.sort((a, b) => a[1] - b[1]).forEach(([x, y], i) => { const r = 13 + g() * 3, rt = g() * Math.PI / 2, items = [0, 1, 2, 3].map(j => { const a = rt + j * Math.PI / 2; return [x + Math.cos(a) * r * .4, y + Math.sin(a) * r * .4, r * .4]; }); const q = i % 3 === 1 ? Object.assign({}, p, { in0: p.in1, in1: '#ffffff' }) : p; n.push(...tut(f, closedPath(outline(items)), Object.assign({}, q, { rw: 1.2, contour: false }), 'bunga ' + (i + 1))); n.push(vec(f, closedPath(circ(x, y, 2.6, 2.6, 10)), 'putik ' + (i + 1), [solid('#ffe07a')])); });
    finish(f, n, 'hortensia ' + k, p.in1);
  }

  { const f = cell('amplop', 112, 82), n = [];
    n.push(...tut(f, polyPath([[10, 14], [102, 14], [102, 72], [10, 72]]), W(PAL.amplop, 2, 3, 1.2), 'amplop'));
    n.push(vec(f, polyPath([[12, 70], [56, 42], [100, 70]], false), 'lipatan bawah', [], [solid('#3d55b8')], 1.8));
    n.push(vec(f, polyPath([[10, 14], [56, 48], [102, 14]]), 'tutup', [solid('#eef1fb')], [solid('#3d55b8')], 1.8, 'CENTER'));
    const heart = s => { const P = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2; P.push([56 + 16 * Math.pow(Math.sin(t), 3) * s, 46 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s]); } return P; };
    n.push(vec(f, closedPath(heart(.5)), 'segel hati', [solid('#ff7fa8')], [solid('#8e2a56')], 1.4, 'OUTSIDE'));
    finish(f, n, 'amplop', null); }
  { const f = cell('kartu', 62, 76), n = [];
    n.push(...tut(f, polyPath([[8, 6], [54, 6], [54, 70], [8, 70]]), Object.assign({}, PAL.amplop, { in0: '#fbf6ea', in1: '#fffdf8', rw: 2, inset: 2.6, cw: 1 }), 'kartu'));
    [[20, 34], [20, 46], [20, 58]].forEach(([x, y], i) => n.push(line(f, [[x, y], [x + 22 - (i === 2 ? 8 : 0), y]], 'baris ' + (i + 1), '#9fb0e8', 3)));
    n.push(vec(f, polyPath([[36, 12], [48, 12], [48, 24], [36, 24]]), 'perangko', [solid('#ff9cc6')], [solid('#ffffff')], 1.4));
    finish(f, n, 'kartu', null); }
  { const f = cell('hati', 64, 58), P = []; for (let i = 0; i < 44; i++) { const t = i / 44 * Math.PI * 2; P.push([32 + 16 * Math.pow(Math.sin(t), 3) * 1.65, 27 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 1.65]); }
    const n = tut(f, closedPath(P), W(PAL.hati, 2, 2.6, 1.3), 'hati'); n.push(vec(f, closedPath(ell(22, 16, 5, 3, -30)), 'kilau', [solid('#ffffff', .85)]));
    finish(f, n, 'hati', null); }

  { const f = cell('lampion/oranye', 92, 136), n = [], p = PAL.lampion, rr = (x, y, w, h, r) => { const P = []; [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]].forEach(([cx0, cy0, a0]) => { for (let k = 0; k <= 4; k++) { const a = (a0 + k * 22.5) * Math.PI / 180; P.push([cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r]); } }); return polyPath(P); };
    n.push(vec(f, closedPath(circ(46, 66, 44, 48)), 'cahaya', [solid('#ffd27a', .22)]));
    n.push(line(f, [[46, 2], [46, 22]], 'tali', '#7a2e10', 2));
    n.push(...tut(f, rr(30, 20, 32, 10, 3), { rim0: p.rim0, rim1: p.rim1, in0: '#c0553a', in1: '#e07a52', rw: 1.8, contour: false }, 'tutup atas'));
    n.push(...tut(f, rr(18, 28, 56, 74, 22), W(p, 2.4, 3, 1.4), 'badan'));
    n.push(line(f, [[34, 32], [28, 64], [34, 98]], 'rusuk 1', '#ffe3a8', 1.8, .75), line(f, [[58, 32], [64, 64], [58, 98]], 'rusuk 2', '#ffe3a8', 1.8, .75), line(f, [[46, 30], [46, 100]], 'rusuk 3', '#ffe3a8', 1.8, .6));
    n.push(...tut(f, rr(30, 98, 32, 10, 3), { rim0: p.rim0, rim1: p.rim1, in0: '#c0553a', in1: '#e07a52', rw: 1.8, contour: false }, 'tutup bawah'));
    n.push(vec(f, closedPath(limbPts([[46, 108], [45, 120], [47, 132]], t => 7 * Math.pow(1 - t, .5) + 1, 6)), 'rumbai', [solid('#ff6fa8')]));
    finish(f, n, 'lampion oranye', '#ffe9b8'); }

  { const f = cell('semak/hijau', 172, 92), items = [[-52, -22, 28], [-16, -36, 34], [24, -32, 32], [56, -18, 24], [0, -8, 80, 18]].map(([x, y, rx, ry]) => [86 + x, 82 + y, rx, ry]);
    const n = tut(f, closedPath(outline(items)), W(PAL.semak, 2.4, 4, 1.6), 'semak');
    [[50, 52, -10], [90, 40, 4], [124, 52, 12]].forEach(([x, y, r], i) => n.push(vec(f, polyPath([[x - 5, y + 2], [x - 6, y - 8], [x - 1, y - 2], [x, y - 11], [x + 2, y - 2], [x + 7, y - 7], [x + 5, y + 2]], false), 'rumput ' + (i + 1), [], [solid('#e4f8e0', .85)], 2)));
    finish(f, n, 'semak hijau', '#e4f8e0'); }
  { const f = cell('bunga-kecil/putih', 46, 46), items = [0, 1, 2, 3, 4].map(j => { const a = -Math.PI / 2 + j * 2 * Math.PI / 5; return [23 + Math.cos(a) * 9, 23 + Math.sin(a) * 9, 7.4]; });
    const n = tut(f, closedPath(outline(items)), Object.assign({}, PAL.bungaKecil, { rw: 1.6, contour: false }), 'kelopak'); n.push(vec(f, closedPath(circ(23, 23, 4.2, 4.2, 12)), 'putik', [solid('#ffd86b')], [solid('#c9862a')], 1, 'OUTSIDE'));
    finish(f, n, 'bunga kecil', '#ffffff'); }

  { const f = cell('gelembung', 54, 54), n = [vec(f, closedPath(circ(27, 27, 22, 22, 28)), 'gelembung', [solid('#ffffff', .18)], [solid('#ffffff')], 2.4), vec(f, closedPath(ell(19, 19, 6, 6)), 'kilau besar', [solid('#ffffff')]), vec(f, closedPath(ell(30, 15, 2.2, 2.2)), 'kilau kecil', [solid('#ffffff')])]; finish(f, n, 'gelembung', null); }
  { const f = cell('kilau', 56, 56), s = (r, k) => polyPath([[28, 28 - r], [28 + r * k, 28 - r * k], [28 + r, 28], [28 + r * k, 28 + r * k], [28, 28 + r], [28 - r * k, 28 + r * k], [28 - r, 28], [28 - r * k, 28 - r * k]]);
    finish(f, [vec(f, s(25, .2), 'kilau luar', [solid('#e9e4ff')], [solid('#6f5fd0')], 1.6, 'OUTSIDE'), vec(f, s(14, .22), 'kilau dalam', [solid('#ffffff')])], 'kilau', null); }

  atlas.resize(1600, cy + rowH);
  figma.currentPage.selection = [atlas];
  figma.viewport.scrollAndZoomIntoView([atlas]);
  return `Selesai: efek contoh disalin ke ${applied} aset Batch 1, Batch 2 berisi ${cells.length} aset.`;
}
main().then(msg => figma.closePlugin(msg)).catch(e => figma.closePlugin('Gagal: ' + (e && e.message ? e.message : e)));
