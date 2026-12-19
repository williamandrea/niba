# Tinjauan terjemahan Bahasa Indonesia Nā Uyana

**Status per 18 Desember 2026.** Perubahan konten tersimpan di 58 draf Sanity, termasuk satu draf beranda yang sudah ada. Perubahan teks antarmuka ada di [messages.ts](web/src/lib/messages.ts). Penerbitan dan deploy menunggu persetujuan.

## Cara meninjau

1. Masuk ke Sanity Studio melalui alamat yang biasa digunakan tim. Buka dokumen melalui **Homepage sections**, **Pages**, **Articles**, **Programs**, **Events**, **Videos**, atau **Settings**. Gunakan judul atau ID dokumen dari daftar di bawah.
2. Di dokumen yang berstatus **Draft**, bandingkan kolom **English** dengan **Bahasa Indonesia**. Periksa apakah subjek, urutan, syarat, dan tingkat kepastian tetap sama. Untuk kutipan dan syair, cocokkan juga teks Pāli, rujukan, dan pemisahan antara kutipan dan ulasan.
3. Untuk membandingkan dengan versi Indonesia yang sebelumnya tampil, pilih **Preview on site (Indonesian)** sebagai pembanding. Tombol itu membuka versi terbit. Baca usulan draf langsung di Studio dan gunakan tangkapan layar lokal untuk melihat contoh tampilannya.
4. Catat keputusan pada tabel di bawah atau sebagai komentar di dokumen Sanity. Cantumkan ID dokumen, bagian atau kalimat yang dimaksud, dan usulan akhir. Simpan revisi pada draf selama proses tinjauan.
5. Untuk teks antarmuka, jalankan `git diff -- web/src/lib/messages.ts`. Bandingkan bagian `const id` dengan `const en`, termasuk label navigasi, tombol, pesan kesalahan, dan metadata.

## Keputusan yang masih diperlukan

| Lokasi                                                                         | Yang perlu diputuskan                                                                                                                                                                                                            | Keputusan reviewer |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| **Pages → About NIBA**, **Homepage sections → Introduction**, dan program NIBA | Sumber Inggris halaman NIBA menyebut SD hingga perguruan tinggi. Sumber Inggris beranda dan program menyebut kelompok bermain hingga SMA. Masing-masing draf mengikuti sumbernya. Konfirmasikan cakupan peserta yang benar.      | ☐                  |
| **Pages → Chanting**, bagian pembuka                                           | Sumber Inggris menyebut makna dalam bahasa Inggris. Lembar paritta HTML berbahasa Indonesia menampilkan makna dalam bahasa Indonesia. Konfirmasikan apakah kalimat pembuka merujuk pada PDF, lembar HTML, atau keduanya.         | ☐                  |
| **Dhammapada 26–27**, syair 27                                                 | Sumber Inggris memakai _sexual joys_ pada syair dan _sensual pleasure_ pada ulasan. Draf memakai _kenikmatan seksual_ dan _kenikmatan indriawi_. Cocokkan dengan edisi rujukan sebelum menyeragamkan pilihan istilah.            | ☐                  |
| **Dhammapada 26–27**, ulasan tentang _taṇhā_                                   | Ulasan Inggris memakai _attachment_ dan _grasping_ dengan makna yang beririsan. Draf mempertahankan _nafsu keinginan_ dan _pencengkeraman_ pada penjelasan sebab-akibat. Konfirmasikan padanan teknis berdasarkan edisi rujukan. | ☐                  |
| **Dhammapada 31**, ulasan sepuluh belenggu                                     | Belenggu kedelapan disebut _judgement_ dalam bahasa Inggris dan _kesombongan_ dalam terjemahan lama. Draf mempertahankan _kesombongan_. Konfirmasikan istilah yang dimaksud dalam edisi rujukan.                                 | ☐                  |
| **Dhammapada 32**, kutipan tentang _nibbāna_                                   | Kutipan Inggris berbentuk ringkasan tanpa rujukan edisi. Draf mempertahankan terjemahan sebelumnya. Cocokkan kutipan dengan edisi yang digunakan sebelum menyetujui redaksinya.                                                  | ☐                  |

Dua hal teknis tercatat untuk tindak lanjut. Artikel Bhikkhu Tissa (`post-wp-241`) sudah memiliki dua blok dengan kunci `wp241k001` pada kedua bahasa. Ada juga 78 deskripsi gambar yang disimpan sebagai kolom bersama di Sanity, sebagian masih berbahasa Inggris. Sembilan deskripsi gambar yang berada di dalam badan artikel Indonesia sudah diterjemahkan.

## Contoh yang dapat langsung diperiksa

| Dokumen                                                         | Yang perlu dicocokkan                                                                                                                                                              |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Meditation**, bagian _Samatha_ dan _Vipassanā_                | Periksa _welas asih (karuṇā)_, _empat landasan perhatian penuh_, dan _batin (cittānupassanā)_. Dalam daftar keadaan tanpa materi, _nothingness_ diterjemahkan sebagai _ketiadaan_. |
| **Mettā untuk Guru, Orang Tua, dan Lainnya**                    | Cocokkan dua paragraf yang diawali _Singkatnya_ dengan ringkasan Inggris. Yang pertama menyangkut diri sendiri dan yang kedua menyangkut kelompok yang disebutkan.                 |
| **Dhammapada 19–20**                                            | Periksa _delusi_ untuk _moha_ dan kelancaran syair Indonesia sambil mempertahankan kutipan Pāli.                                                                                   |
| **Homepage sections**, bagian bhikkhu yang tinggal bersama kami | Periksa istilah _bhikkhu_, _berdana_, dan _piṇḍapāta_ dalam konteks persembahan makanan.                                                                                           |
| **Settings → Search & sharing**                                 | Cocokkan judul dan deskripsi Indonesia dengan kolom Inggris. Periksa ejaan _Nā Uyana Aranya Indonesia_ dan _Theravāda_.                                                            |

## Ringkasan dan verifikasi

| Sumber             | Ditinjau | Diperbaiki | Dipertahankan |
| ------------------ | -------: | ---------: | ------------: |
| Teks antarmuka     |      198 |         38 |           160 |
| Kolom lokal Sanity |      245 |        139 |           106 |
| **Total**          |  **443** |    **177** |       **266** |

Satu kolom teks kaya dihitung sebagai satu entri. Beranda dihitung sekali menggunakan draf yang sudah ada. Kolom contoh untuk kutipan guru dikecualikan karena sumber Inggris masih berupa catatan `TODO`.

- Hasil baca ulang Sanity cocok dengan perubahan yang direncanakan. Semua 88 dokumen versi terbit dan seluruh teks Inggris cocok dengan cadangan. Transaksi draf `pgFDh8haMDLv7eBzHDmmbe`.
- Build, lint, pemeriksaan tipe, dan format berkas yang dilacak Git lulus. Pemeriksaan format seluruh workspace masih melaporkan enam berkas lama di luar pelacakan Git.
- Chrome memeriksa 56 rute Indonesia pada lebar 320, 390, dan 1440 piksel. Tidak ditemukan halaman yang melebar atau judul dan kontrol yang terpotong. Menu, pengalih bahasa, FAQ, tautan pendaftaran, pencarian kosong, serta pesan 404 dan 500 diperiksa.
- Pemeriksaan kedua mencakup tinjauan redaksional ulang dan audit otomatis. Kolom keputusan di atas disediakan untuk tinjauan manusia.

[Tangkapan layar beranda di ponsel](/tmp/nauyana-localization.imiGvu/homepage-mobile.png) · [Lembar mettā di ponsel](/tmp/nauyana-localization.imiGvu/metta-mobile.png) · [Halaman Buku di desktop](/tmp/nauyana-localization.imiGvu/books-desktop.png) · [Cadangan Sanity](/tmp/nauyana-localization.imiGvu/sanity-before.json) · [Cadangan kode](/tmp/nauyana-localization.imiGvu/localization-source-before.tar.gz)

## Daftar draf Sanity

Gunakan jumlah kolom sebagai panduan lingkup tinjauan. Pilihan istilah dan teks di dalam satu kolom teks kaya dapat berubah di beberapa bagian.

### Settings (1 draf)

| ID dokumen     | Kolom diubah |
| -------------- | -----------: |
| `siteSettings` |            5 |

### Homepage sections (1 draf)

| ID dokumen | Kolom diubah |
| ---------- | -----------: |
| `homepage` |            5 |

### Pages (20 draf)

| ID dokumen                                | Kolom diubah |
| ----------------------------------------- | -----------: |
| `page-about`                              |            7 |
| `page-books`                              |            2 |
| `page-chanting`                           |            6 |
| `page-contact`                            |            2 |
| `page-meditation`                         |            6 |
| `page-niba`                               |            9 |
| `page-paritta-anodhiso-disapharana-metta` |            2 |
| `page-paritta-anodhiso-metta`             |            2 |
| `page-paritta-bhumivasena-anodhiso-metta` |            2 |
| `page-paritta-bhumivasena-odhiso-metta`   |            2 |
| `page-paritta-buddhanussati-metta`        |            2 |
| `page-paritta-caturdhatu-vavatthana`      |            2 |
| `page-paritta-maranassati`                |            3 |
| `page-paritta-maranassati-2`              |            3 |
| `page-paritta-maranassati-3`              |            3 |
| `page-paritta-maranassati-4`              |            3 |
| `page-paritta-metta-by-location`          |            2 |
| `page-paritta-metta-teachers-parents`     |            2 |
| `page-paritta-odhiso-disapharana-metta`   |            2 |
| `page-paritta-odhiso-metta`               |            2 |

### Articles (23 draf)

| ID dokumen                       | Kolom diubah |
| -------------------------------- | -----------: |
| `post-dhammapada-verse-11-12`    |            3 |
| `post-dhammapada-verse-13-14`    |            3 |
| `post-dhammapada-verse-15`       |            2 |
| `post-dhammapada-verse-16`       |            2 |
| `post-dhammapada-verse-17`       |            2 |
| `post-dhammapada-verse-18`       |            2 |
| `post-dhammapada-verse-19-20`    |            3 |
| `post-dhammapada-verse-21-22-23` |            3 |
| `post-dhammapada-verse-24`       |            2 |
| `post-dhammapada-verse-25`       |            2 |
| `post-dhammapada-verse-26-27`    |            3 |
| `post-dhammapada-verse-28`       |            2 |
| `post-dhammapada-verse-29`       |            1 |
| `post-dhammapada-verse-30`       |            2 |
| `post-dhammapada-verse-31`       |            2 |
| `post-dhammapada-verse-32`       |            2 |
| `post-dhammapada-verse-4`        |            1 |
| `post-dhammapada-verse-6`        |            2 |
| `post-dhammapada-verse-7-8`      |            3 |
| `post-dhammapada-verse-9-10`     |            3 |
| `post-wp-143`                    |            1 |
| `post-wp-241`                    |            3 |
| `post-wp-85`                     |            1 |

### Programs (6 draf)

| ID dokumen                | Kolom diubah |
| ------------------------- | -----------: |
| `program-abhidhamma`      |            1 |
| `program-meditation`      |            2 |
| `program-niba`            |            2 |
| `program-paritta`         |            1 |
| `program-pindapata`       |            1 |
| `program-rupakammatthana` |            1 |

### Events (2 draf)

| ID dokumen                      | Kolom diubah |
| ------------------------------- | -----------: |
| `event-meditation-retreat-2026` |            1 |
| `event-pabbajja-2026`           |            1 |

### Videos (5 draf)

| ID dokumen                  | Kolom diubah |
| --------------------------- | -----------: |
| `video-dhammapada-verse-11` |            1 |
| `video-dhammapada-verse-13` |            1 |
| `video-dhammapada-verse-3`  |            1 |
| `video-dhammapada-verse-7`  |            1 |
| `video-dhammapada-verse-9`  |            1 |
