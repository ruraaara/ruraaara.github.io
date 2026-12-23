# DESIGN.md: Dara’s Portfolio

Panduan tampilan situs ini. Semua nilai di bawah sama dengan yang ada di `:root` pada `css/style.css`. Kalau menambah sesuatu, pakai nama tokennya (`var(--t4)`), jangan angka lepas.

## Arah

**Portofolio sebagai peta event game.** Tiap proyek adalah satu layar event dengan pemandangannya sendiri, alat adalah planet, dan tahun 2026 adalah jalan yang diikuti chibi Dara.

- **Dipakai siapa:** perekrut, dosen, dan panitia lomba yang ingin tahu Dara bisa apa dalam satu kali gulir.
- **Rasanya:** ceria dan berbintang, tapi angka dan hasil kerjanya gampang dibaca.
- **Satu gaya untuk semua benda:** pin enamel. Warna rata, dipisah garis logam emas, satu gambar kecil yang ada ceritanya.
- **Asal arahnya:** dari situs ini sendiri dan gambar-gambar referensi.
- **Satu tampilan saja:** langit malam. Tidak ada mode terang dan gelap terpisah.

**Yang dihindari**, karena membuat situs terasa seperti judi online: kilau kaca, cahaya di pinggir tombol, isi bergradasi pada tombol, kartu, dan lencana, bintang peringkat (★★★★★), sayap, permata mengilap, dadu, dan koin.

## Warna

Dasar lembut dan luas, warna menyala hanya untuk hal yang perlu dilihat duluan. Tulisan minimal berkontras 4,5:1 dengan latarnya.

| Token | Nilai | Peran |
|---|---|---|
| `--txt`, `--txt2` | `#F6F3FF`, `#E1DBEC` | tulisan utama dan kedua di latar gelap |
| `--ink`, `--ink2` | `#47435E`, `#6A6480` | tulisan utama dan kedua di kartu krem |
| `--onY` | `#3e2f6e` | tulisan dan ikon di atas kuning |
| `--malam` | `#2B2F57` | latar halaman |
| `--pearl` | `#FBF8F1` | kartu krem |
| `--line` | `#E5DBC8` | garis di kartu krem |
| `--panel` | `rgba(27,33,92,.72)` | panel di atas langit malam |
| `--bar` | `rgba(47,39,106,.97)` | bilah atas dan menu bawah |
| `--yellow` | `#ffd66b` | aksi utama: tombol Contact dan lingkaran ikon di tombol |
| `--gold` | `#c9a76c` | garis logam di pin, bingkai, dan tombol |
| `--goldL` | `#EBD39C` | garis saat disentuh kursor, planet yang dipilih |
| `--pink`, `--lilac`, `--violet` | `#EBC3D3`, `#AE9CC6`, `#62579B` | penanda dan label kategori |
| `--focus` | `#FFE08A` | garis fokus keyboard (ungu tua di atas kartu krem) |

**Warna tiap bagian** (`--a` sampai `--e`, diisi `app.js`): `a` terang, `b` aksen, `c` gelap, `d` tengah, `e` tombol dan label. Tulisan di atas `e` selalu putih, jadi `e` harus cukup gelap.

| Proyek | Keluarga warna | `e` |
|---|---|---|
| FUWA | biru langit | `#3b6abc` |
| Lumen | ungu malam | `#6c52c8` |
| AgriAlert | hijau sawah | `#167a53` |
| MaLaS ngoding | lilac dan pink | `#7656c9` |
| Placement Monitoring | jingga senja | `#ae502b` |

**Kotak temuan** (isi, garis): emas `#fde6ad`, `#cfa650`; ungu `#e5d9fb`, `#a78ddd`; biru `#d5e6fb`, `#83aadf`. Warnanya cuma pembeda, bukan peringkat.

Kartu Badge Collection mencampur warna pinnya dengan biru malam pakai `color-mix(in oklch, …)`. Kalau dicampur di `srgb`, hijau dan jingga jadi cokelat kusam.

Warna langit tiap bagian ada di `COL` dan `GRAD` (`js/scene.js`).

## Huruf

| Font | Dipakai untuk | Alasan |
|---|---|---|
| **Potta One** | tombol, label, judul kecil | gemuk dengan takikan kuas, seperti logo game |
| **Mochiy Pop One** | angka dan `% + , .` di tulisan Potta | angka 7 dan titik desimal Potta susah dibaca |
| **RocknRoll One** | semua teks bacaan | bulat dan ramah, tetap jelas di ukuran kecil |

Ketiganya gratis (lisensi OFL, lihat `fonts/OFL.txt`), disimpan di `fonts/`, total 37 KB. Tiap font hanya punya satu ketebalan. Pembeda penting atau tidaknya tulisan adalah ukuran dan fontnya, bukan tebal tipisnya.

### Judul bergaya logo

Nama Dara dan sembilan judul papan adalah gambar (`img/judul/*.svg`) yang memadukan dua font per judul, misalnya huruf gembung dengan tulisan tangan. Hurufnya sudah jadi bentuk, jadi pengunjung tidak mengunduh fontnya.

- **Hurufnya bercerita.** Dua kata bertumpuk miring, dan satu atau dua huruf memegang benda dari isinya: tunas di “Agri”, telinga kucing di “MaLaS”, kaca pembesar di “Monitoring”, jalan dan bendera di “2026 Trail”.
- **Papannya tetap kelihatan.** Tinggi papan setengah tinggi pin (108 dari 216), jadi dua kata muat dan bingkainya masih utuh di sekelilingnya. Yang boleh lewat tepi atas cuma benda kecil seperti awan, bulan, atau telinga.
- **Kalau judul tidak muat, papannya yang menyesuaikan,** bukan hurufnya yang dikecilkan sampai polos.
- **Kata besar:** isi bergradasi, garis tepi tua, lalu garis putih tipis yang mengikuti bentuk huruf. **Kata kecil dari font tipis:** tanpa garis putih, tepi tuanya lebih tebal.
- Dua warna utama per judul, diambil dari tabel di bawah: satu sewarna papannya, satu lagi kontrasnya.
- Teks aslinya tetap ada untuk pembaca layar.

### Hiasan papan judul

Hurufnya sudah ramai, jadi hiasannya harus tenang. Patokannya papan FUWA.

1. **Satu alur, dua gugus.** Satu alur memeluk papan (ombak, awan, sulur, pita, jalan), satu gugus di pin, satu gugus di ujung kanan. Sudah.
2. **Atas judul dibiarkan lega.** Paling banyak tiga benda kecil yang sejenis, misalnya tiga lampion atau tiga jejak kaki.
3. **Cuma tiga warna,** dan pin, judul, serta hiasannya memakai tiga warna yang sama. Warna yang muncul sendirian di satu tempat berarti salah tempat.
4. **Jangan mengulang.** Benda yang sudah ada di pin atau di judul tidak digambar lagi di hiasannya.
5. **Latar mengalah.** Bintang besar, lentera, dan kertas di `scene.js` tidak digambar di sekitar papan.

| Papan | Warna papan | Warna terang | Aksen |
|---|---|---|---|
| FUWA | biru `#5a8be0` | putih awan `#eaf4ff` | emas `#ffd95e` |
| Lumen | ungu malam `#6c52c8` | emas `#ffd36b` | ungu muda `#cdb9ff` |
| AgriAlert | hijau `#46a077` | hijau pucuk `#a6e47c` | emas jingga `#ffd153` |
| MaLaS ngoding | ungu `#8a6be0` | mint `#8bf0d8` | merah muda `#f7c9e0` |
| Placement Monitoring | bata `#e07d58` | krem emas `#ffeec2` | jingga `#ff9a5a` |
| Badge Collection | biru malam `#4e66d4` | emas `#ffd873` | ungu muda `#cdb4ff` |
| Tool Galaxy | hijau laut `#3f9ea0` | mint `#94efde` | emas `#ffd36a` |
| 2026 Trail | magenta `#d0729f` | merah muda `#ffbdd9` | emas jingga `#ffdb7c` |
| Send a Signal | biru `#5a7ee0` | biru muda `#aecdff` | merah muda `#ffb6d6` |

| Token | Ukuran | Tinggi baris | Dipakai untuk |
|---|---|---|---|
| `--t1` | 12px | 1.3 | penanda mini: medali, pita papan di HP |
| `--t2` | 13px | 1.3 | label, nama planet, pita di laptop |
| `--t3` | 14px | 1.45 | keterangan pendek |
| `--t4` | 16px | 1.6 | isi dan tombol |
| `--t5` | 18px | 1.5 sampai 1.6 | bio, pertanyaan misi, judul kartu kecil |
| `--t6` | 20 sampai 26px | 1.1 | angka temuan |
| `--t7` | paling besar 38px | 1 | judul papan kalau logonya tidak dipakai |
| `--t8` | 84 sampai 156px | .95 | nama Dara kalau logonya tidak dipakai |

Gaya bahasa: Inggris (ejaan US), kalimat pendek, kata kerja jelas di tombol (“Open dashboard”, “Copy email”). Desimal pakai titik (`0.705`), tanggal ditulis `Apr 26, 2026`.

## Jarak

Kelipatan 4: `--g1` 4, `--g2` 8, `--g3` 12, `--g4` 16, `--g5` 24, dan `--g6` 20 sampai 56px (jarak antarkolom). Isi kartu berjarak `--g5` dari tepinya di laptop, sekitar `--g4` di HP dan laptop yang layarnya pendek.

Tata letak berubah di lebar 1100, 960, 560, 374, dan 350px, juga di laptop yang layarnya pendek (tinggi 820px ke bawah).

## Bentuk

- **Sudut:** `--r1` 14px tombol, `--r2` 18px panel, `--r3` 24px kartu besar, `--r4` pil.
- **Bayangan:** `--s1` benda kecil, `--s2` kartu. Tidak ada bayangan lain untuk kartu dan panel.

## Komponen

| Komponen | Aturan |
|---|---|
| Tombol utama (`.btn.pri`, `.cta`) | warna rata `--e`, garis emas, lingkaran kuning berisi ikon, tinggi minimal 44px |
| Tombol kedua (`.btn.sec2`) | putih mutiara dengan garis `--line` |
| Tombol tenang (`.copy`) | warna `--bar` dengan garis krem |
| Contact di bilah atas | satu-satunya tombol yang seluruhnya kuning |
| Saat disentuh kursor | naik 2 sampai 4px |
| Fokus keyboard | garis 3px `--focus`, jarak 4px |
| Papan judul | pin di kiri, judul logo di dalam papan, pita kecil untuk nama lomba tepat di bawah papan; ujung kanan papan beda tiap tema |
| Kartu misi | pertanyaan, tiga langkah, tiga temuan, alat, tombol |
| Jendela | screenshot dashboard asli, seluruhnya bisa diklik; puncaknya lencana segi enam bergambar tema proyek |
| Lencana kuliah | pin menembus tepi atas kartu, seluruh kartu bisa diklik ke repo-nya |

Situs ini tidak punya formulir atau tombol nonaktif. Kalau nanti ada, tambahkan aturannya di sini.

## Pin enamel

Semua lencana, emblem papan, ikon menu, dan titik di 2026 Trail memakai 31 pin di `img/pin/`. Gambarnya ditulis di `tools/pin-*.js`.

1. **Warna rata.** Tidak ada gradasi, kilau, atau cahaya.
2. **Garis logam `#c9a76c`** memisahkan semua bidang, tebalnya sama di seluruh pin.
3. **Bingkai gelap, lalu satu pita krem,** lalu gambar di dalamnya.
4. **Satu benda utama yang besar dan terang,** satu warna aksen, sisanya sekeluarga. Aksen pin di papan judul mengikuti tabel di “Hiasan papan judul”.
5. **Selalu ada yang menembus bingkai** (pita, hewan, daun) supaya bentuk luarnya tidak kaku.
6. **Gambarnya bercerita tentang tugasnya,** bukan ikon umum. Contoh: ikan koi untuk regresi Poisson (“poisson” itu ikan dalam bahasa Prancis), sarang lebah untuk Artificial Bee Colony, topeng 1 dan 0 untuk variabel dummy.

Untuk ikon sekitar 50px ada versi `img/pin/kecil/`: garisnya lebih tebal, bintik dan garis halusnya dibuang.

## Hiasan kecil

Benda kecil di latar, papan, dan bingkai jendela (awan, lentera, buku, kertas, jejak kucing, planet, bintang) satu keluarga dengan pinnya. Semuanya digambar di bagian “benda kecil gaya pin” dalam `js/deco.js`.

1. **Warna rata:** warna dasar, satu bayangan, satu bagian terang. Tidak ada gradasi atau kilap.
2. **Satu garis emas `#c9a76c`.** Tebalnya sama di semua benda, dan cuma sedikit menipis kalau bendanya dikecilkan. Awan memakai garis yang senada dengan warnanya.
3. **Yang bercahaya cuma sumber cahaya:** lentera, lampion, dan meteor.
4. **Yang digantung punya gantungan.** Lentera di bingkai Lumen, misalnya, tergantung di lengan besi.
5. **Noise tipis hanya untuk bidang besar** (papan, bukit, awan latar, daun), bukan untuk benda kecil.

## Gambar lain

- Pemandangan, karakter, dan papan digambar dengan kode SVG, ditambah daun di `img/aset/` yang dirapikan di Figma dan awan yang dibuat `tools/bikin-awan.js`. Ikon garis di tombol berasal dari `ui()` di `app.js`. Tidak memakai emoji.
- Gambar asli hanya screenshot dashboard (1200×750, WebP, di dalam jendela) dan satu grafik SOM di kartu lencana langka. Bahasanya mengikuti aplikasinya.
- **Avatar:** kepala separuh tinggi badan, lengan pendek, kaki kecil dan lurus. Rambutnya panjang berlapis dengan poni belah: lapisan atas membulat dan ujungnya masuk ke pipi serta leher, bagian panjangnya melenting keluar. Telinga kelincinya tumbuh dari bando headset, jadi terbaca sebagai satu benda. Kilau rambut berbentuk cincin, jangan diubah. Ikon Beranda dan favicon adalah kepala avatar yang sama (`img/ikon-dara.*`).
- **Hiasan menempel atau berdiri di sesuatu.** Tidak ada benda yang melayang tanpa alasan. Rasi bintang di Beranda adalah rasi sungguhan: Lepus (kelinci) dan Crux (Gubug Penceng).
- **Bintang tidak pernah di belakang tulisan.** `scene.js` membaca posisi tulisan lalu mengosongkannya, karena titik kecil gampang kebaca sebagai koma.
- **Penutup halaman:** Merapi dan Merbabu di atas lautan awan, dengan Bima Sakti di belakangnya. Hati keluar dari kawah Merapi karena bagian itu bernama “Send a Signal”.
- Gerakan hanya geser, putar, besar-kecil, dan pudar. Pengunjung yang menyalakan “kurangi animasi” melihat versi diam.
