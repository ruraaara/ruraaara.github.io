# Dara’s Portfolio

A portfolio you scroll through like a game event. Each project is an event screen, each tool is a planet, and 2026 is a winding road that chibi Dara walks along. It is plain HTML, CSS, and JavaScript, and the scenery, characters, and icons are drawn in SVG code.

The rest of this file is an editing guide in Indonesian.

---

Website portofolio bergaya layar event game. Tulisan di situsnya berbahasa Inggris. Dibuka dengan animasi tanpa teks, lalu pengunjung menggulir:

1. **Beranda**: chibi Dara duduk di bulan sabit, ditemani robot bertelinga kelinci
2. **5 layar proyek** (FUWA, Lumen, AgriAlert, MaLaS ngoding, Placement Monitoring). Tiap proyek punya papan judul dengan pin khas, jendela lengkung berisi dashboard asli, kartu misi, dan pemandangan sendiri
3. **Badge Collection**: tugas kuliah sebagai pin enamel, tiap gambarnya nyambung dengan isi tugasnya
4. **Tool Galaxy**: grafik gelembung berbentuk planet (besar planet = jumlah repo)
5. **2026 Trail**: jalan berliku yang diikuti chibi dan robot saat digulir
6. **Send a Signal**: kontak, dengan Merapi dan Merbabu di atas lautan awan

Menu pin di bawah layar baru **terbuka setelah eksplorasi 100%**, yaitu setelah pengunjung menggulir sampai akhir. Status "sudah terbuka" disimpan di browser pengunjung.

## Cara gambarnya dibuat

Hampir semua gambar digambar dengan kode SVG. Yang disimpan sebagai berkas: screenshot dashboard, daun di `img/aset/` yang dirapikan di Figma, lalu awan (juga di `img/aset/`), pin di `img/pin/`, dan judul di `img/judul/` yang dibuat oleh program di `tools/`. Tekniknya "susun bentuk": bentuk rumit dipecah jadi bentuk dasar (lingkaran, elips, bilah runcing), ditumpuk, lalu disatukan dengan satu garis tepi. Bentuk warna latar dipakai untuk memahat (ruang negatif).

- **Rambut** punya dua lapisan. Lapisan atas membulat di samping headset dan ujungnya masuk ke pipi, leher, dan bahu (tiga undakan). Bagian panjangnya menyempit di leher lalu melenting keluar, dan ujung terbawahnya melengkung ke dalam. **Poni** dibelah: helai-helai runcing menyapu ke kedua sisi, dan helai panjang di samping pipi membingkai wajah. **Kilau rambut** berupa "cincin cahaya": deretan lensa runcing yang mengikuti lengkung kepala.
- **Telinga kelinci** tumbuh dari bando headset, jadi terbaca sebagai satu benda: pangkalnya sempit, badannya melebar, ujungnya bulat. **Kaki** lurus di bawah pinggul, dan telapaknya menghadap ke depan.
- **Lengan** menyatu dengan jaket: isi jaket ditimpakan di pangkal lengan sehingga garis ketiak hilang.
- **Mata** = kelopak atas dulu, iris diletakkan di belakangnya, lalu kilau.
- **Awan kecil** = satu bentuk awan tertiup angin dalam empat warna, dibuat oleh `node tools/bikin-awan.js`. **Awan besar dan semak** di latar = lingkaran-lingkaran yang disatukan.
- **Papan judul** tingginya setengah pin, dan judulnya duduk di dalamnya. Hiasannya beda tiap tema: ombak air dan awan (FUWA), awan emas, lampion, dan kota (Lumen), sulur dan bunga lonceng emas (AgriAlert), pita sutra dan bola benang (MaLaS), pinus payung merah (Placement Monitoring), kristal dan piksel (Badge Collection), planet dan rasi bintang (Tool Galaxy), jalan dan awan (2026 Trail), hortensia dan pinggiran surat udara (Send a Signal). Semua ada di `FLOWS` (`js/deco.js`), dan aturan supaya tidak keramean ada di `DESIGN.md`.
- **Hiasan kecil** (`js/deco.js`, bagian "benda kecil gaya pin") digambar seperti pinnya: warna rata, satu bayangan, satu bagian terang, dan garis emas yang tebalnya tetap. Aturannya ada di `DESIGN.md`. Aliran besar di papan memakai "sapuan berbulu": helai-helai runcing sejajar yang ujungnya pecah seperti bulu.
- **Pita** = dua tepi yang bersilang di tiap pelintiran, jadi sisi depan dan sisi belakangnya bertemu di satu titik tajam. **Meteor** = kepala bintang segi empat, ekor yang memudar, dan dua helai tipis di sampingnya.

Latar juga punya **hiasan bergerak**, yaitu elemen kecil terpisah yang dianimasikan dengan CSS: buku melayang, buku terbuka yang mengepak, kertas berterbangan, lampion naik, daun gugur, tetes hujan, gelembung, pesawat kertas, dan amplop. Daftarnya ada di `FLOAT` (`scene.js`).

Antarbagian disambung dengan lapisan awan/semak yang warnanya meleleh dari bagian atas ke bagian bawah, jadi tidak ada potongan lurus.

## Warna, huruf, dan ukuran

Semua keputusan desain (warna dan perannya, font, ukuran huruf, jarak, sudut, bayangan, gaya pin) ada di **`DESIGN.md`**, dan nilainya sama dengan `:root` di `css/style.css`.

Hiasan kecil (awan, daun, pita, benang) otomatis digeser ke keluarga warna bagiannya lewat `SHP.tone()` di `shape.js`, jadi tidak ada warna "nyasar".

Aturan penulisan warna di kode: warna **huruf kecil** (`#ffd98a`) adalah warna rancangan yang tidak diubah, warna **HURUF BESAR** (`#FF8FC7`) boleh diselaraskan otomatis. Palet dasar tiap bagian ada di `COL` (`scene.js`), warna proyek di `warna` (`data.js`), dan warna antarmuka di `:root` (`css/style.css`). Karakter (Dara dan robot) sengaja tidak diselaraskan supaya tetap cerah.

## Struktur

```
portfolio/
├── DESIGN.md                # panduan tampilan: warna, huruf, jarak, komponen
├── index.html
├── css/style.css            # tata letak dan gaya kartu, tombol, dock
├── js/data.js               # SEMUA ISI: teks, angka, warna, link  ← edit di sini
├── js/shape.js              # alat "susun bentuk": bilah runcing, awan, daun, bunga, pita, meteor
├── js/judul.js              # daftar judul bergaya logo (dibuat otomatis, jangan diedit)
├── js/deco.js               # hiasan bergaya game + aliran banner tiap tema
├── js/chara.js              # chibi Dara, robot, bulan sabit
├── js/banner.js             # papan judul: bentuk papan dan hiasan yang membungkusnya
├── js/scene.js              # pemandangan tiap bagian + sambungan antarbagian
├── js/art.js                # bingkai jendela dan planet
├── js/meteor.js             # meteor di bagian bertema malam
├── js/fx.js                 # transisi pita sutra saat pindah lewat menu
├── js/app.js                # merakit halaman, animasi masuk, menu, galaksi, jalan berliku
├── js/intro.js              # animasi pembuka
├── js/vendor/               # GSAP + ScrollTrigger
├── fonts/                   # Potta One, Mochiy Pop One (angka), RocknRoll One + lisensi OFL
├── cv/                      # CV untuk diunduh pengunjung (tanpa nomor HP)
├── img/                     # screenshot dashboard (WebP), kepala avatar untuk ikon, gambar pratinjau link
│   ├── pin/                 # 31 pin enamel; kecil/ = versi ikon
│   ├── judul/               # judul bergaya logo
│   └── aset/                # daun dari Figma dan awan
├── figma-assets/            # gambar dalam bentuk SVG untuk diedit di Figma
└── tools/                   # program pembuat gambar: pin, judul, awan, ikon, aset Figma (tidak dipakai pengunjung)
```

## Mengedit gambar di Figma

Semua gambar juga tersedia sebagai SVG di folder `figma-assets/` (karakter, banner, pin, bingkai, hiasan, dan latar), lengkap dengan nama layer. Seret file-filenya ke Figma untuk diedit. Panduannya ada di `figma-assets/PANDUAN-FIGMA.md`. Untuk membuat ulang isinya setelah kode gambar berubah, jalankan `node tools/ekspor-figma.js`.

## Mengubah isi (`js/data.js`)

| Mau ubah | Bagian |
|---|---|
| Nama, sapaan, bio | `nama`, `sapaan`, `peran`, `bio` |
| Angka di Beranda | `koin` |
| Email, LinkedIn, CV | `email`, `linkedin`, `cv` (kosong = kanalnya tidak ditampilkan). File CV publik ada di `cv/`, tanpa nomor HP |
| Proyek | objek di `proyek`: judul, misi (`tanya`), `langkah`, `temuan`, `alat`, `gambar`, `demo`, `repo` |
| Warna tiap proyek | `warna: { a: terang, b: aksen, c: gelap, d: tengah, e: tombol & label }` (dipakai papan, kartu, tombol, transisi) |
| Hiasan bingkai jendela dan gambar di puncaknya | `motif`: `cloud`, `lantern`, `rice`, `paw`, atau `plane` |
| Warna kotak temuan | elemen ketiga `temuan`: `gold`, `purple`, atau `blue` |
| Lencana kuliah | `arsip.item` (`pin` = nama gambar di `img/pin/`). Kartu terakhir, tautan ke semua repo, ada di `arsip.semua` |
| Pin di sebelah angka Beranda dan daftar keahlian | elemen terakhir tiap baris di `koin` dan `inventaris.keahlian` |
| Planet alat | `inventaris.alat` (`di` = daftar repo yang memakainya) |
| Titik di jalan berliku | `jejak.item` (`ke` = id proyek yang dibuka dari situ) |

**Menambah proyek:** salin satu objek di `proyek`, ganti `id` (huruf kecil tanpa spasi), lalu taruh screenshot 1200×750 di `img/`. Buat juga pinnya dengan nama yang sama dengan `id` (lihat bagian di bawah). Layar, menu, dan transisinya ikut bertambah otomatis. Untuk papan dan pemandangan khusus, tambahkan `id` baru di `PRESET` (`banner.js`) serta `COL`, `SEAM`, `SEAMCOL`, `BUILD` (`scene.js`); tanpa itu proyek baru memakai gaya FUWA.

## Mengganti tulisan judul

Judul seperti “FUWA” dengan tulisan “cloud seeding” di bawahnya adalah gambar. Kalau tulisan `judul` di `js/data.js` kamu ganti, situsnya tetap aman: judul itu otomatis tampil pakai font biasa. Kalau mau logonya ikut baru:

1. Ubah kata, font, atau warnanya di `tools/judul-resep.py` (satu fungsi = satu judul). Tulisan di `Papan('id', 'Tulisan', …)` harus sama persis dengan `judul` di `data.js`. Ruang tulisannya kira-kira x 226–640 dan y 60–160; ukuran papannya ada di `PAPAN` (`js/deco.js`).
2. Jalankan:

```bash
pip install fonttools shapely skia-pathops uharfbuzz
```

```bash
python3 tools/bikin-judul.py
```

Fontnya diunduh sendiri dari Google Fonts ke `tools/.font/` (semuanya berlisensi OFL, tidak ikut dikirim ke pengunjung). Pasangan yang dipakai sekarang: Cherry Bomb One, Leckerli One, Shrikhand, Yellowtail, Titan One, Pixelify Sans, Bowlby One, Bagel Fat One, Oleo Script Swash Caps, Bungee, Chango, dan Rammetto One.

## Mengubah atau menambah pin

Gambar pin ada di `tools/pin-koleksi.js` (tugas kuliah), `tools/pin-kontak.js` (kontak, keahlian, angka Beranda), dan `tools/pin-banner.js` (papan judul). Satu fungsi = satu pin, dan alat gambarnya ada di `tools/pin-dasar.js`. Aturan gayanya ada di `DESIGN.md`.

```bash
node tools/bikin-pin.js
```

Perintah itu menulis ulang semua pin ke `img/pin/` dan versi ikonnya ke `img/pin/kecil/`. Untuk beberapa pin saja, sebut namanya: `node tools/bikin-pin.js xo jeruk`. Pin baru yang juga mau dipakai sebagai ikon kecil perlu ditambahkan ke daftar `DIPAKAI_KECIL` di `tools/bikin-pin.js`.

Pin juga boleh digambar di Figma: simpan sebagai SVG 240×240 di `img/pin/` dengan nama yang sama. Jangan jalankan `bikin-pin.js` untuk pin itu lagi, karena hasil Figma-nya akan tertimpa.

## Mengubah chibi

Bentuk badan tiap pose (duduk, melambai, berjalan) ada di `POSE` dalam `js/chara.js`: letak lengan, tangan, dan kaki. Setelah avatarnya berubah, buat ulang ikon kepalanya dengan `node tools/bikin-ikon.js` (butuh Playwright).

Warna chibi ada di objek `C` paling atas `js/chara.js`:

- rambut: `hair` (badan), `hairD` (gelap), `hairM` dan `hairT` (helai terang), `hairL` (garis)
- mata: `iris`, `irisM`, `irisL`
- telinga kelinci: `ear`, `earP`
- jaket: `jac`, `trim`

## Menjalankan di komputer

Jalankan lewat server lokal (font tidak termuat kalau `index.html` dibuka langsung):

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`, atau pakai ekstensi **Live Server** di VS Code.

## Online gratis

- **Netlify**: buka app.netlify.com/drop, lalu seret folder `portfolio` ke sana.
- **Vercel**: upload folder ini ke repo GitHub, lalu *Import Project* di vercel.com.
- **GitHub Pages**: buat repo, push isi folder ini (`index.html` harus langsung di repo, bukan di dalam folder lagi), lalu *Settings → Pages → Deploy from a branch → main / root*. Kalau nama repo-nya `ruraaara.github.io`, alamat situsnya jadi pendek: `https://ruraaara.github.io/`.

Gambar yang muncul saat link dibagikan di LinkedIn atau WhatsApp ada di `img/pratinjau-link.jpg`. Kalau alamat situsnya bukan `https://ruraaara.github.io/`, ganti alamat di baris `og:image` pada `index.html`.

## Catatan

- Tombol **Open dashboard** (FUWA) dan **Open map** (Lumen) mengarah ke `ruraaara.github.io/Fuwa` dan `ruraaara.github.io/Lumen`. Aktifkan GitHub Pages di kedua repo itu supaya link-nya hidup.
- Intro diputar sekali per sesi browser. Tombol ⟲ di kanan atas memutarnya lagi; tombol »» atau Esc melewatinya.
- Untuk menguji ulang "menu terkunci", hapus data situs di browser (atau buka jendela penyamaran).
- Pengunjung yang menyalakan "kurangi animasi" langsung masuk tanpa intro, transisi, meteor, dan kerlip.
- Supaya scroll ringan: tidak ada scroll-snap, tidak ada kanvas yang menggambar terus-menerus, dan animasi yang berjalan hanya transform/opacity (dikerjakan GPU) di bagian yang sedang dilihat. Papan judul dipecah jadi tiga lapis (latar dan papan, pin, hiasan depan), dan bagian chibi yang bergerak punya lembar SVG sendiri, supaya animasinya tidak menggambar ulang seluruh gambar.
