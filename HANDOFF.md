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
- [x] 6. `/wallpaper` (main 4136471; uji lokal + uji browser produksi lulus 2026-12-04)
- [~] 7. portobot v0.7.0: KODE selesai + teruji lokal (ai-ecosystem 8884051); sisa: Bima menjalankan pasang-v070.sh (sudo) lalu uji ujung ke ujung
- [~] 8. Deploy: LIVE (deploy 2026-12-03 06:49 WIB, cocok dengan merge 4136471); sisa: Search Console oleh pemilik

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

## Tutup sesi 2026-12-02 (dini hari)

Terbukti (sidik jari = hash commit di branch `antrean/kerja`; `main` tetap `d425298`, CI hijau):
- Kunci deploy pc-a terdaftar dan `ci.yml` ada di `main` (CI run 46658225628 sukses). Antrean menulis dan push sendiri.
- `src/lib/wallpaper.ts`: `8570f75` (NaN ditangani; dibuktikan dengan menjalankan fungsinya).
- `scripts/cek-wallpaper.mjs`: `6c82f11`, uji lokal 6/6 lulus, CI hijau.
- `Editor.tsx`: `552fc72` (muat gambar, batas 8000 px/15 MB/1 MB), `9228ea9` (geser dengan skala koordinat),
  `a4b71a6` (gambar + klem), `6374dbb` (tombol unduh); CI hijau sampai `6374dbb`.

Belum:
- `0b34943` (tugas 004: halaman, beranda, sitemap) CI MERAH: `typecheck` gagal, dua galat terbukti lokal:
  `sitemap.ts` punya dua `url` dalam satu objek; `wallpaper/page.tsx` mengimpor `{ Editor }` padahal default export.
- `4ca0546` (004b: impor default) sudah ter-push; CI-nya masih merah (run 46746832201) karena galat sitemap tersisa.
- `004c-sitemap-wallpaper.txt` masih di antrean pc-a (~/gusto-antrean/tugas); timer memprosesnya sendiri.
  Setelah itu belum ada uji: typecheck, test:wallpaper, build, test:seo, dan uji browser (Playwright) belum dijalankan
  terhadap versi akhir. Belum digabung ke `main`; irisan 6 belum boleh dicentang.
- Irisan 7 (portobot v0.7.0) belum dirancang; irisan 8 (deploy) belum.
- Tetap menunggu keputusan pemilik: pembagian "semua proyek" + topgm, dasbor publik, release ISO bmahOS, test:proyek-api di CI portfolio.

Pelajaran jalannya antrean:
- Model gratis sering "Model is unavailable" (400) atau memanggil alat yang tidak ada; tugas satu edit paling andal.
  Hasil gagal tersimpan di `git stash` repo antrean; bisa dipulihkan lalu diteruskan lewat `keadaan.json` dengan `"tahap": "rilis"`.
- Setiap hasil antrean wajib ditinjau: 3 dari 8 tugas pertama punya cacat yang lolos CI (CI baru mulai menguji wallpaper setelah 002b).
- Tugas perbaikan diberi nama `NNNx-...` (sorted sebelum tugas berikutnya). Jangan unggah dengan glob yang ikut menangkap berkas lama.
- Pemantau: `~/.claude/jobs/68fc1162/tmp/{tunggu.sh,ulang.sh}` (sementara; boleh dibuat ulang).

Langkah sesi berikut:
1. `git fetch`; cek `git log origin/antrean/kerja` dan CI (`api.github.com/repos/mahatsafa/gusto/actions/runs?branch=antrean/kerja`).
2. Bila `004c` sudah ter-push: tinjau diff, uji di folder terpisah (`git archive <hash>`, `npm ci`, typecheck, test:proyek, test:rilis,
   test:wallpaper, test:tema, build, test:seo), lalu uji browser wallpaper (foto fiktif + QR fiktif, geser, slider, unduh, tolak GIF/>15 MB).
3. Lulus + CI hijau pada hash yang sama: gabung ke `main` (push oleh opencode, agent `rilis`); centang irisan 6.
4. Lanjut irisan 7 (rancang dan minta persetujuan) dan 8 (deploy).

## Tutup sesi 2026-12-04

Terbukti (sidik jari = hash commit `4136471`, `main` = `origin/main` = `origin/antrean/kerja`, CI hijau):
- Uji lokal pada `git archive 4136471`: typecheck, test:proyek, test:rilis, test:wallpaper, test:tema, build, test:seo 16/16 (server `next start` lokal).
- Produksi mahatsafa.vercel.app (deploy dibuat 2026-12-03 06:49 WIB): `/`, `/wallpaper`, `/sitemap.xml` (3 URL) menjawab 200.
- Uji browser produksi `/wallpaper` (Chromium headless, foto 800x500 + QR 100x100 fiktif): QR bawaan di kanan-bawah (bukan tengah),
  geser ke kiri-atas berhasil, slider 50% berubah, unduh `wallpaper.png` 1920x1080 RGBA, GIF dan berkas >15 MB ditolak
  dengan pesan, tidak ada galat konsol, beranda punya 2 tautan ke portfolio.

Belum:
- Hash deploy produksi belum dicocokkan lewat Vercel (`vercel inspect` lambat/timeout); kecocokan hanya dari waktu merge, bukan sidik jari kuat.
- Uji sentuh/HP belum; foto ukuran besar (mendekati 8000 px) belum diuji; SVG sebagai QR belum diuji.
- Irisan 7 (portobot v0.7.0): belum ada kode. Rancangan awal: bot di pc-a menambah proyek `jenis` tautan/unduhan ke portfolio
  (bidang `gusto`, lewat alur konten yang sudah ada), bukan notifikasi. Butuh keputusan Bima: perintah bot apa saja, siapa yang boleh
  memakai, validasi URL (https saja, daftar putih), dan pemasangan di pc-a (sudo Bima).
- Tetap menunggu keputusan pemilik: Search Console, pembagian "semua proyek" + topgm, dasbor publik, release ISO bmahOS,
  test:proyek-api di CI portfolio. `test:seo` dan `test:tema` belum ada di CI (hanya lokal).
- Catatan alat: `npm`/`node`/Python Playwright di Bash gagal karena nvm; pakai `env -i` + path node langsung (lihat memori ctx7-wsl-nvm-workaround);
  Playwright MCP butuh chromium-1247 yang tidak terpasang, pakai `playwright` global + `/usr/bin/chromium`.

Langkah sesi berikut (opencode sebagai agen utama):
1. Setujui/ubah rancangan irisan 7, lalu tulis tugas kecil ke antrean.
2. Opsional: tambahkan test:seo + test:tema ke ci.yml (via web, token tanpa izin Workflows).
3. Bima mendaftarkan Search Console.

## Tutup sesi 2026-12-04 (sesi 2: irisan 7)

Keputusan Bima: URL https semua host; jenis tautan + unduhan + alat; satu `pasang-v070.sh` (membawa isi v0.6.1);
jalur kerja "ketiganya" (opencode laptop, Claude langsung bila perlu, antrean pc-a repo kedua = langkah terpisah 7b).
Produksi dicek ulang: `/`, `/wallpaper`, `/bmahos`, `/sitemap.xml` = 200.

Terbukti (sidik jari = commit ai-ecosystem `8884051`, bot sha16 `c45d7257b33318cb`, skill `e80fc47b1934194d`):
- `portfolio_bot.py` v0.7.0: bidang `gusto` pada proyek; validasi = portfolio + host harus nama domain (bukan IP/localhost/userinfo).
- pytest hermes-pca 1852 lulus (1 skip); uji gusto baru: 3 jenis sah, 22 kasus ditolak, kunci asing.
- Uji silang: site.json hasil `terapkan` bot (2 proyek ber-gusto) lolos `test:konten` + `test:proyek-api` portfolio, 19/19 (salinan sementara).
- Kode ditulis Claude langsung (bukan opencode): tiga edit satu berkas lewat skrip patch atomik. Alasan: kecil dan tepat.

Belum:
- Pemasangan di pc-a: Bima jalankan `bash ~/ai-ecosystem/hermes-pca/portobot/pasang-v070.sh` (sudo, memulai ulang hermes-gateway).
  Sidik jari sesudahnya: bot c45d7257b33318cb, skill e80fc47b1934194d, gateway active.
- Uji ujung ke ujung: `siapkan` satu proyek ber-gusto -> `kirim` (Allow) -> commit portfolio -> `/api/proyek` produksi berisi proyek ->
  muncul di mahatsafa.vercel.app/p/<slug> (maks 1 jam). Belum pernah terjadi; produksi `/api/proyek` masih kosong.
- Perilaku agent Hermes terhadap skill baru belum teramati.
- 7b: antrean pc-a untuk repo kedua (ai-ecosystem). Belum dirancang; butuh ACC (kunci deploy/remote bare, branch, CI).
- Opsional, tidak dikerjakan: label "Unduh" untuk jenis `unduhan` di `/p/[slug]` (atribut `download` tidak berlaku lintas-origin;
  label butuh fungsi + uji di `src/lib/proyek.ts` dan `scripts/cek-proyek.mjs`). Jenis `alat` tanpa rute kode tampil sebagai tautan biasa.
- Bot tidak bisa menghapus `gusto`; hapus manual di site.json.

Cek awal sesi baru: `git -C ~/ai-ecosystem log --oneline -1` (8884051), `curl -s https://gustomahatsafa.vercel.app/api/proyek`.
Commit belum didorong: ai-ecosystem 8884051 (lokal; push oleh Bima atau opencode `rilis`), HANDOFF gusto ini (lokal).

Prompt pembuka sesi baru:
"Lanjutkan gusto (~/gusto). Baca HANDOFF.md bagian 'Tutup sesi 2026-12-04 (sesi 2)'. Kode portobot v0.7.0 selesai (ai-ecosystem 8884051).
Cek apakah pasang-v070.sh sudah dijalankan di pc-a (sha16 bot c45d7257b33318cb), lalu uji ujung ke ujung satu proyek ber-gusto
dan rancang 7b (antrean repo kedua) untuk persetujuan."
