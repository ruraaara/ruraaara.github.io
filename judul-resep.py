# resep tiap judul, satu fungsi satu logo

def pecah(r):
    """ruas satu huruf -> daftar kontur"""
    out = []
    for x in r:
        if x[0] == 'M': out.append([])
        out[-1].append(x)
    return out
def tanpa_titik(h):
    """buang titik di atas huruf i, kembalikan (huruf, tengah titiknya)"""
    k = pecah(h.r); k.sort(key=lambda c: datar(c).bounds[1]); t = datar(k[0]).bounds
    return Huruf(h.ch, [x for c in k[1:] for x in c]), ((t[0] + t[2]) / 2, (t[1] + t[3]) / 2, t[2] - t[0])
def lubang(h):
    """tengah & ukuran lubang terbesar di dalam huruf (D, a, o, ...)"""
    P = max((h.p.geoms if hasattr(h.p, 'geoms') else [h.p]), key=lambda g: g.area); q = max((Polygon(i) for i in P.interiors), key=lambda g: g.area); c = q.representative_point(); b = q.bounds
    return (b[0]+b[2])/2, (b[1]+b[3])/2, min(b[2]-b[0], b[3]-b[1])
def sorot(x, y, r0, r1, sudut, warna, w):
    """garis-garis pendek 'ting!'"""
    h = Hias()
    for a in sudut:
        c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); h.g(f'M{x + c*r0} {y + d*r0}L{x + c*r1} {y + d*r1}', warna, w)
    return h

# ruang tulisan kira-kira x 226-640, y 62-160
class Papan(Logo):
    """huruf + garis tepi tua + garis putih tipis yang mengikuti bentuk hurufnya; papannya tetap kelihatan di sela-sela"""
    def __init__(s, id, teks, tua, wp=2.4, garis='#ffffff'): super().__init__(id, teks, garisputih=garis); s.tua, s.w2 = tua, wp; s.baca = teks
    def kecil(s, hs, isi, tepi, wt=2, jeda=2, **k):
        """kata kedua yang hurufnya tipis: tanpa garis putih, dipisah dari kata besar pakai tepi tua yang lebih tebal"""
        s.tulis(hs, isi, tepi=tepi, wt=wt, **k); s.it[-1]['jeda'] = jeda; return s
    def svg(s):
        tutup = lambda g, r: g.buffer(r, 16).buffer(-r, 16); d = lambda g: poli_d(g, .4); lebih = lambda i: tutup(i['sil'].buffer(i['jeda'], 16), 2)
        putih = tutup(unary_union([i['sil'] for i in s.it if not i.get('jeda')]).buffer(s.w2, 16), 2.2); semua = unary_union([putih] + [lebih(i) for i in s.it if i.get('jeda')])
        by = unary_union([affinity.translate(semua, 0, v) for v in (0, 1.6, 3.2)]).buffer(1.1)
        o = s.bl + f'<path d="{d(by)}" fill="{s.tua}" opacity=".55"/><path d="{d(putih)}" fill="{s.cp}"/>'
        for i in s.it:
            if i.get('jeda'): o += f'<path d="{d(lebih(i))}" fill="{s.tua}"/>'
            elif i['pisah']: o += f'<path d="{d(tutup(i["sil"].buffer(i["pisah"], 16), 2.2).intersection(putih))}" fill="{s.cp}"/>'
            o += i['svg']
        s.kotak = unary_union([by, s.bs] + [i['sil'] for i in s.it]).buffer(1).bounds; s.rinci = dict(putih=len(d(putih)), huruf=len(s.defs))
        return f'<defs>{s.defs}</defs>{o}'
from shapely.geometry import Point, box
def dari_poli(g, ch='*', tol=.18): return Huruf(ch, dari_d(poli_d(g, tol, 50)))
def gemuk(hs, d, buang=0):
    """tebalkan huruf tipis; buang = bintik yang luasnya di bawah ini dihapus"""
    out = []
    for h in hs:
        g = [P for P in (h.p.geoms if hasattr(h.p, 'geoms') else [h.p]) if P.area > buang]; out.append(dari_poli(unary_union(g).buffer(d, 12), h.ch))
    return out
def ulir(cx, cy, r, putaran=1.6, mulai=0, arah=1, r1=1.5):
    n = int(putaran * 26); return [(cx + math.cos(math.radians(mulai) + arah*2*math.pi*putaran*i/n) * (r + (r1-r)*i/n), cy + math.sin(math.radians(mulai) + arah*2*math.pi*putaran*i/n) * (r + (r1-r)*i/n)) for i in range(n + 1)]
def sulur(d, w0, w1, ekor=None):
    """garis yang menipis dari w0 ke w1, opsional lanjut jadi ulir"""
    L = alur(dari_d(d), 24); q = list(L.coords) + (ekor or []); n = len(q); return unary_union([LineString([q[i], q[i+1]]).buffer((w0 + (w1-w0)*i/n)/2, 8) for i in range(n-1) if q[i] != q[i+1]])
def bintang(x, y, r, rot=0, d=.5):
    q = [(x + math.cos(math.radians(rot - 90 + i*36)) * (r if i % 2 == 0 else r*d), y + math.sin(math.radians(rot - 90 + i*36)) * (r if i % 2 == 0 else r*d)) for i in range(10)]; return Polygon(q).buffer(-r*.08).buffer(r*.2, 8).buffer(-r*.08)
RAPAT, BARIS = 3.9, 7.4   # jarak antarhuruf (garis tepinya pas ketemu jadi satu) dan jarak antarkata/baris
def geser_sampai(hs, lain, jarak):
    """geser mendatar sampai jaraknya pas; dipakai buat huruf ke huruf dan kata ke kata"""
    g = lambda h: unary_union([x.p for x in h]); L = lain if hasattr(lain, 'bounds') else g(lain); G = g(hs); lo = L.bounds[0] - G.bounds[2] - 60; hi = L.bounds[2] - G.bounds[0] + jarak + 1
    d = hi
    while d > lo and affinity.translate(G, d, 0).distance(L) >= jarak: d -= .5
    return geser(hs, d + .5, 0)
def tata(hs, x, jarak=RAPAT, spasi=None):
    """huruf dirapatkan satu-satu dengan jarak yang sama"""
    out = [geser([hs[0]], x - hs[0].b[0], 0)[0]]
    for k, h in enumerate(hs[1:], 1): out.append(geser_sampai([h], out[-1:], jarak + (spasi or {}).get(k, 0))[0])
    return out
def ambil(daf, y):
    """(huruf, font, ukuran, naik, putar, tebal)"""
    return [gemuk(kata(ch, f, uk, 0, y + dy, rot=rot), tb)[0] for ch, f, uk, dy, rot, tb in daf]
def periksa(L):
    """jarak terkecil antarhuruf, antarkata, dan hiasan ke huruf"""
    if not hasattr(L, 'cek'): return
    dalam = min(x.p.distance(y.p) for w in L.cek for x, y in zip(w, w[1:])); U = [unary_union([h.p for h in w]) for w in L.cek]
    print('   ', L.id, 'antarhuruf %.1f' % dalam, '| antarkata', [round(U[i].distance(U[j]), 1) for i in range(len(U)) for j in range(i)], '| batas', [round(v) for v in unary_union(U).bounds])

@daftar
def fuwa():
    L = Papan('fuwa', 'FUWA', '#173a7c'); L.baca = 'FUWA: cloud seeding'
    a = kata('FUWA', 'CherryBomb', 109, 227, 138, jarak=1, rot=[-5, 3, -2, 5], dy=[1, -3, 1, -2]); b = batas(a)
    L.hias(awan(286, 57, 1.08, isi='#eaf4ff', garis='#2f5fb8', bayang='#bdd9f8', w=1.7), awal=True)
    L.tulis(a, ['#ffffff', '#cfe8ff', '#6fb0f7'], tepi='#2f5fb8', wt=2.2, bawah='#3b7fdc', hb_=3.6, kil=(5.2, 4, 18), pola=titik2((b[0], b[1] + 34, b[2], b[3]), 5.2, .3, 2))
    for x, y, s, r in [(262, 152, .66, 10), (289, 157, .54, 6), (314, 151, .46, 8)]: L.hias(tetes(x, y, s, r))
    L.kecil(kata('cloud seeding', 'Leckerli', 40, 402, 153, putar=-2.5), ['#fffbe9', '#ffe29a'], '#2f5fb8')
    L.hias(bintang4(566, 82, 12.5, isi='#ffd95e', garis='#c98a1c', w=1.3)).hias(bintang4(588, 101, 6, isi='#ffffff', garis='#2f5fb8', w=1.1))
    return L

@daftar
def lumen():
    L = Papan('lumen', 'Lumen', '#1f1354', garis='#fff8e6'); L.baca = 'Lumen: night lights'
    a = tata(gemuk(kata('Lumen', 'IrishGrover', 75, 0, 119, rot=[-2, 2, -2, 2, 2], sk=[1.08, 1, 1, 1, 1.03]), 2), 250); A = batas(a)
    n = gemuk(kata('night', 'Transforma', 35, 0, 152), .9); l = gemuk(kata('lights', 'Transforma', 35, 0, 152), .9); n = tata(n, 0, 3); l = tata(l, 0, 3); l = geser(l, batas(n)[2] + 13 - batas(l)[0], 0); b = n + l; b = geser(b, 634 - batas(b)[2], 0)
    L.tulis(a, ['#fffdf0', '#ffe48f', '#ffa552'], tepi='#8a3f1c', wt=2.2, bawah='#e87a3a', hb_=2.8, kil=(3.4, 2.8, 13)); L.kecil(b, ['#fbf6ff', '#cdb9ff'], '#4a2aa0', wt=2.2)
    L.hias(sabit(a[0].b[0] + 1, a[0].b[1] + 12, 13, rot=-18, w=1.7)).hias(bintang4(A[2] + 26, 84, 11, isi='#fff0b0', garis='#c98a1c', w=1.3)).hias(bintang4(A[2] + 46, 101, 6, isi='#e2d5ff', garis='#4a2aa0', w=1.1)); L.cek = [a, b]; return L

@daftar
def agrialert():
    L = Papan('agrialert', 'AgriAlert', '#0f3b2c')
    a = kata('Agri', 'Mystery', 74, 0, 119, rot=[-3, 2, -2, 2]); a[3], _ = tanpa_titik(a[3]); a = tata(gemuk(a, 1.9), 242, 4.6); q = a[3].b; tx, p = (q[0]+q[2])/2 + 1, q[1] + 3; A = batas(a)
    v = dari_poli(sulur(f'M{A[0]+3} 132C{A[0]-7} 153 {A[0]+16} 158 {A[0]+50} 157C{A[0]+80} 156 {A[0]+100} 156 {A[2]-11} 151', 4.8, 4.2, ulir(A[2]-15, 143, 7.5, 1.05, 62, -1, 3)))
    b = geser_sampai(tata(kata('Alert', 'TitanOne', 74, 0, 153, rot=[-2, 2, -2, 2, -2]), 0), a + [v], BARIS)
    L.tulis([v], ['#a6e47c', '#3aa964'], tepi='#1b5c40', wt=2.2)
    for w, c in ((6.2, '#1b5c40'), (2.9, '#7fce5f')): L.hias(Hias().g(f'M{tx-1} {p}C{tx} {p-3} {tx+1} {p-5} {tx+1} {p-8}', c, w, sil=w > 4))
    L.hias(daun(tx + 1, p - 7, .66, 22, w=1.9)).hias(daun(tx + 1, p - 7, .56, -112, isi='#c3ee86', urat='#6db84a', w=2))
    L.tulis(a, ['#f6ffd8', '#a6e47c', '#3aa964'], tepi='#1b5c40', wt=2.2, bawah='#23895a', hb_=2.4, kil=(3, 2.6, 11))
    L.hias(daun(A[0] + 6, 151, .5, 205, w=2)).hias(daun(A[0] + 40, 154.5, .52, -20, isi='#c3ee86', urat='#6db84a', w=2)).hias(daun(A[2] - 38, 153.5, .5, -25, w=2))
    L.tulis(b, ['#fff8c8', '#ffd153', '#f47f38'], tepi='#8a3a12', wt=2.2, bawah='#d9601f', hb_=3.2, kil=(4.6, 3.7, 15)); B = batas(b)
    L.hias(sorot(B[2] - 6, B[1] + 2, 11, 20, (-100, -62, -24), '#ffb347', 4.4)); L.cek = [a, b, [v]]; return L

@daftar
def malas():
    L = Papan('malas', 'MaLaS ngoding', '#24145c')
    a = kata('MaLaS', 'CherryBomb', 70, 0, 121.5, rot=[-3, 5, -3, 6, 9], dy=[0, 0, -1, 0, 0]); a = tata(a, 238); m = a[0].b; w = m[2] - m[0]; kup = Hias()
    for T in (aff(m[0] + w*.29, m[1] + 5, .78, -10), aff(m[0] + w*.76, m[1] + 3, .78, 9, -1)): kup.p('M-15 9C-16-4-14.6-15-12-20C-11-22-8.6-22-7-20.4C0-14 7-6 11 3Z', '#cbb0ff', T, '#35217e', 4.4).p('M-9.6 4C-10.4-3-9.8-9-8.4-13C-3-8.4 1.4-3 4 2Z', '#ff9fcf', T, sil=False)
    L.hias(kup); x, y = a[4].b[2] - 8, a[4].b[3] - 9; e1 = f'M{x-6} {y}C{x+18} {y+8} {x+32} {y-6} {x+27} {y-24}C{x+23} {y-37} {x+32} {y-45} {x+41} {y-38}'
    L.hias(Hias().g(e1, '#35217e', 12.4).g(e1, '#8f6cf0', 8, sil=False).g(f'M{x+30} {y-38}C{x+33} {y-42} {x+38} {y-42} {x+41} {y-38}', '#e9dcff', 8, sil=False))
    # jejak kaki kucing jalan ke "ngoding", lalu gelembung mimpi dari ekornya
    J = Hias()
    for px, py, pr in ((262, 150, 68), (300, 143, 74), (338, 151, 70), (376, 144, 78)):
        J.p(lingkar(px, py, 5.2), '#b79bf5', sil=False)
        for o in (-48, 0, 48): J.p(lingkar(px + math.sin(math.radians(pr + o))*8.6, py - math.cos(math.radians(pr + o))*8.6, 2.3), '#b79bf5', sil=False)
    L.belakang(J); gx, gy = x + 98, 87; aw = unary_union([Point(gx + dx, gy + dy).buffer(r, 24) for dx, dy, r in ((-30, 2, 13), (-13, -7, 15), (9, -8, 16), (28, 0, 13.5), (12, 8, 13), (-12, 8, 13))]); G = Hias().p(poli_d(aw, .1, 50), '#fdf8ff', garis='#35217e', w=2.2)
    for bx, by, r in ((gx - 40, gy + 19, 4.4), (gx - 49, gy + 26, 2.8)): G.p(lingkar(bx, by, r), '#fdf8ff', garis='#35217e', w=2)
    for zx, zy, k in ((gx - 25, gy + 9, 2.3), (gx - 11, gy + 8, 3), (gx + 7, gy + 8, 3.8)):
        z = unary_union([box(zx + c*k - .02, zy - (4-t)*k - .02, zx + (c+1)*k + .02, zy - (3-t)*k + .02) for t, br in enumerate(('1111', '0011', '0110', '1111')) for c, q in enumerate(br) if q == '1'])
        G.p(poli_d(z, .01, 50), '#23a596', sil=False)
    L.hias(G)
    L.tulis(a, ['#f3e9ff', '#bda0ff', '#7650e4'], tepi='#35217e', wt=2.3, bawah='#5a38c4', hb_=3, kil=(4.2, 3.4, 14))
    cx, cy = (m[0]+m[2])/2, m[3] - 27; muka = Hias()
    for d in (-1, 1): muka.g(f'M{cx + d*12 - 5.5} {cy - 2}q5.500 6 11 0', '#35217e', 2.7, sil=False).p(lingkar(cx + d*16.5, cy + 6, 3.1), '#ff9fcf', sil=False)
    L.hias(muka.g(f'M{cx - 5} {cy + 4}q2.500 3.600 5 0q2.500 3.600 5 0', '#35217e', 2.1, sil=False))
    b = kata('ngoding', 'Pixelify', 47, 0, 153); b = geser(b, 616 - batas(b)[2], 0); L.tulis(b, ['#e2fff7', '#8bf0d8', '#3cc4b0'], tepi='#0f4f57', wt=2.2, bawah='#239a90', hb_=2.6); bb = batas(b)
    L.hias(Hias().p(f'M{bb[2]+8} 147.6h14v5.400h-14z', '#ffe27a', garis='#0f4f57', w=4)); L.cek = [a, b]; return L

@daftar
def cdc():
    L = Papan('cdc', 'Placement Monitoring', '#4c1a10', garis='#fffaf0')
    a = kata('Placement', 'Shrikhand', 53, 230, 105, putar=-2)
    L.tulis(a, ['#ffe9d2', '#ffab74', '#ee6b3e'], tepi='#7a2417', wt=2, bawah='#cf4f2a', hb_=2.6, kil=(3.2, 2.7, 12))
    b = kata('Monitoring', 'Bowlby', 48, 292, 151, putar=-2); x0, y0, x1, y1 = b[1].b; cx, cy, r = (x0+x1)/2, (y0+y1)/2 + .4, (y1-y0)/2 + 1.2
    L.tulis([h for i, h in enumerate(b) if i != 1], ['#fffef6', '#ffeec2', '#f3bf66'], tepi='#7a3a18', wt=2, bawah='#d9963e', hb_=2.6, kil=(3, 2.5, 10), pisah=2.4)
    k = Hias().g(f'M{cx+r*.72} {cy+r*.72}L{cx+r*1.42} {cy+r*1.42}', '#7a2c18', 10).g(f'M{cx+r*.78} {cy+r*.78}L{cx+r*1.42} {cy+r*1.42}', '#ff9a5a', 6, sil=False)
    k.p(lingkar(cx, cy, r), '#ff9a5a', garis='#7a2c18', w=3.4).p(lingkar(cx, cy, r*.66), '#fffaf0', garis='#7a2c18', w=1.7).g(f'M{cx-r*.36} {cy+r*.04}A{r*.4} {r*.4} 0 0 1 {cx+r*.02} {cy-r*.38}', '#ffd9b0', 2.6, sil=False); L.hias(k, pisah=2.4)
    g = Hias(); bx, by = batas(a)[2] + 13, 98
    for i, (hh, c) in enumerate([(11, '#ffcf7a'), (19, '#ff9a5a'), (28, '#ff7a52')]): g.p(f'M{bx+i*12} {by-i*.6}v{-hh}q0-2.4 2.4-2.4h4.6q2.4 0 2.4 2.4v{hh}z', c, garis='#7a2c18', w=1.8)
    L.hias(g); return L

@daftar
def arsip():
    L = Papan('arsip', 'Badge Collection', '#151a5a')
    a = kata('Badge', 'BagelFat', 82, 226, 119, jarak=1, rot=[-4, 2, -2, 2, 4], dy=[0, 0, 0, -2, -3]); b = batas(a); t = b[3] - b[1]
    sudut = ''.join(f'M{x} {b[3]+4}l{34} {-t-8}h{w}l-34 {t+8}z' for x, w in [(b[0]-4, 11), (b[0]+33, 18), (b[0]+88, 10), (b[0]+124, 21), (b[0]+180, 12)])
    L.kecil(kata('Collection', 'OleoSwash', 57, 411, 154.5, putar=-2), ['#fff9e0', '#ffdc8c'], '#2d349a', wt=2.2, bawah='#f0bd68', hb_=2.4)
    L.tulis(a, ['#f6f3ff', '#c0c6ff', '#7080f6'], tepi='#2d349a', wt=2.2, bawah='#4a57d6', hb_=3.2, kil=(4.2, 3.4, 15), pola=f'<path d="{ke_d(dari_d(sudut))}" fill="#ffffff" opacity=".34"/>')
    x, y = 491, 82; m = Hias(); k = .84; Q = aff(x, y, k)
    m.p('M-9 8l-7 27l9.5-4.5l6 8.5l5-26z', '#cdb4ff', Q, garis='#2d349a', w=1.8).p('M9 8l7 27l-9.5-4.5l-6 8.5l-5-26z', '#a98cf5', Q, garis='#2d349a', w=1.8)
    q = unary_union([Point(math.cos(i*math.pi/5)*15.5, math.sin(i*math.pi/5)*15.5).buffer(5.6) for i in range(10)] + [Point(0, 0).buffer(16)]); m.p(poli_d(q, .12), '#ffd873', Q, garis='#2d349a', w=1.8).p(lingkar(0, 0, 12.4), '#fff3cc', Q, sil=False); m.svg += bintang5(x, y + .5, 9.4*k, isi='#f5a93c', garis='#b56a14', w=1, kil=False).svg
    L.hias(m, pisah=2.4); return L

@daftar
def inv():
    L = Papan('inv', 'Tool Galaxy', '#0a2c3a')
    ob = 'M322 158C214 154 220 118 296 100C390 76 590 54 622 80C640 98 606 126 572 138'
    L.belakang(Hias().g(ob, '#8fe8dc', 2.4).g(ob, '#ffffff', 1, sil=False, op='.75')).belakang(planet(566, 69.5, 8, '#ffd36a', '#e39a35', '#fff6d8', garis='#7a4a12', w=1.6))
    T, o1, o2, l = gemuk(kata('Tool', 'Cottorway', 48, 0, 92), .8); r = 16.5; cy = 92 - r + 1; ling = lambda o: Huruf('o', dari_d(lingkar(100, cy, r)))
    pl = Huruf('o', dari_poli(planet(100, cy, r - 1.5, '#fff', '#fff', '#fff', '#fff', rot=-22, w=2, k=1.14).sil).r); T, o1, o2, l = tata([T, ling(o1), pl, l], 234, 4.6)
    L.tulis([T, l], ['#fff6d4', '#ffd36a'], tepi='#7a4a12', wt=2.1, bawah='#e8a637', hb_=2.2, kil=(2.8, 2.4, 10))
    cx = (o1.b[0]+o1.b[2])/2; L.hias(Hias().p(lingkar(cx, cy, r), L.grad(['#d8fbff', '#58cfe0'], cy - r, cy + r), garis='#7a4a12', w=2.6).p(poli_d(bintang(cx, cy + .6, r*.8, 0), .1, 80), '#ffd36a', garis='#b9741e', w=1.6, sil=False))
    cx = (o2.b[0]+o2.b[2])/2; L.hias(planet(cx, cy, r - 1.5, '#ffb36b', '#e8803f', '#ffe9c9', '#9fe9dc', '#7a4a12', '#7a4a12', rot=-22, w=2, k=1.14))
    b = tata(gemuk(kata('Galaxy', 'Cottorway', 76, 0, 152, rot=[-2, 2, -1, 2, -2, 2]), 1), 0); atas = batas(b)[1]; b = geser(b, 318 - batas(b)[0], max(0, 92 + .8 + BARIS - atas)); B = batas(b)
    ps = [bintang(b[0].b[0] + 3, b[0].b[3] - 5, 9.5, -14), bintang(b[5].b[2] - 1, b[5].b[1] + 1, 10, 12)]; B = batas(b)
    besar = lambda g: max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    b = [dari_poli(besar(h.p.difference(unary_union([q.buffer(3.6) for q in ps]))), h.ch) for h in b]
    L.tulis(b, ['#f4fffc', '#94efde', '#30aeb8'], tepi='#0f5560', wt=2.3, bawah='#1f8c98', hb_=3, kil=(3.8, 3, 13))
    for x, y, r, t, c in [(276, 130, 7, -12, '#ffe07a')]: L.hias(Hias().p(poli_d(bintang(x, y, r, t), .1, 80), c, garis='#0f5560', w=2))
    for q in ps: L.hias(Hias().p(poli_d(q, .1, 80), '#ffe07a', garis='#0f5560', w=2))
    L.cek = [[T, l], [o1], [o2], b]; return L

@daftar
def jejak():
    L = Papan('jejak', '2026 Trail', '#431536')
    a = kata('2026', 'Rammetto', 62, 228, 116, rot=[-4, 3, -3, 4], dy=[1, 0, 0, -1]); jl = 'M233 143C262 130 298 151 332 143C358 137 392 136 440 150'
    L.hias(Hias().g(jl, '#7f2a58', 15).g(jl, '#f6ddea', 11, sil=False).g(jl, '#f2a93c', 2.2, sil=False, dash='6 6'))
    L.tulis(a, ['#fff4f9', '#ffbdd9', '#ee7aac'], tepi='#7f2a58', wt=2.2, bawah='#d65a92', hb_=3.2, kil=(4, 3.4, 14))
    b = kata('Trail', 'Leckerli', 87, 432, 151, putar=-3); b[3], (tx, ty, tw) = tanpa_titik(b[3])
    L.tulis(b, ['#fff8d8', '#ffdb7c', '#f5a03c'], tepi='#7a4212', wt=2.2, bawah='#dd8428', hb_=3.2, kil=(4.6, 3.7, 16), pisah=2.6)
    L.hias(Hias().g(f'M{tx-3} {ty+13}V{ty-21}', '#7f2a58', 4).p(f'M{tx-2} {ty-22}C{tx+8} {ty-26} {tx+14} {ty-17} {tx+25} {ty-21}C{tx+22} {ty-14} {tx+22} {ty-11} {tx+24} {ty-5}C{tx+14} {ty-2} {tx+8} {ty-10} {tx-2} {ty-6}Z', '#ff8fbe', garis='#7f2a58', w=1.9))
    return L

@daftar
def kontak():
    L = Papan('kontak', 'Send a Signal', '#1a2a74')
    a = ambil([('S', 'Cottorway', 45, 0, -3, .5), ('e', 'Transforma', 52, 0, 2, 1.7), ('n', 'Transforma', 52, 0, 0, 1.7), ('d', 'Cottorway', 44, 0, 2, .5), ('a', 'Cottorway', 45, 0, 3, .5)], 95); a = tata(a, 230, 3.8, {4: 11})
    b = ambil([('S', 'Cottorway', 74, 0, -3, .9), ('ı', 'Cottorway', 70, 0, 2, .9), ('g', 'Cottorway', 68, -5, -2, .9), ('n', 'Transforma', 79, 0, 0, 2.6), ('a', 'Cottorway', 70, 0, 2, .9), ('l', 'Transforma', 79, 0, 2, 2.6)], 148); b = geser_sampai(tata(b, 0), a, BARIS); q = b[1].b; tx, ty = (q[0]+q[2])/2 + 1, q[1] - 11.5
    L.tulis(a, ['#fff2f8', '#ffb6d6', '#f77cb0'], tepi='#8c2f66', wt=2.1, bawah='#e0609a', hb_=2.1, kil=(2.4, 2.2, 9)); L.tulis(b, ['#f5f9ff', '#aecdff', '#5688f0'], tepi='#2a469e', wt=2.3, bawah='#3a68d6', hb_=2.8, kil=(3.8, 3, 13)); L.hias(hati(tx, ty, .92, -4, w=1.8))
    T = aff(282, 132, 1.12, -12); L.belakang(Hias().g('M228 148C240 153 252 150 262 142', '#ffd6e8', 2.2, sil=False, dash='.1 5.6').g('M301 128C312 122 322 121 332 124', '#ffd6e8', 2.2, sil=False, dash='.1 5.6'))
    L.hias(Hias().p('M-13-8.4q0-1.6 1.6-1.6h22.8q1.6 0 1.6 1.6v16.8q0 1.6-1.6 1.6h-22.8q-1.6 0-1.6-1.6z', '#fff8ee', T, garis='#2a469e', w=1.8).g('M-11.6-8.6L0 1.4L11.6-8.6', '#2a469e', 1.5, T, sil=False)).hias(hati(282.6, 133.6, .5, -12, w=1.1)); gl = Hias(); X, Y = batas(b)[2] + 6, 96
    for i, r in enumerate((9, 17)): gl.g(f'M{X + math.cos(math.radians(-78))*r} {Y + math.sin(math.radians(-78))*r}A{r} {r} 0 0 1 {X + math.cos(math.radians(2))*r} {Y + math.sin(math.radians(2))*r}', ['#ff7fb4', '#ff9cc6', '#ffc0dc'][i], 4.4)
    L.hias(gl); L.cek = [a, b]; return L

@daftar
def dara():
    L = Logo('dara', 'Hi, I’m Dara', w=560, h=250, warna='#7a55dc', dalam='#2f1f78', putih=9, luar=5.6, tebal=(0, 10), tutup=16); L.baca = 'Hi, I’m Dara'
    a = kata('Dara', 'CherryBomb', 212, 26, 212, jarak=0, rot=[-6, 3, -3, 6], dy=[0, -4, 2, -4]); b = batas(a); x0, y0, x1, y1 = a[3].b; w = x1 - x0
    kup = Hias()
    for px, rr, sx in [(.3, -14, 1), (.64, 12, -1)]:
        T = aff(x0 + w*px, y0 + 14, 2.15, rr, sx); kup.p('M-9 8C-13-8-12.6-24-6-30C-2.6-33 1.6-32 4-28C9-20 10-6 8 8Z', '#ffd3ea', T, '#5a37b8', 7).p('M-4.4 6C-7.4-6-7.4-18-3.4-24C-1.6-26.4.8-26 2-23C4.8-16 5-4 3.6 6Z', '#ff94c8', T, sil=False)
    L.hias(kup)
    L.tulis(a, ['#fff6fc', '#ffc4e2', '#cba6fb', '#86bdff'], tepi='#5a37b8', wt=3.5, bawah='#7f5ae0', hb_=6.4, kil=(9.8, 7.8, 36), pola=titik2((b[0], b[1] + 84, b[2], b[3]), 9, .4, 3.4, op='.42'))
    hx, hy, hw = lubang(a[0]); L.hias(bintang5(hx + 1, hy + 2, hw*.44, -8, w=2.4))
    L.hias(planet(b[2] + 12, y1 - 22, 15, '#8fd0ff', '#4f8fe0', '#eaf7ff', '#ffe08a', '#a8741e', '#2f3f9a', w=2.4, k=1.6))
    L.hias(hati(a[2].b[0] + 30, a[2].b[1] - 8, 1.35, -10, w=2))
    c = kata('Hi, I’m', 'Leckerli', 56, 40, 36, putar=-5); q = batas(c); bm = [(q[0]+q[2])/2, (q[1]+q[3])/2]
    kt = affinity.rotate(box(bm[0]-103, bm[1]-19, bm[0]+103, bm[1]+19).buffer(15, 16), -5); ek = Polygon([(q[0]-8, q[3]-10), (q[0]+22, q[3]+2), (q[0]-20, q[3]+27)]).buffer(2.5, 8)
    kt = kt.union(ek).buffer(-1.5).buffer(3).buffer(-1.5)
    bl = Hias().p(poli_d(affinity.translate(kt, 7, 8), .2), '#ffd95e', garis='#2f1f78', w=5).p(poli_d(kt, .2), '#ffffff', garis='#2f1f78', w=5)
    L.hias(bl, luar=False); L.tulis(c, ['#9a6cf5', '#5f3fd0'], luar=False)
    return L
