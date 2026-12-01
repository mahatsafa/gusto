# HANDOFF — gusto (mahatsafa.vercel.app)

Dibuat 2026-12-01. Status: **belum ada kode**. Baru konsep; rancang dan setujui dulu sebelum menulis kode.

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

## Tantangan cara kerja

Permintaan pemilik (kutipan): "tantangannya suruh claude menggunakan opencode hingga tokennya limit
dan nunggu restart".

Pemahaman sementara (konfirmasi di awal sesi): Claude mengarahkan opencode mengerjakan proyek, memeriksa
hasilnya, terus sampai kuota token habis, lalu menunggu kuota pulih dan melanjutkan. Karena itu setiap
langkah harus kecil, di-commit setelah lulus uji, dan dicatat di berkas ini supaya bisa disambung.

Belum jelas: kuota siapa yang dimaksud (opencode, Claude, atau keduanya).

## Usulan awal (belum disetujui)

- Halaman darurat `/sos` tetap di portfolio: sudah live, dan QR yang dibuat mengarah ke sana.
- Wallpaper diproses di browser (canvas); foto tidak diunggah ke server.
- ISO ditaruh di GitHub Releases, web hanya menautkan. Tulis status apa adanya: teruji di VM.
- QR dibuat dari berkas SVG `/sos/...` yang sudah ada, atau dibuat di browser (dependensi baru: tanya dulu).

## Pertanyaan terbuka

1. "Murni untuk sendiri": perlu login, atau cukup tidak dipromosikan/diindeks?
2. "Sinkron" dengan portfolio: data apa saja, dan ke arah mana?
3. Peran bot di web ini: notifikasi apa, kapan?
4. Alamat `mahatsafa.vercel.app` belum diklaim (2026-12-01 menjawab DEPLOYMENT_NOT_FOUND).

## Langkah berikutnya

Jawab pertanyaan terbuka → tulis rancangan → setujui → buat kerangka proyek → klaim domain di Vercel.
