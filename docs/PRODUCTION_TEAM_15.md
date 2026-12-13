# TRIVION — Struktur 15 Tim Produksi

**Produk:** TRIVION — The Ultimate Quiz Experience  
**Developer/pemilik identitas:** Alpha Omega Store  
**Target rilis:** Januari 2027 (target agresif; tanggal final ditetapkan setelah release gates lulus)  
**Branch kerja:** `feature/trivion-security-hardening`

> Catatan operasional: 15 tim di bawah adalah 15 workstream/fungsi kerja dengan ruang lingkup dan keluaran yang terpisah. Ini bukan klaim bahwa 15 orang atau agen independen telah direkrut. Pekerjaan repository akan dikoordinasikan dan dikerjakan melalui sesi/tool yang tersedia; pekerjaan yang memerlukan akun, perangkat fisik, keputusan pemilik, atau pengujian eksternal tetap memerlukan tindakan nyata.

## Struktur dan pembagian tanggung jawab

| No. | Tim | Tanggung jawab utama | Hasil kerja wajib |
|---|---|---|---|
| 1 | Product & Project Management | Menjaga scope, prioritas, dependensi, risiko, keputusan, dan jadwal rilis. | Roadmap, backlog, status mingguan, keputusan yang tercatat. |
| 2 | Product Requirements & Game Rules | Menetapkan alur pemain, aturan skor, tingkat kesulitan, sesi permainan, mode offline/online. | Dokumen requirement dan acceptance criteria. |
| 3 | Game Design & Balancing | Menyeimbangkan durasi, jumlah soal per sesi, timer, poin, tingkat kesulitan, feedback, dan progres. | Spesifikasi gameplay dan tabel konfigurasi tervalidasi. |
| 4 | Question Bank Production | Menyusun bank soal 11 kategori, bilingual, ID unik, empat opsi, satu jawaban, penjelasan. | Bank soal JSON dan master TXT; target akhir 8.700 soal. |
| 5 | Editorial & Fact-Checking | Memeriksa fakta, sumber primer/otoritatif, ketepatan istilah, tanggal, dan potensi ambiguitas. | Catatan sumber dan status verifikasi setiap kelompok soal. |
| 6 | STEM & Calculation Validation | Memeriksa rumus, variabel, satuan, substitusi, langkah hitung, dan hasil matematika/sains/kimia. | Lembar validasi hitungan; tidak boleh ada soal hitungan tanpa worked solution. |
| 7 | Frontend Engineering | Mengembangkan antarmuka, navigasi, state, rendering soal, hasil, statistik, dan leaderboard UI. | Kode frontend modular dan bebas error console yang diketahui. |
| 8 | UI/UX & Accessibility | Menjaga desain konsisten, keterbacaan, kontras, ukuran kontrol, akses keyboard/screen reader, dan kebutuhan motorik/kognitif. | Design rules dan checklist aksesibilitas yang diuji. |
| 9 | PWA & Offline Engineering | Menangani manifest, service worker, cache, instalasi PWA, offline shell, dan sinkronisasi tertunda. | PWA installable; offline behavior teruji tanpa merusak data. |
| 10 | Backend & API Engineering | Merancang dan membangun layanan akun, sesi ranked, validasi skor, sinkronisasi, dan API. | API terdokumentasi, validasi server-side, environment terpisah. |
| 11 | Data & Leaderboard Engineering | Mendesain skema database, migrasi, penyimpanan progres, anti-duplikasi, leaderboard resmi. | Skema/migrasi, aturan integritas, backup dan pemulihan. |
| 12 | Security & Privacy | Threat modeling, authz/authn, input validation, CSP, secrets, rate limit, privacy, abuse prevention. | Threat model, security checklist, hasil pengujian dan perbaikan. |
| 13 | QA & Test Automation | Menjalankan unit/integration/e2e, schema tests, regression, device/browser, dan bug triage. | Test suite, laporan lulus/gagal, daftar bug dengan severity. |
| 14 | Android Packaging & Play Store | Menyiapkan wrapper Android (Capacitor bila sesuai), signing, build, target SDK, listing, kebijakan Play. | Build release candidate, checklist Play Console, aset listing. |
| 15 | Release, Analytics & Support | Mengelola release candidate, crash/analytics yang minim data, feedback, support, rollback. | Release checklist, monitoring plan, prosedur hotfix/rollback. |

## Aturan koordinasi

1. Setiap perubahan masuk melalui branch fitur; jangan langsung mengubah `main`.
2. Setiap workstream wajib menyertakan bukti: commit, test, dokumen, atau hasil pemeriksaan.
3. Bank soal tidak boleh dinaikkan jumlahnya dengan duplikasi atau parafrasa dangkal.
4. Soal faktual harus ditandai status verifikasinya; jangan menyebut seluruh bank “terverifikasi” sebelum audit sumber selesai.
5. Ranked score dan leaderboard resmi harus diputuskan server. Skor offline bersifat provisional sampai sinkronisasi dan validasi.
6. Jangan menyimpan API key, token, password, private key, atau signing key di repository.
7. Tidak ada klaim “100% aman”, “anti-hack total”, atau “siap Play Store” sebelum pengujian dan pemeriksaan kebijakan.
8. Perubahan besar wajib melalui review dan seluruh workflow CI yang relevan harus lulus.

## Gerbang mutu sebelum rilis

- [ ] Bank soal mencapai target 8.700, semua ID unik, schema valid, kategori seimbang sesuai spesifikasi, bilingual lengkap.
- [ ] Seluruh soal hitungan memiliki formula dan penyelesaian yang benar; sampel dan edge cases diperiksa.
- [ ] Tidak ada jawaban ganda, opsi ambigu, penjelasan kosong, atau fakta tanpa dasar yang memadai.
- [ ] Alur permainan, skor, timer, statistik, leaderboard, bahasa, suara, dan aksesibilitas lulus regression test.
- [ ] Instalasi PWA, cache update, offline mode, dan sinkronisasi diuji.
- [ ] Backend tersedia dan diuji bila fitur online/ranked akan ditampilkan pada rilis.
- [ ] Security review, privacy review, dependency scan, dan secret scan selesai.
- [ ] Android release build diuji pada perangkat nyata; signing dan konfigurasi Play Console benar.
- [ ] Listing Play Store, screenshot, ikon, deskripsi, content rating, Data safety, privacy policy, dan deklarasi kebijakan lengkap.
- [ ] Release candidate disetujui pemilik produk Alpha Omega Store.

## Rencana kerja menuju Januari 2027

Karena tanggal sekarang 13 Desember 2026, waktu menuju Januari sangat ketat. Urutan prioritas:

1. **P0 — Stabilkan fondasi:** cek branch, schema, build, CI, dan tetapkan fitur yang benar-benar masuk rilis pertama.
2. **P0 — Konten:** produksi bank soal dengan validasi otomatis dan editorial; jangan mengorbankan kebenaran demi mengejar angka.
3. **P0 — Gameplay:** selesaikan alur utama, hasil, penyimpanan lokal, bahasa, dan aksesibilitas dasar.
4. **P0 — Release engineering:** Android build, perangkat nyata, privacy/policy, dan Play Console.
5. **P1 — Online ranked:** hanya masuk rilis Januari jika backend, anti-cheat server-side, privasi, dan pengujian selesai. Jika belum, nonaktifkan ranked resmi dan rilis mode offline/casual yang jujur batasannya.

**Keputusan jadwal:** tanggal rilis tidak boleh dijanjikan hanya berdasarkan kalender. Rilis Januari adalah target, sedangkan kelulusan seluruh gerbang mutu adalah syarat wajib.
