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
    a = kata('Lumen', 'Shrikhand', 98, 236, 130, jarak=-1, rot=[-3, 1, -1, 2, 3], dy=[0, 1, 0, -1, -2]); b = batas(a)
    L.tulis(a, ['#fffdf0', '#ffe48f', '#ffa552'], tepi='#8a3f1c', wt=2.2, bawah='#e87a3a', hb_=3.4, kil=(4.6, 3.7, 17))
    L.kecil(kata('night lights', 'Yellowtail', 47.5, 456, 150.5, putar=-3), ['#fbf6ff', '#cdb9ff'], '#4a2aa0')
    L.hias(sabit(242, 66, 19, rot=-18, w=1.5)).hias(bintang4(615, 85, 12.5, isi='#fff0b0', garis='#c98a1c', w=1.3)).hias(bintang4(634, 104, 6.5, isi='#e2d5ff', garis='#4a2aa0', w=1.1))
    return L

@daftar
def agrialert():
    L = Papan('agrialert', 'AgriAlert', '#0f3b2c')
    a = kata('Agri', 'Leckerli', 92, 226, 127, putar=-4); a[3], (tx, ty, tw) = tanpa_titik(a[3]); p = a[3].b[1] + 3
    for w, c in ((6.2, '#1b5c40'), (2.9, '#7fce5f')): L.hias(Hias().g(f'M{tx-1} {p}C{tx} {p-5} {tx+1} {p-8} {tx+1} {p-11}', c, w, sil=w > 4))
    L.hias(daun(tx + 1, p - 9, .98, 4, w=1.8)).hias(daun(tx + 1, p - 9, .83, -112, isi='#c3ee86', urat='#6db84a', w=1.8))
    L.tulis(a, ['#f6ffd8', '#a6e47c', '#3aa964'], tepi='#1b5c40', wt=2.2, bawah='#23895a', hb_=3.1, kil=(4.4, 3.5, 15))
    b = kata('Alert', 'TitanOne', 78, 405, 152, jarak=.8, rot=[-3, 2, -2, 3, -3], dy=[0, -1, 0, -1, -2])
    L.tulis(b, ['#fff8c8', '#ffd153', '#f47f38'], tepi='#8a3a12', wt=2.2, bawah='#d9601f', hb_=3.4, kil=(4.8, 3.9, 16), pisah=2.6)
    L.hias(sorot(607, 92, 10, 21, (-104, -66, -28), '#ffb347', 4.6))
    return L

@daftar
def malas():
    L = Papan('malas', 'MaLaS ngoding', '#24145c')
    a = kata('MaLaS', 'CherryBomb', 90, 230, 131, rot=[-4, 3, -2, 3, 5], dy=[0, -1, 2, -1, 0]); m = a[0].b; w = m[2] - m[0]; kup = Hias()
    for T in (aff(m[0] + w*.29, m[1] + 5, 1.12, -10), aff(m[0] + w*.76, m[1] + 3, 1.12, 9, -1)): kup.p('M-15 9C-16-4-14.6-15-12-20C-11-22-8.6-22-7-20.4C0-14 7-6 11 3Z', '#cbb0ff', T, '#35217e', 4).p('M-9.6 4C-10.4-3-9.8-9-8.4-13C-3-8.4 1.4-3 4 2Z', '#ff9fcf', T, sil=False)
    L.hias(kup); x, y = a[4].b[2], a[4].b[3]; q = lambda dx, dy: f'{x + dx*.8} {y + dy*.8}'
    e1 = f'M{q(-16, -10)}C{q(14, 2)} {q(30, -16)} {q(22, -38)}C{q(17, -52)} {q(28, -62)} {q(38, -54)}'; e2 = f'M{q(25, -54)}C{q(28, -59)} {q(33, -59)} {q(38, -54)}'
    L.hias(Hias().g(e1, '#35217e', 12.6).g(e1, '#8f6cf0', 8.6, sil=False).g(e2, '#e9dcff', 8.6, sil=False))
    L.tulis(a, ['#f3e9ff', '#bda0ff', '#7650e4'], tepi='#35217e', wt=2.3, bawah='#5a38c4', hb_=3.4, kil=(4.8, 3.8, 16))
    b = kata('ngoding', 'Pixelify', 58, 402, 153); L.tulis(b, ['#e2fff7', '#8bf0d8', '#3cc4b0'], tepi='#0f4f57', wt=2.2, bawah='#239a90', hb_=2.8, pisah=2.6); bb = batas(b)
    L.hias(Hias().p(f'M{bb[2]+8} 147h16v6h-16z', '#ffe27a', garis='#0f4f57', w=4), pisah=2.6)
    return L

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
    a = kata('Tool', 'Bungee', 49, 230, 101, jarak=1, putar=-3); T, o1, o2, l = a
    L.tulis([T, l], ['#fff6d4', '#ffd36a'], tepi='#7a4a12', wt=2.1, bawah='#e8a637', hb_=2.6, kil=(3.1, 2.6, 10))
    for o, isi, gl, tr, c in [(o1, '#ffb36b', '#e8803f', '#ffe9c9', '#ffe08a'), (o2, '#9fe9dc', '#3aa6ab', '#effffb', None)]:
        x0, y0, x1, y1 = o.b; L.hias(planet((x0+x1)/2, (y0+y1)/2, (y1-y0)/2 - .4, isi, gl, tr, c, '#7a4a12', '#5a2a4a', rot=-22, w=2.1, k=1.5))
    b = kata('Galaxy', 'Chango', 73, 284, 149, putar=-2)
    L.tulis(b, ['#f4fffc', '#94efde', '#30aeb8'], tepi='#0f5560', wt=2.3, bawah='#1f8c98', hb_=3.4, kil=(4.3, 3.5, 15), pisah=2.6)
    ob = 'M294 152C216 142 226 110 300 94C390 74 588 58 616 80C630 92 612 110 588 124'
    L.belakang(Hias().g(ob, '#8fe8dc', 2.2, sil=False).g(ob, '#ffffff', .9, sil=False, op='.75')).belakang(planet(575, 74, 7.5, '#ffd36a', '#e39a35', '#fff6d8', garis='#7a4a12', w=1.5)).belakang(planet(245, 135, 5.4, '#9fe9dc', '#3aa6ab', '#effffb', garis='#0f5560', w=1.3))
    L.hias(bintang4(488, 82, 12, isi='#fff0b0', garis='#c98a1c', w=1.3)).hias(bintang4(512, 93, 6, isi='#ffffff', garis='#1c8a94', w=1.1))
    return L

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
    a = kata('Send a', 'Leckerli', 47, 228, 96, putar=-3)
    L.tulis(a, ['#fff2f8', '#ffb6d6', '#f77cb0'], tepi='#8c2f66', wt=2.1, bawah='#e0609a', hb_=2.4, kil=(2.9, 2.6, 10))
    b = kata('Signal', 'TitanOne', 77, 345, 150.5, jarak=1, rot=[-4, 2, -2, 2, -2, 3], dy=[0, 0, -2, -1, -2, -2]); b[1], (tx, ty, tw) = tanpa_titik(b[1])
    L.tulis(b, ['#f5f9ff', '#aecdff', '#5688f0'], tepi='#2a469e', wt=2.3, bawah='#3a68d6', hb_=3.4, kil=(4.7, 3.8, 16), pisah=2.6)
    L.hias(hati(tx, ty + 1, 1, -6, w=1.7), pisah=2.4)
    L.belakang(Hias().g('M230 152C244 158 262 156 274 144', '#ffd6e8', 2.2, sil=False, dash='.1 5.6').g('M306 128C318 121 330 119 344 122', '#ffd6e8', 2.2, sil=False, dash='.1 5.6'))
    T = aff(290, 134, 1.12, -14); L.hias(Hias().p('M-13-8.4q0-1.6 1.6-1.6h22.8q1.6 0 1.6 1.6v16.8q0 1.6-1.6 1.6h-22.8q-1.6 0-1.6-1.6z', '#fff8ee', T, garis='#2a469e', w=1.8).g('M-11.6-8.6L0 1.4L11.6-8.6', '#2a469e', 1.5, T, sil=False)).hias(hati(290.6, 135.6, .5, -14, w=1.1)); gl = Hias(); X, Y = batas(b)[2] + 3, 97
    for i, r in enumerate((11, 21, 31)): gl.g(f'M{X + math.cos(math.radians(-78))*r} {Y + math.sin(math.radians(-78))*r}A{r} {r} 0 0 1 {X + math.cos(math.radians(2))*r} {Y + math.sin(math.radians(2))*r}', ['#ff7fb4', '#ff9cc6', '#ffc0dc'][i], 4.8)
    L.hias(gl); return L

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
