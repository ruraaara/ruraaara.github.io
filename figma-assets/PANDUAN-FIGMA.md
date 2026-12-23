# Aset Portofolio Dara untuk Figma

Semua gambar di website ini dibuat dengan kode, lalu diekspor ke SVG di folder ini supaya bisa diedit di Figma sebagai vektor biasa.

## Isi folder

| Folder | Isi | Ukuran |
|---|---|---|
| `1-karakter` | Dara (duduk, melambai, berjalan), robot kelinci, bulan sabit | 420×564, 252×290, 500×300 |
| `2-banner` | tulisan “Hi, I’m Dara” dan 9 papan judul lengkap dengan pin dan judulnya | 514×276, 820×300 |
| `3-pin` | 31 pin enamel (lencana kuliah, papan judul, kontak, keahlian, ikon) | 480×480 |
| `4-bingkai-jendela` | 5 bingkai pratinjau proyek beserta screenshot-nya | 780×600 |
| `5-hiasan` | meteor, dan satu lembar berisi 32 hiasan lepas (awan, lentera, buku, benang wol, planet, dll.) plus dua pita; tiap benda satu grup yang namanya sesuai isinya | bebas |
| `6-latar` | latar tiap bagian di lebar 1440 px | 1440×900 (Jejak 1440×3100) |

## Cara memasukkan ke Figma

1. Ekstrak ZIP-nya.
2. Buka file desain di Figma, lalu **seret file `.svg` ke kanvas**. Bisa banyak file sekaligus.
3. Setiap file masuk sebagai grup vektor yang bisa diedit: bentuk, warna, dan garisnya.

Cara lain: buka file `.svg` di teks editor, salin semua isinya, lalu tempel (Ctrl/Cmd + V) di Figma.

## Font

- **Judul di papan dan nama Dara** sudah jadi bentuk, bukan teks. Tidak perlu font apa pun, tapi tulisannya tidak bisa diketik ulang. Cara menggantinya ada di `README.md`, bagian “Mengganti tulisan judul”.
- **Pita kecil di bawah papan** masih teks: `RocknRoll One`, dan `Potta One` untuk “2nd Place” dan “Finalist”. Keduanya font Google.

Kalau teksnya muncul dengan font lain, pilih teksnya lalu ganti fontnya.

## Membaca layer

- Nama layer menunjukkan bagiannya. Di karakter, misalnya: `telinga-kelinci`, `rambut-belakang`, `rambut-depan`, `mata`, `jaket`, `pita`, `rok`, `kaki`, `goggles`, `headset`, `lengan`. Di papan judul: `aliran-belakang`, `papan`, nama pinnya, `aliran-depan`, `judul`, `subjudul`. Di latar: `pemandangan`, `sambungan`, `hiasan-bergerak` (buku, kertas, lampion, dan lain-lain yang di website bergerak).
- Hampir setiap bagian punya dua lapis:
  - **`garis`**: bentuk yang sama tapi lebih tebal, warnanya warna garis tepi. Letaknya di bawah.
  - **`isi`**: bentuk berwarnanya, di atas.

  Gabungan keduanya membuat garis tepi yang menyatu, persis teknik susun bentuk di video referensi. Kalau mengubah bentuk, ubah kedua lapisnya.
- Cara cepat di Figma: hapus lapis `garis`, pilih semua bentuk di `isi`, satukan dengan **Union** (Ctrl/Cmd + Alt + U), lalu beri **Stroke** dengan posisi **Outside**.
- **Pin dan hiasan kecil beda sendiri:** tiap bidangnya memakai garis emas biasa (`#c9a76c`), jadi cukup ubah satu bentuk.
- `bingkai-stiker` adalah pinggiran putih-biru di sekeliling karakter.
- Noise di papan, bukit, dan daun tidak ikut, karena Figma tidak membacanya dari SVG. Tambahkan lagi lewat **Effects** kalau perlu, tipis saja.

## Catatan latar

Di website, latar digambar ulang otomatis menyesuaikan lebar layar. File di `6-latar` adalah versi lebar 1440 px. Hasil editnya paling cocok dipakai sebagai acuan untuk perubahan, atau sebagai gambar tetap.

## Mengirim hasil edit balik

1. Di Figma, pilih grup atau frame yang sudah kamu edit.
2. Pilih **Export → SVG**, lalu centang **Include "id" attribute** supaya nama layer ikut.
3. Pin: ekspor ukuran 240×240 dan simpan di `img/pin/` dengan nama yang sama. Selain pin, kirim file SVG-nya di chat; nanti dipasang ke website memakai file buatanmu.

## Membuat ulang folder ini

Kalau kode gambarnya berubah, jalankan perintah ini dari folder `portfolio` (butuh Node.js). Isi keenam folder di atas akan ditimpa, jadi simpan hasil editmu di tempat lain.

```bash
node tools/ekspor-figma.js
```
