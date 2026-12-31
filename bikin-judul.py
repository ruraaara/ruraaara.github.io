#!/usr/bin/env python3
"""Bikin judul bergaya logo (kombinasi font + garis tepi stiker + hiasan) -> js/judul.js

Kapan perlu dijalankan: cuma kalau tulisan judul di js/data.js diganti dan kamu mau logonya ikut baru.
Kalau tidak dijalankan pun situsnya aman: judul yang tulisannya beda otomatis tampil pakai font biasa.

Cara:
  pip install fonttools shapely skia-pathops uharfbuzz
  python3 tools/bikin-judul.py

Font diunduh sendiri dari Google Fonts (semua berlisensi OFL) ke tools/.font/ dan TIDAK ikut dikirim ke
pengunjung: hurufnya sudah jadi gambar garis (SVG).
Koordinat: papan judul 720 x 220 (emblem di 104,112 ; papan x 150-664, y 58-166). Nama di Beranda 560 x 250.
"""
import json, math, os, sys, urllib.request
import pathops, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.svgLib.path import parse_path
from fontTools.pens.basePen import BasePen
from shapely import affinity
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box
from shapely.ops import unary_union

DI = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(DI, '.font')
GF = 'https://raw.githubusercontent.com/google/fonts/main/'
FONT = {
    'Modak': ('ofl/modak/Modak-Regular.ttf', None),
    'CherryBomb': ('ofl/cherrybombone/CherryBombOne-Regular.ttf', None),
    'BagelFat': ('ofl/bagelfatone/BagelFatOne-Regular.ttf', None),
    'Matemasie': ('ofl/matemasie/Matemasie-Regular.ttf', None),
    'Shrikhand': ('ofl/shrikhand/Shrikhand-Regular.ttf', None),
    'Caprasimo': ('ofl/caprasimo/Caprasimo-Regular.ttf', None),
    'Rammetto': ('ofl/rammettoone/RammettoOne-Regular.ttf', None),
    'TitanOne': ('ofl/titanone/TitanOne-Regular.ttf', None),
    'Lilita': ('ofl/lilitaone/LilitaOne-Regular.ttf', None),
    'Bowlby': ('ofl/bowlbyone/BowlbyOne-Regular.ttf', None),
    'AlfaSlab': ('ofl/alfaslabone/AlfaSlabOne-Regular.ttf', None),
    'Bungee': ('ofl/bungee/Bungee-Regular.ttf', None),
    'Chango': ('ofl/chango/Chango-Regular.ttf', None),
    'Leckerli': ('ofl/leckerlione/LeckerliOne-Regular.ttf', None),
    'Pacifico': ('ofl/pacifico/Pacifico-Regular.ttf', None),
    'OleoSwash': ('ofl/oleoscriptswashcaps/OleoScriptSwashCaps-Bold.ttf', None),
    'Sansita': ('ofl/sansitaswashed/SansitaSwashed%5Bwght%5D.ttf', {'wght': 900}),
    'DynaPuff': ('ofl/dynapuff/DynaPuff%5Bwdth,wght%5D.ttf', {'wght': 700, 'wdth': 100}),
    'Pixelify': ('ofl/pixelifysans/PixelifySans%5Bwght%5D.ttf', {'wght': 700}),
    'Gorditas': ('ofl/gorditas/Gorditas-Bold.ttf', None),
    'Kavoon': ('ofl/kavoon/Kavoon-Regular.ttf', None),
    'Sonsie': ('ofl/sonsieone/SonsieOne-Regular.ttf', None),
    'Yellowtail': ('apache/yellowtail/Yellowtail-Regular.ttf', None),
    'Lobster': ('ofl/lobster/Lobster-Regular.ttf', None),
    'IrishGrover': ('apache/irishgrover/IrishGrover-Regular.ttf', None),
    'Mystery': ('ofl/mysteryquest/MysteryQuest-Regular.ttf', None),
    'Cottorway': (None, None),    # dua ini gak ada di Google Fonts, taruh sendiri di tools/.font/
    'Transforma': (None, None),
    'Potta': ('ofl/pottaone/PottaOne-Regular.ttf', None),
}

# font jadi garis
_f = {}
def font(n):
    if n in _f: return _f[n]
    os.makedirs(CACHE, exist_ok=True); jalur, sumbu = FONT[n]; p = os.path.join(CACHE, n + '.ttf')
    if not os.path.exists(p):
        if not jalur: raise SystemExit(f'Font {n} belum ada. Unduh sendiri, lalu simpan di {p}')
        with urllib.request.urlopen(GF + jalur, timeout=60) as r: data = r.read()
        open(p, 'wb').write(data)
        if sumbu:
            t = TTFont(p); instantiateVariableFont(t, sumbu, inplace=True); t.save(p)
    t = TTFont(p); face = hb.Face(hb.Blob.from_file_path(p))
    _f[n] = (t, t.getGlyphSet(), t.getGlyphOrder(), hb.Font(face), t['head'].unitsPerEm)
    return _f[n]

class Ruas(BasePen):
    """kumpulkan ruas garis: [('M',p),('L',p),('Q',a,p),('C',a,b,p),('Z',)]"""
    def __init__(s): super().__init__(None); s.r = []
    def _moveTo(s, p): s.r.append(('M', p))
    def _lineTo(s, p): s.r.append(('L', p))
    def _qCurveToOne(s, a, p): s.r.append(('Q', a, p))
    def _curveToOne(s, a, b, p): s.r.append(('C', a, b, p))
    def _closePath(s): s.r.append(('Z',))
    def _endPath(s): pass

def dari_d(d):
    p = Ruas(); parse_path(d, p); return p.r

def ubah(r, fn): return [(x[0],) + tuple(fn(*q) for q in x[1:]) for x in r]

def belah(r, n=6):
    """pecah ruas jadi lebih pendek supaya lengkungan (warp) tetap mulus"""
    out, cur, awal = [], None, None
    L = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    for x in r:
        k = x[0]
        if k == 'M': cur = awal = x[1]; out.append(x)
        elif k == 'L':
            a, b = cur, x[1]; m = max(1, min(n, int(math.dist(a, b) / 6)))
            for i in range(1, m + 1): out.append(('L', L(a, b, i / m)))
            cur = b
        elif k == 'Q':
            a, c, b = cur, x[1], x[2]
            q1, q2 = L(a, c, .5), L(c, b, .5); m = L(q1, q2, .5); out += [('Q', q1, m), ('Q', q2, b)]; cur = b
        elif k == 'C':
            a, c, d, b = cur, x[1], x[2], x[3]
            p1, p2, p3 = L(a, c, .5), L(c, d, .5), L(d, b, .5); q1, q2 = L(p1, p2, .5), L(p2, p3, .5); m = L(q1, q2, .5)
            out += [('C', p1, q1, m), ('C', q2, p3, b)]; cur = b
        else: out.append(x); cur = awal
    return out

def datar(r, n=9):
    """garis -> poligon shapely (aturan ganjil-genap)"""
    cs, c, cur = [], [], None
    for x in r:
        k = x[0]
        if k == 'M':
            if len(c) > 2: cs.append(c)
            c = [x[1]]; cur = x[1]
        elif k == 'L': c.append(x[1]); cur = x[1]
        elif k == 'Q':
            a, q, b = cur, x[1], x[2]
            for i in range(1, n + 1):
                t = i / n; u = 1 - t; c.append((u*u*a[0] + 2*u*t*q[0] + t*t*b[0], u*u*a[1] + 2*u*t*q[1] + t*t*b[1]))
            cur = b
        elif k == 'C':
            a, p, q, b = cur, x[1], x[2], x[3]
            for i in range(1, n + 1):
                t = i / n; u = 1 - t; c.append((u**3*a[0] + 3*u*u*t*p[0] + 3*u*t*t*q[0] + t**3*b[0], u**3*a[1] + 3*u*u*t*p[1] + 3*u*t*t*q[1] + t**3*b[1]))
            cur = b
        else:
            if len(c) > 2: cs.append(c)
            c = []
    if len(c) > 2: cs.append(c)
    g = Polygon()
    for q in sorted((Polygon(q).buffer(0) for q in cs), key=lambda p: -p.area): g = g.symmetric_difference(q)
    return g.buffer(0)

n1 = lambda v: ('%.1f' % v).rstrip('0').rstrip('.') if '.' in '%.1f' % v else '%.1f' % v
def fm(v):
    s = n1(v); s = '0' if s in ('-0', '') else s
    return s.replace('0.', '.', 1) if s.startswith('0.') else s.replace('-0.', '-.', 1) if s.startswith('-0.') else s
def gab(*v):
    s = ''
    for x in v:
        t = fm(x); s += t if not s or t[0] == '-' else ' ' + t
    return s
def ke_d(r):
    """ruas -> atribut d (koordinat relatif, 1 angka di belakang koma)"""
    s, c, a = '', (0, 0), (0, 0); R = lambda p: (round(p[0], 1), round(p[1], 1))
    for x in r:
        k = x[0]
        if k == 'Z': s += 'z'; c = a; continue
        ps = [R(p) for p in x[1:]]
        if k == 'M': s += 'M' + gab(*ps[0]); c = a = ps[0]; continue
        if k == 'L' and ps[0] == c: continue
        s += k.lower() + gab(*[v for p in ps for v in (p[0] - c[0], p[1] - c[1])]); c = ps[-1]
    return s

def poli_d(g, tol=.35, sudut=48):
    """poligon -> d mulus: sudut landai jadi lengkung kuadrat, sudut tajam dibiarkan tajam"""
    if g.is_empty: return ''
    g = g.simplify(tol); out = []
    for P in (g.geoms if hasattr(g, 'geoms') else [g]):
        if P.geom_type != 'Polygon' or P.area < 1.2: continue
        for ring in [P.exterior] + [i for i in P.interiors if Polygon(i).area > 3]:
            q = list(ring.coords)[:-1]; N = len(q)
            if N < 3: continue
            def tajam(i):
                a, b, c = q[i - 1], q[i], q[(i + 1) % N]; t = abs(math.degrees(math.atan2(c[1]-b[1], c[0]-b[0]) - math.atan2(b[1]-a[1], b[0]-a[0]))) % 360
                return min(t, 360 - t) > sudut
            T = [tajam(i) for i in range(N)]; mid = lambda a, b: ((a[0]+b[0])/2, (a[1]+b[1])/2)
            r = [('M', q[0] if T[0] else mid(q[-1], q[0]))]
            for i in range(N):
                b, c = q[i], q[(i + 1) % N]
                if T[i]: r += [('L', b), ('L', mid(b, c))]
                else: r.append(('Q', b, mid(b, c)))
            out += r + [('Z',)]
    return ke_d(out)

# huruf
class Huruf:
    def __init__(s, ch, r): s.ch, s.r, s.p = ch, r, datar(r)
    @property
    def b(s): return s.p.bounds

def kata(teks, fnt, ukuran, x, y, jarak=0, rot=0, dy=0, sk=1, miring=0, lebar=1, tinggi=1, bengkok=None, putar=0):
    """susun satu kata. rot/dy/sk boleh angka atau daftar per huruf. bengkok = fungsi (x,y)->(x,y). putar = seluruh kata"""
    t, gs, urut, hf, em = font(fnt); buf = hb.Buffer(); buf.add_str(teks); buf.guess_segment_properties(); hb.shape(hf, buf, {'liga': False, 'clig': False})
    k = ukuran / em; at = lambda v, i: v[i % len(v)] if isinstance(v, (list, tuple)) else v; hs, px = [], x
    for i, (inf, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        nm = urut[inf.codepoint]; P = pathops.Path(); gs[nm].draw(P.getPen(glyphSet=gs)); P.simplify(fix_winding=True); pen = Ruas(); P.draw(pen); r = pen.r; ch = teks[inf.cluster]
        s = k * at(sk, i); sx = s * lebar
        if r:
            r = ubah(r, lambda a, b: (px + (pos.x_offset + a) * sx + b * s * miring, y - (pos.y_offset + b) * s * tinggi + at(dy, i)))
            h = Huruf(ch, r)
            if at(rot, i):
                x0, y0, x1, y1 = h.b; cx, cy, a = (x0+x1)/2, (y0+y1)/2, math.radians(at(rot, i)); c, d = math.cos(a), math.sin(a)
                r = ubah(r, lambda a, b: (cx + (a-cx)*c - (b-cy)*d, cy + (a-cx)*d + (b-cy)*c))
            if bengkok: r = ubah(belah(belah(r)), bengkok)
            hs.append(Huruf(ch, r))
        px += pos.x_advance * sx + jarak
    if putar:
        g = unary_union([h.p for h in hs]).bounds; cx, cy, a = (g[0]+g[2])/2, (g[1]+g[3])/2, math.radians(putar); c, d = math.cos(a), math.sin(a)
        hs = [Huruf(h.ch, ubah(h.r, lambda a, b: (cx + (a-cx)*c - (b-cy)*d, cy + (a-cx)*d + (b-cy)*c))) for h in hs]
    return hs

def geser(hs, dx, dy): return [Huruf(h.ch, ubah(h.r, lambda a, b: (a + dx, b + dy))) for h in hs]
def batas(hs): return unary_union([h.p for h in hs]).bounds

def kilau(p, d, w, pj=20, arah=(-.62, -.78), titik=True):
    """garis kilap pendek + titik di kiri atas huruf, mengikuti lekuk hurufnya"""
    g = p.buffer(-d); best = None
    for P in (g.geoms if hasattr(g, 'geoms') else [g]):
        if P.is_empty: continue
        L = P.exterior; n = max(12, int(L.length / 1.2)); q = [L.interpolate(i / n, normalized=True) for i in range(n)]; sg = 1 if L.is_ccw else -1; ok = []
        x0, y0, x1, y1 = p.bounds
        for i in range(n):
            a, b = q[i-1], q[(i+1) % n]; tx, ty = b.x-a.x, b.y-a.y; m = math.hypot(tx, ty) or 1; nx, ny = ty/m*sg, -tx/m*sg
            ok.append(nx*arah[0] + ny*arah[1] > .8 and q[i].y < y0 + (y1-y0)*.62)
        for i in range(n):
            if ok[i] and not ok[i-1]:
                j = i; run = []
                while ok[j % n] and j < i + n: run.append((q[j % n].x, q[j % n].y)); j += 1
                pjg = len(run) * L.length / n; nilai = min(pjg, pj) - (run[0][1] - y0) * .12 - (run[0][0] - x0) * .1
                if len(run) > 3 and (best is None or nilai > best[0]): best = (nilai, run, L.length / n)
    if not best: return ''
    run, st = best[1], best[2]
    if run[0][1] < run[-1][1]: run = run[::-1]
    m = max(3, int(pj / st)); garis = run[-m:] if len(run) > m else run
    out = LineString(garis).buffer(w / 2)
    if titik and len(run) > m + 6:
        c = run[-m-5]; out = out.union(Point(c).buffer(w * .5))
    return poli_d(out, .2)

def lekuk(p, h, dx=0):
    """bayangan tipis di sisi bawah huruf"""
    return p.difference(affinity.translate(p, dx, -h)).buffer(-.35).buffer(.35)

def titik2(bb, j, r0, r1, warna='#ffffff', op='.5'):
    """halftone: baris titik (garis putus berujung bulat), mengecil dari r1 (bawah) ke r0 (atas)"""
    x0, y0, x1, y1 = bb; s = ''; ny = int((y1 - y0) / j) + 1
    for i in range(ny):
        r = r1 + (r0 - r1) * i / max(1, ny - 1)
        if r >= .35: s += f'<path d="M{fm(x0 + (j if i % 2 else 0))} {fm(y1 - i*j)}H{fm(x1)}" stroke-width="{fm(2*r)}"/>'
    return f'<g fill="none" stroke="{warna}" stroke-linecap="round" stroke-dasharray="0 {fm(j*2)}" opacity="{op}">{s}</g>'

def garis2(bb, j, w, miring=.6):
    x0, y0, x1, y1 = bb; h = y1 - y0; s = ''; x = x0 - h * miring
    while x < x1: s += f'M{fm(x)} {fm(y1)}l{fm(h*miring)} {fm(-h)}h{fm(w)}l{fm(-h*miring)} {fm(h)}z'; x += j
    return s

# hiasan
def aff(x, y, s=1, rot=0, sx=1):
    a = math.radians(rot); c, d = math.cos(a) * s, math.sin(a) * s
    return lambda u, v: (x + u * sx * c - v * d, y + u * sx * d + v * c)
class Hias:
    """gabungan beberapa path; siluetnya dipakai buat garis tepi stiker"""
    def __init__(s): s.svg, s.sil = '', Polygon()
    def p(s, d, isi, T=None, garis=None, w=0, sil=True, op=None):
        r = dari_d(d); r = ubah(r, T) if T else r
        s.svg += f'<path d="{ke_d(r)}" fill="{isi}"' + (f' stroke="{garis}" stroke-width="{fm(w)}" stroke-linejoin="round"' if garis else '') + (f' opacity="{op}"' if op else '') + '/>'
        if sil: s.sil = s.sil.union(datar(r).buffer(w / 2 if garis else 0))
        return s
    def g(s, d, warna, w, T=None, sil=True, op=None, dash=None):
        """garis terbuka"""
        r = dari_d(d); r = ubah(r, T) if T else r
        s.svg += f'<path d="{ke_d(r)}" fill="none" stroke="{warna}" stroke-width="{fm(w)}" stroke-linecap="round" stroke-linejoin="round"' + (f' stroke-dasharray="{dash}"' if dash else '') + (f' opacity="{op}"' if op else '') + '/>'
        if sil: s.sil = s.sil.union(alur(r).buffer(w / 2))
        return s
    def tambah(s, o): s.svg += o.svg; s.sil = s.sil.union(o.sil); return s
def alur(r, n=14):
    pts, cur, out = [], None, []
    for x in r:
        k = x[0]
        if k == 'M':
            if len(pts) > 1: out.append(LineString(pts))
            pts = [x[1]]
        elif k == 'L': pts.append(x[1])
        elif k == 'Q': a = cur; pts += [((1-t)**2*a[0]+2*(1-t)*t*x[1][0]+t*t*x[2][0], (1-t)**2*a[1]+2*(1-t)*t*x[1][1]+t*t*x[2][1]) for t in [i/n for i in range(1, n+1)]]
        elif k == 'C': a = cur; pts += [((1-t)**3*a[0]+3*(1-t)**2*t*x[1][0]+3*(1-t)*t*t*x[2][0]+t**3*x[3][0], (1-t)**3*a[1]+3*(1-t)**2*t*x[1][1]+3*(1-t)*t*t*x[2][1]+t**3*x[3][1]) for t in [i/n for i in range(1, n+1)]]
        elif k == 'Z': pts.append(pts[0])
        cur = x[-1] if k != 'Z' else pts[0]
    if len(pts) > 1: out.append(LineString(pts))
    return unary_union(out)
lingkar = lambda x, y, r, ry=None: f'M{x-r} {y}A{r} {ry or r} 0 1 1 {x+r} {y}A{r} {ry or r} 0 1 1 {x-r} {y}Z'
def bintang4(x, y, r, dalam=.3, isi='#ffe27a', garis=None, w=0):
    q = [];
    for i in range(4):
        a = i * math.pi / 2 - math.pi / 2; q.append((x + math.cos(a) * r, y + math.sin(a) * r))
    k = dalam; d = f'M{q[0][0]} {q[0][1]}'
    for i in range(4):
        b = q[(i+1) % 4]; m = i * math.pi / 2 - math.pi / 4; d += f'Q{x + math.cos(m)*r*k*.62} {y + math.sin(m)*r*k*.62} {b[0]} {b[1]}'
    return Hias().p(d + 'Z', isi, garis=garis, w=w)
def bintang5(x, y, r, rot=0, isi='#ffd95e', garis='#c98a1c', w=1.6, kil=True):
    q = [(x + math.cos(math.radians(rot - 90 + i*36)) * (r if i % 2 == 0 else r * .56), y + math.sin(math.radians(rot - 90 + i*36)) * (r if i % 2 == 0 else r * .56)) for i in range(10)]
    P = Polygon(q).buffer(-r*.14).buffer(r*.26).buffer(-r*.12); h = Hias(); d = poli_d(P, .12, 80); h.p(d, isi, garis=garis, w=w)
    if kil: h.p(lingkar(x - r*.24, y - r*.3, r*.16, r*.11), '#ffffff', sil=False, op='.85')
    return h
HATI = 'M0 9C-9 3-12-2-10-6C-8-10-3-10 0-5C3-10 8-10 10-6C12-2 9 3 0 9Z'
def hati(x, y, s, rot=0, isi='#ff8fc0', garis='#c24a86', w=1.4):
    T = aff(x, y, s, rot); return Hias().p(HATI, isi, T, garis, w).p(lingkar(-5, -4.6, 2, 1.4), '#ffffff', T, sil=False, op='.85')
def awan(x, y, s, isi='#ffffff', garis='#6f9be0', w=1.8, bayang='#d5e6fb'):
    q = unary_union([Point(a, b).buffer(r) for a, b, r in [(-20, 2, 9), (-8, -7, 12), (8, -5, 10.5), (20, 3, 8)]] + [box(-22, 0, 22, 11).buffer(0)]); q = q.buffer(1.5).buffer(-1.5)
    q = q.intersection(box(-40, -40, 40, 10)).buffer(-1).buffer(2).buffer(-1); T = aff(x, y, s); h = Hias().p(poli_d(q, .15), isi, T, garis, w)
    return h.p(poli_d(q.buffer(-1).difference(affinity.translate(q.buffer(-1), 0, -4.5)), .15), bayang, T, sil=False)
def tetes(x, y, s, rot=0, isi='#7cc0ff', garis='#2f5fb3', w=1.5):
    T = aff(x, y, s, rot); return Hias().p('M0-11C2-6 7-1 7 4.5A7 7 0 0 1-7 4.5C-7-1-2-6 0-11Z', isi, T, garis, w).p('M-3.6 3.6C-3.8 6.4-2 8.4.4 8.6C-1 7.4-2 6-2 3.4Z', '#ffffff', T, sil=False, op='.8')
def planet(x, y, r, isi, gelap, terang, cincin=None, cg='#b9822a', garis='#1e3a5a', rot=-18, w=1.6, k=1.75):
    h = Hias(); T = aff(x, y, r / 10, rot)
    if cincin: h.g(f'M-8 -2.4C-{k*10} -1 -{k*10+1} 3 -{k*10-3} 4C-{k*6} 5.4 {k*6} 1.6 {k*10-3} -4C{k*10+1} -5 {k*10-2} -7 8 -5', cg, 3.6*r/10, T).g(f'M-8 -2.4C-{k*10} -1 -{k*10+1} 3 -{k*10-3} 4C-{k*6} 5.4 {k*6} 1.6 {k*10-3} -4C{k*10+1} -5 {k*10-2} -7 8 -5', cincin, 2*r/10, T, sil=False)
    h.p(lingkar(0, 0, 10), isi, T, garis, w); q = Point(0, 0).buffer(9.3, 32)
    h.p(poli_d(q.difference(Point(-2.6, -3).buffer(9.6, 32)), .1), gelap, T, sil=False).p(lingkar(-4, -4.6, 2.6, 1.7), terang, T, sil=False, op='.9')
    if cincin:
        d = f'M-{k*10-3} 4C-{k*6} 5.4 {k*6} 1.6 {k*10-3} -4'
        h.g(d, cg, 3.6*r/10, T).g(d, cincin, 2*r/10, T, sil=False)
    return h
def daun(x, y, s, rot=0, isi='#8edb6a', garis='#1f6a45', w=1.5, urat='#3f9a55'):
    T = aff(x, y, s, rot); return Hias().p('M0 0C2-9 10-15 24-15C23-3 15 5 4 3.5C2 3 .6 1.6 0 0Z', isi, T, garis, w).g('M1 .5C7-4 13-8 19-11.4', urat, 1.4*s, T, sil=False)
def sabit(x, y, r, rot=0, isi='#ffe08a', garis='#b9822a', w=1.6, teb=.62):
    q = Point(0, 0).buffer(10, 40).difference(Point(10*teb, -2.4).buffer(8.6, 40)).buffer(-.35).buffer(.7).buffer(-.35); T = aff(x, y, r/10, rot); h = Hias().p(poli_d(q, .08), isi, T, garis, w)
    return h.g('M-6.8 -3.6C-8 -.6 -7.8 2 -6.6 4', '#ffffff', 1.4*r/10, T, sil=False, op='.85')
def tapak(x, y, s, rot=0, isi='#ff9ccb', garis='#8e3a78', w=1.4):
    T = aff(x, y, s, rot); h = Hias(); h.p('M0 1C5 1 9 5 8.6 9C8.2 12.6 4 12.4 0 12.4C-4 12.4-8.2 12.6-8.6 9C-9 5-5 1 0 1Z', isi, T, garis, w)
    for a, b, c, d in [(-10.4, -1.6, 3.4, -24), (-4.2, -6.6, 3.7, -8), (4.2, -6.6, 3.7, 8), (10.4, -1.6, 3.4, 24)]: h.p(lingkar(0, 0, c, c*1.22), isi, lambda u, v, a=a, b=b, d=d: T(*aff(a, b, 1, d)(u, v)), garis, w)
    return h

# rakit logo
class Logo:
    def __init__(s, id, teks, w=720, h=220, putih=6.8, luar=4.4, tebal=(0, 7), warna='#274a94', dalam=None, garisputih='#ffffff', tutup=7):
        s.id, s.teks, s.w, s.h, s.wp, s.wl, s.tb, s.c, s.cd, s.cp, s.tt = id, teks, w, h, putih, luar, tebal, warna, dalam or warna, garisputih, tutup; s.it, s.defs, s.n, s.bl, s.bs, s.naik = [], '', 0, '', Polygon(), 0
    def grad(s, stop, y0, y1, x0=0, x1=0):
        s.n += 1; i = f'j-{s.id}{s.n}'; m = len(stop)
        s.defs += f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{fm(x0)}" y1="{fm(y0)}" x2="{fm(x1)}" y2="{fm(y1)}">' + ''.join(f'<stop offset="{fm(k/(m-1)) if not isinstance(c, tuple) else fm(c[0])}" stop-color="{c if not isinstance(c, tuple) else c[1]}"/>' for k, c in enumerate(stop)) + '</linearGradient>'
        return f'url(#{i})'
    def simpan(s, d): s.n += 1; i = f'j-{s.id}{s.n}'; s.defs += f'<path id="{i}" d="{d}"/>'; return i
    def klip(s, k): s.n += 1; i = f'j-{s.id}{s.n}'; s.defs += f'<clipPath id="{i}"><use href="#{k}"/></clipPath>'; return f'url(#{i})'
    def tulis(s, hs, isi, tepi=None, wt=2.4, bawah=None, hb_=3.2, bop='.45', kil=None, pola='', pisah=0, luar=True, sebelum=''):
        """isi: warna / daftar gradasi / daftar per huruf ([..],[..]). kil=(jarak, tebal, panjang)"""
        b = batas(hs); d = s.simpan(''.join(ke_d(h.r) for h in hs)); svg = sebelum
        if tepi: svg += f'<use href="#{d}" fill="{tepi}" stroke="{tepi}" stroke-width="{fm(wt*2)}" stroke-linejoin="round"/>'
        if isinstance(isi, list) and isinstance(isi[0], list):
            for i, h in enumerate(hs):
                q = isi[i % len(isi)]; svg += f'<path d="{ke_d(h.r)}" fill="{s.grad(q, h.b[1], h.b[3]) if len(q) > 1 else q[0]}"/>'
        else: svg += f'<use href="#{d}" fill="{s.grad(isi, b[1], b[3]) if isinstance(isi, list) else isi}"/>'
        if pola: svg += f'<g clip-path="{s.klip(d)}">{pola}</g>'
        if bawah: svg += f'<path d="{"".join(poli_d(lekuk(h.p, hb_), .45) for h in hs)}" fill="{bawah}" opacity="{bop}"/>'
        if kil: svg += f'<path d="{"".join(kilau(h.p, *kil) for h in hs)}" fill="#ffffff" opacity=".92"/>'
        s.it.append(dict(sil=unary_union([h.p for h in hs]).buffer(wt if tepi else 0), svg=svg, pisah=pisah, luar=luar)); return s
    def belakang(s, h): s.bl += h.svg; s.bs = s.bs.union(h.sil); return s
    def hias(s, h, pisah=0, luar=True, awal=False): s.it.insert(0, dict(sil=h.sil, svg=h.svg, pisah=pisah, luar=luar)) if awal else s.it.append(dict(sil=h.sil, svg=h.svg, pisah=pisah, luar=luar)); return s
    def svg(s):
        sil = unary_union([i['sil'] for i in s.it if i['luar']]); tutup = lambda g, r: g.buffer(r, 20).buffer(-r, 20)
        padat = lambda g: unary_union([Polygon(P.exterior) for P in (g.geoms if hasattr(g, 'geoms') else [g])])
        pt = padat(tutup(sil.buffer(s.wp, 20), s.tt)); lr = padat(tutup(sil.buffer(s.wp + s.wl, 20), s.tt)); dx, dy = s.tb; n = max(1, int(math.hypot(dx, dy) / 1.2))
        tb = padat(unary_union([affinity.translate(lr, dx * i / n, dy * i / n) for i in range(n + 1)]))
        kecil = lambda g: poli_d(g, .5)
        o = s.bl + f'<path d="{kecil(tb)}" fill="{s.cd}"/>'
        if s.cd != s.c: o += f'<path d="{kecil(lr)}" fill="{s.c}"/>'
        o += f'<path d="{kecil(pt)}" fill="{s.cp}"/>'
        for i in s.it:
            if i['pisah']: o += f'<path d="{kecil(padat(tutup(i["sil"].buffer(i["pisah"], 20), 6)).intersection(pt))}" fill="{s.cp}"/>'
            o += i['svg']
        s.kotak = unary_union([tb, s.bs] + [i['sil'] for i in s.it]).buffer(1).bounds; s.rinci = dict(tebal=len(kecil(tb)), luar=len(kecil(lr)), putih=len(kecil(pt)), huruf=len(s.defs))
        return f'<defs>{s.defs}</defs>{o}'

LOGO = []
def daftar(fn): LOGO.append(fn); return fn

exec(compile(open(os.path.join(DI, 'judul-resep.py'), encoding='utf-8').read(), 'judul-resep.py', 'exec'))

if __name__ == '__main__':
    pilih = sys.argv[1:]; akar = os.path.dirname(DI); map_ = os.path.join(akar, 'img', 'judul'); os.makedirs(map_, exist_ok=True); daf = {}; total = 0
    for fn in LOGO:
        L = fn(); periksa(L)
        if pilih and L.id not in pilih: pass
        isi = L.svg(); x0, y0, x1, y1 = L.kotak; x0, y0, x1, y1 = math.floor(x0 - 1), math.floor(y0 - 1), math.ceil(x1 + 1), math.ceil(y1 + 1); w, h = x1 - x0, y1 - y0
        s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {y0} {w} {h}" width="{w}" height="{h}">{isi}</svg>\n'; total += len(s)
        open(os.path.join(map_, L.id + '.svg'), 'w', encoding='utf-8').write(s)
        P = lambda v, m: round(v / m * 100, 2)
        daf[L.id] = dict(teks=L.teks, baca=L.baca, w=w, h=h, kiri=P(x0, L.w), atas=P(y0 - L.naik, L.h), lebar=P(w, L.w)); print(f'{L.id:10s} {len(s)/1024:5.1f} KB  kotak {[x0, y0, x1, y1]}  {L.rinci}')
    out = "// Dibuat otomatis oleh tools/bikin-judul.py\nwindow.JUDUL = " + json.dumps(daf, ensure_ascii=False, indent=1).replace('\n  ', ' ').replace('\n }', ' }') + ';\n'
    open(os.path.join(akar, 'js', 'judul.js'), 'w', encoding='utf-8').write(out); print('total', round(total / 1024), 'KB')
