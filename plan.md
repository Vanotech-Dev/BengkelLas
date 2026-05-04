# PRD — Website Portfolio Bengkel Las

**Versi:** 1.0  
**Tanggal:** 4 Mei 2026  
**Status:** Draft  
**Owner:** TBD  

---

## 1. Overview

### Nama Produk
Website Portfolio Bengkel Las *(nama domain & brand TBD)*

### Problem Statement
Bengkel las tidak memiliki kehadiran online yang dapat diverifikasi. Calon klien — terutama kontraktor dan developer properti — tidak bisa mengevaluasi kualitas pekerjaan sebelum datang langsung. Akibatnya, bengkel kehilangan peluang dari klien yang pertama kali mencari lewat Google atau rekomendasi WhatsApp yang membutuhkan referensi visual.

### Tujuan Bisnis
1. **Generate leads** — setiap pengunjung harus punya jalur yang jelas menuju kontak (WhatsApp)
2. **Bangun kepercayaan** — tunjukkan kualitas kerja sebelum klien perlu bertanya
3. **Tampilkan portofolio** — buat bukti visual yang bisa dibagikan ulang oleh klien existing

---

## 2. Target User

| Segmen | Karakteristik | Kebutuhan Utama |
|---|---|---|
| Kontraktor & Developer Properti | Sering repeat order, nilai proyek besar, cek portofolio sebelum deal | Lihat hasil kerja skala besar, estimasi harga kasar |
| Pemilik Rumah | One-time project, datang dari referensi, tidak tech-savvy | Contoh desain pagar/kanopi, cara menghubungi langsung |
| Perujuk (Referral) | Meneruskan link ke orang lain | Website harus layak dibagikan, tampil bagus di preview WhatsApp |

**Implikasi desain:** Mobile-first bukan opsional. Mayoritas akses dari HP, bukan desktop. Setiap elemen harus berfungsi sempurna di layar 390px.

---

## 3. Goals & Non-Goals

### ✅ Goals (dalam scope)
- Halaman Home dengan hero section yang kuat
- Galeri portofolio pekerjaan dengan filter kategori
- Info layanan (pagar, kanopi, teralis, konstruksi baja, dll)
- CTA WhatsApp yang persisten di semua halaman
- Halaman About / profil bengkel
- Testimoni klien
- Embed Google Maps

### ❌ Non-Goals (di luar scope v1)
- Sistem booking online
- Payment gateway
- Login / akun user
- Blog atau artikel
- Sistem estimasi harga otomatis
- Form kontak dengan backend (diganti WhatsApp langsung)

---

## 4. Fitur & Prioritas

### P0 — Must Have (tanpa ini website tidak boleh launch)

#### F1: Home + Hero Section
- **User story:** Sebagai pengunjung baru, saya ingin langsung tahu bengkel ini mengerjakan apa dan bagaimana menghubunginya, tanpa harus scroll jauh.
- **Acceptance criteria:**
  - Hero menampilkan foto hasil kerja terbaik sebagai background
  - Tagline singkat (maks 10 kata) yang menjelaskan value proposition
  - Tombol "Hubungi via WhatsApp" visible di above the fold
  - Load hero image < 1.5 detik di koneksi 4G

#### F2: Galeri Portofolio
- **User story:** Sebagai calon klien, saya ingin melihat contoh pekerjaan sebelum memutuskan menghubungi.
- **Acceptance criteria:**
  - Grid foto dengan lightbox untuk preview ukuran penuh
  - Filter minimal: Semua / Pagar / Kanopi / Lainnya
  - Foto dikompresi ke < 200KB per gambar tanpa kehilangan kualitas signifikan
  - Menampilkan label singkat per foto (contoh: "Pagar Hollow, Bekasi, 2024")

> ⚠️ **RISIKO KRITIS:** Saat ini hanya tersedia < 10 foto portofolio. Website portfolio dengan konten sekuriti ini akan underperform. **Aksi wajib sebelum launch:** foto minimal 20–30 hasil pekerjaan terbaik. Ini adalah bottleneck utama, bukan masalah kode.

#### F3: Info Layanan
- **User story:** Sebagai kontraktor, saya ingin tahu layanan apa saja yang tersedia dan apakah bengkel ini bisa mengerjakan skala proyek saya.
- **Acceptance criteria:**
  - Minimal 4 kategori layanan dengan deskripsi singkat (3–5 kalimat)
  - Setiap layanan memiliki 1–2 foto representatif
  - CTA "Tanya via WhatsApp" di setiap layanan

#### F4: Tombol WhatsApp CTA
- **User story:** Sebagai pengunjung, saya ingin bisa langsung menghubungi bengkel dengan satu tap.
- **Acceptance criteria:**
  - Floating button WhatsApp di pojok kanan bawah, visible di semua halaman
  - Buka WhatsApp dengan pesan pre-filled: *"Halo, saya tertarik dengan layanan bengkel las Anda..."*
  - Warna hijau WhatsApp (#25D366), ukuran minimum 56x56px (mudah di-tap)

---

### P1 — Should Have (target ada di v1, bisa digeser ke v1.1 jika waktu tidak cukup)

#### F5: Halaman About
- Profil bengkel: berdiri sejak kapan, lokasi, kapasitas kerja
- Foto bengkel dan tim (opsional, tapi menambah kepercayaan)

#### F6: Testimoni Klien
- Minimal 3–5 testimoni dengan nama dan jenis proyek
- Format: teks, bukan video (lebih cepat dibuat)
- Jika ada screenshot WhatsApp/Google Review, gunakan itu

#### F7: Google Maps Embed
- Embed peta lokasi bengkel
- Pastikan responsif di mobile (width: 100%)

---

### P2 — Nice to Have (v2 ke atas)

#### F8: Form Kontak
- Diarahkan ke email atau terintegrasi dengan WhatsApp API
- Tidak perlu backend — bisa pakai Formspree atau Netlify Forms
- *Catatan: WhatsApp langsung lebih efektif untuk segmen target ini. Form hanya untuk klien korporat yang lebih formal.*

---

## 5. Desain & UX Requirements

### Visual Direction
- **Tone:** Industrial, maskulin, profesional — bukan startup tech, bukan toko online
- **Warna utama:** Dark grey (#1A1A1A atau #2C2C2C) + aksen oranye/merah (#E85D04 atau sejenis) + putih/off-white untuk teks
- **Jangan gunakan:** Pastel, rounded corner berlebihan, ilustrasi kartun, font dekoratif
- **Tipografi:** Sans-serif berat untuk heading (Inter Bold, Oswald, atau Barlow Condensed), readable untuk body

### Performance
| Metrik | Target |
|---|---|
| First Contentful Paint | < 1.5 detik |
| Total page load | < 3 detik (koneksi 4G) |
| Lighthouse Performance Score | ≥ 85 |
| Ukuran total halaman | < 1MB |

### Mobile-First Rules
- Semua elemen dirancang untuk 390px lebih dulu, baru di-scale up
- Touch target minimum 44x44px
- Tidak ada tabel horizontal yang overflow di mobile
- Font minimum 16px untuk body text

### Foto & Media
- Format: WebP dengan fallback JPEG
- Kompresi: target < 200KB per foto (gunakan Squoosh atau imagemin)
- Lazy loading untuk semua gambar di bawah fold
- Alt text wajib di setiap foto (SEO + aksesibilitas)

---

## 6. Tech Stack

### Rekomendasi (sesuai constraint: developer sendiri, budget < 1 juta, 2 minggu)

| Layer | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js** (static export) atau **Astro** | Zero backend, SEO-friendly, performa tinggi |
| Styling | **Tailwind CSS** | Cepat, tidak perlu nulis CSS dari nol |
| Hosting | **Vercel** (free tier) atau **Netlify** | Deploy otomatis dari Git, gratis untuk traffic kecil |
| Domain | Namecheap / Niagahoster | Domain .com atau .id, budget ~150–200 ribu/tahun |
| Gambar | Kompresi manual dengan Squoosh sebelum upload | Hindari CDN berbayar di v1 |
| Analytics | Google Analytics 4 (gratis) | Tracking klik WhatsApp wajib dipasang |
| Maps | Google Maps Embed API | Gratis dengan usage rendah |

**Catatan:** Jika ingin lebih cepat, gunakan **Astro** — learning curve lebih rendah untuk website statis dibanding Next.js.

### Struktur Halaman
```
/               → Home (Hero, Layanan preview, Portofolio preview, CTA)
/portofolio     → Galeri lengkap dengan filter
/layanan        → Detail semua layanan
/tentang        → About bengkel
/               → Testimoni & Maps (bisa jadi section di Home, bukan halaman terpisah)
```

---

## 7. SEO Baseline

Ini sering diabaikan di PRD bengkel, padahal ini sumber traffic organik gratis.

- **Title tag** setiap halaman harus mengandung kata kunci lokal: *"Bengkel Las [Kota] — Pagar, Kanopi, Teralis"*
- **Meta description** unik per halaman
- **Google Business Profile** wajib diisi dan diverifikasi — ini sama pentingnya dengan website
- **Schema markup** LocalBusiness (tambahkan di launch)
- URL slug deskriptif: `/layanan/pagar-besi` bukan `/layanan?id=1`

---

## 8. Success Metrics

| Metrik | Target (30 hari pertama) | Cara Ukur |
|---|---|---|
| Klik tombol WhatsApp | ≥ 20 klik/minggu | GA4 event tracking |
| Inquiry masuk dari website | ≥ 5 per minggu | Manual tracking di WhatsApp (tandai pesan masuk dari web) |
| Bounce rate | < 65% | GA4 |
| Rata-rata waktu di halaman portofolio | > 45 detik | GA4 |

> **Catatan realistis:** Di bulan pertama, traffic organik akan sangat rendah kecuali ada promosi aktif. Bagikan link website ke grup WhatsApp existing, minta klien lama review di Google, dan pastikan Google Business Profile aktif. Website tanpa distribusi = tidak ada yang datang.

---

## 9. Risiko & Mitigasi

| Risiko | Probabilitas | Dampak | Mitigasi |
|---|---|---|---|
| Konten foto tidak cukup saat launch | **TINGGI** | TINGGI | Tunda launch sampai ada 20+ foto. Jangan launch dengan < 10 foto. |
| Website jadi tapi tidak ada yang tahu | TINGGI | TINGGI | Siapkan rencana distribusi: grup WA, Google Business Profile, minta klien lama share |
| Performa buruk karena foto tidak dikompresi | SEDANG | SEDANG | Kompresi semua foto ke < 200KB sebelum upload, wajib |
| Scope creep (nambah fitur di tengah jalan) | SEDANG | SEDANG | Pegang Non-Goals. Fitur baru masuk backlog, bukan v1 |

---

## 10. Timeline & Milestones

**Total: 2 minggu (14 hari)**

| Hari | Milestone | Output |
|---|---|---|
| 1–2 | **Setup & Konten** | Repo dibuat, foto dikumpulkan & dikompresi, copywriting layanan selesai |
| 3–5 | **Development: Core Pages** | Home, Galeri, Layanan selesai secara fungsional |
| 6–8 | **Development: Secondary Pages** | About, Testimoni, Maps embed, WhatsApp CTA |
| 9–10 | **Polish & Performance** | Responsif dicek di 3 ukuran device, Lighthouse score dicek |
| 11–12 | **Review & Revisi** | User testing informal (minta 2–3 orang coba dari HP), perbaikan |
| 13 | **Launch** | Deploy ke Vercel/Netlify, domain dihubungkan, GA4 aktif |
| 14 | **Post-launch** | Google Business Profile diupdate dengan link website, distribusi ke grup WA |

> ⚠️ **Bottleneck terbesar bukan koding — tapi pengumpulan konten (foto & copywriting).** Jika foto belum siap di Hari 1–2, seluruh timeline bergeser.

---

## 11. Open Questions

- [ ] Nama bengkel dan nomor WhatsApp yang akan digunakan?
- [ ] Domain sudah dibeli atau belum?
- [ ] Apakah Google Business Profile sudah ada?
- [ ] Siapa yang bertanggung jawab menambah foto portofolio secara berkala setelah launch?
- [ ] Apakah ada klien existing yang bisa diminta testimoni sebelum launch?

---

*PRD ini adalah dokumen hidup. Update setiap kali ada keputusan yang mengubah scope atau prioritas.*