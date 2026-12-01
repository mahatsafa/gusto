# HANDOFF — gusto (mahatsafa.vercel.app)

Dibuat 2026-12-01. Status: rancangan disetujui; pengerjaan per irisan (lihat bawah).

## Konsep

Satu web milik pribadi yang menampung banyak proyek web, supaya proyek baru tidak perlu web/deploy baru.
Tiap proyek menjadi bagian (rute) di web ini. Terpisah dari portfolio https://gustomahatsafa.vercel.app,
tetapi keduanya sinkron dan saling terhubung. Dipakai murni untuk keperluan pemilik.

Bukan sekadar kumpulan tautan (bukan hanya mirip s.id), walau juga menghubungkan ke proyek lain.

## Isi awal yang diinginkan

1. Unduh ISO bmahOS.
2. Pembuat dan unduhan wallpaper laptop / HP ber-QR:
   - foto dimasukkan sendiri;
   - posisi QR bisa digeser;
   - ukuran QR dan ukuran wallpaper bisa diatur;
   - posisi bawaan jangan di tengah, supaya tidak merusak estetika.
3. Tautan ke proyek lain.

## Ketentuan

- UI/UX mengikuti gustomahatsafa.vercel.app (repo portfolio: token warna di `src/app/globals.css`,
  font di `src/app/fonts.ts`, komponen di `src/components/`).
- Notifikasi memakai bot Discord dan Telegram yang sudah tersedia.
- Repo ini publik: tidak ada nomor telepon, token, ID chat, atau detail server di dalamnya.
- Tiap input/upload dibatasi ukurannya; endpoint login/admin diberi rate limit; gagal tertutup.
- Commit atas nama pemilik, tanpa atribusi AI.

## Keputusan (disetujui 2026-12-01)

- Akses: publik dan diindeks mesin pencari; identitas "Bima Gusto Mahatsafa" dan SEO setara portfolio. Tanpa login.
- Daftar proyek: portfolio sumbernya. Portfolio membuka `GET /api/proyek` (baca-saja, daftar putih bidang,
  hanya proyek ber-`gusto`); gusto membacanya ulang tiap jam.
- Bidang `gusto`: `{"jenis": "tautan"|"unduhan"|"alat", "url": "https://...", "catatan": {"id", "en"}}`.
  `tautan`/`unduhan` cukup data (bisa ditambah bot); `alat` butuh rute buatan kode.
- Bot: dipakai untuk menambah proyek (bot Discord/Telegram di pc-a), bukan notifikasi.
- Tampilan: salin token dan font portfolio; `scripts/cek-tema.mjs` memeriksa penyimpangan (jalan lokal).
- Stack: Next.js 16 + Tailwind 4, Vercel project `mahatsafa`. Tanpa dependensi baru.
- Gagal tertutup: JSON tidak sah atau terlalu besar = daftar kosong dengan pesan.

## Isi awal

1. Beranda: identitas + daftar proyek, tautan dua arah ke portfolio.
2. `/bmahos`: tautan ISO di GitHub Releases + sha256; status "teruji di VM". Keberadaan release belum dicek.
3. `/wallpaper`: canvas di browser, foto tidak diunggah; foto maks 15 MB dan sisi 8000 px; QR bisa digeser dan
   diubah ukuran, bawaan pojok kanan bawah; sumber QR = SVG `/sos/...` portfolio; hasil PNG.

## Cara kerja

Claude memberi langkah kecil ke opencode (agent `tukang`, model lewat pc-a), memeriksa diff, menjalankan
build/uji, lalu commit. Kalau kuota opencode habis: catat posisi di sini, tunggu pulih, lanjut.
pc-a mati: `9router-laptop/medium`.

## Urutan irisan

- [x] 1. Rancangan
- [x] 2. Kerangka Next.js + tema + SEO + `test:seo` (lulus lokal; belum deploy, belum diuji di browser)
- [x] 3. Portfolio: `/api/proyek` + bidang `gusto` + `test:proyek-api` (live 880a03f; belum di CI)
- [x] 4. Beranda membaca API + halaman `/p/<slug>` (lulus lokal; belum deploy)
- [x] 5. `/bmahos` (lulus lokal; belum deploy, belum diuji dengan release nyata)
- [ ] 6. `/wallpaper`
- [ ] 7. portobot v0.7.0 (pasang di pc-a butuh sudo pemilik)
- [ ] 8. Deploy + klaim domain; pemilik daftar Search Console

- 2026-12-01: push dan deploy dikerjakan opencode (agent `rilis`); urutan irisan tetap, deploy di irisan 8.

## Catatan jalannya pengerjaan

- 2026-12-01 18:42 kuota model gratis habis; pulih tidak stabil. Irisan 5 diselesaikan 20:16 memakai
  `9router-laptop/medium` atas persetujuan pemilik. Tugas kecil satu berkas paling andal.
- Repo bmahOS belum punya release ISO; halaman menampilkan "Berkas ISO belum tersedia" sampai pemilik mengunggah.
- Usul pemilik: jalankan pengerjaan di pc-a agar laptop bisa dimatikan (belum dirancang).

## Tambahan diminta pemilik (belum dikerjakan)

Semua proyek pemilik ditampilkan di web; yang belum ada di GitHub disalin ke `proyek/<nama>/`. Diusulkan sebagai irisan
baru sebelum deploy; pembagian proyek masih menunggu persetujuan. Kandidat salin: cat-feeder, fotogram, topgm
(hanya berkas topgm; sebelum disalin ganti alamat contoh di uji dan path disk bawaan). Jangan menyalin data pribadi,
konfigurasi server, atau proyek orang lain.

## Mode antrean (pengerjaan tanpa laptop)

Opencode di server pribadi pemilik mengerjakan tugas kecil berurutan, lalu push ke branch `antrean/kerja` (bukan `main`).
Uji dijalankan GitHub Actions. Hasil antrean belum ditinjau: periksa diff dan CI sebelum digabung ke `main`.

## Tutup sesi 2026-12-01 malam

Terbukti (lokal, sidik jari commit):
- Irisan 2, 4, 5: `1dda301` lulus typecheck, test:proyek, test:rilis, test:tema, build, test:seo 16/16.
- Irisan 3: portfolio `880a03f` live, `/api/proyek` produksi menjawab 200 dengan daftar kosong.
- Pelari antrean: 10 uji lulus; agent penulis di server tidak bisa membaca di luar folder proyek (diuji berkas umpan).

Belum:
- Deploy (irisan 8): mahatsafa.vercel.app belum ada. Belum ada uji browser.
- Antrean BELUM pernah menulis kode: menunggu kunci deploy ditambahkan pemilik.
- CI belum ditambahkan (token laptop tanpa izin Workflows; pemilik menambah lewat web).
- Irisan 6 (wallpaper) ada di antrean, 4 tugas. Perubahan rancangan: gambar QR dipilih dari perangkat,
  karena berkas QR tidak tersedia lewat web.
- Irisan 7, tambahan "semua proyek" (pembagian belum disetujui), dan dasbor versi publik (usul: baca-saja).
- test:proyek-api belum masuk CI portfolio.

Aturan baru dari pemilik: opencode yang menulis kode, push, dan deploy; Claude memberi tugas dan memeriksa.

Langkah sesi berikut:
1. `git fetch` lalu periksa branch `antrean/kerja` dan hasil CI-nya (buka pull request bila CI tidak jalan).
2. Tinjau diff, jalankan uji, perbaiki lewat opencode, gabungkan ke `main` yang lulus.
3. Lanjut irisan 7 dan 8.

