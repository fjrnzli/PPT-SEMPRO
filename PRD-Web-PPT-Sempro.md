# PRD: Web Presentation Deck Seminar Proposal
**Tema visual:** Deep Blue Atmospheric (terinspirasi hero situs BPS)
**Lingkungan pengembangan:** Google Antigravity
**Status:** struktur dan desain final, isi materi menyusul (Bagian 12)

---

## 0. Instruksi untuk AI Developer

Kamu bertindak sebagai frontend developer dan motion designer. Bangun web presentation deck untuk seminar proposal berdasarkan dokumen ini.

Aturan kerja:
1. Periksa proyek yang ada sebelum mengubah apa pun: framework, komponen, styling, dependensi. Kalau sudah ada deck, **jangan redesain total** dan jangan ubah teks, chart, data, atau fungsinya. Yang dikerjakan hanya identitas warna, latar, dan motion.
2. Kalau proyek masih kosong, ikuti struktur di Bagian 2.
3. Screenshot hero situs BPS dilampirkan terpisah sebagai acuan suasana. Kalau tidak ada, ikuti deskripsi di Bagian 3 dan 4.
4. Ambil **karakter visualnya** saja. Jangan menyalin logo, foto, ilustrasi, atau identitas resmi BPS.
5. **Jangan mengarang** data, angka, kutipan, nama peneliti, atau daftar pustaka. Yang belum diisi tidak ditampilkan.
6. Kerjakan bertahap sesuai Bagian 10.

---

## 1. Produk & Prinsip

Deck web full-viewport (satu layar satu slide) pengganti PowerPoint untuk seminar proposal di depan dosen pembimbing dan penguji. Kesan yang dicari: **tenang, berwibawa, akademik, berbasis data, identitas lembaga publik Indonesia**.

### Prinsip anti "AI slop"
1. **Satu pesan per slide.** Judul berupa kalimat pernyataan, maksimal sekitar 10 kata. Contoh pola: "Proses manual memperlambat layanan", bukan "Latar Belakang". Nama bab akademik ditulis kecil di atas judul (mis. `Latar Belakang`) agar penguji tetap mudah mengikuti.
2. **Layout mengikuti jenis informasi.** Jangan mengulang grid kartu yang sama di tiap slide.
3. **Tipografi dan grid yang bekerja**, bukan dekorasi. Ruang kosong lega, garis tipis 1px, perataan konsisten.
4. **Dekorasi hidup di latar, konten tetap bersih.** Lingkaran, gelombang, dan titik halus hanya milik komponen latar. Kartu konten tidak diberi glow.
5. **Dilarang:** neon, gaya cyberpunk/HUD/terminal, radar, scanline, glassmorphism dengan blur tebal, gradient ungu atau pink, ikon hiasan tanpa fungsi, emoji, angka statistik rekaan, teks gradient pelangi.
6. **Zero placeholder.** `[ISI]`, `[NAMA]`, `TODO`, atau lorem ipsum tidak boleh tampil. Field kosong disembunyikan.
7. **Bahasa** Indonesia akademik yang jelas. Istilah Inggris yang sudah lazim dipakai apa adanya.
8. **Batas teks:** maksimal sekitar 40 kata isi per slide (tabel dikecualikan). Penjelasan panjang diucapkan, bukan ditulis.

---

## 2. Tech Stack & Struktur

| Kebutuhan | Pilihan |
|---|---|
| UI | `react` + `react-dom` ^19 |
| Build | `vite` + `@vitejs/plugin-react` |
| Styling | `tailwindcss` ^4 + `@tailwindcss/vite`, token di `@theme` |
| Transisi konten | `framer-motion` ^12 dengan `<MotionConfig reducedMotion="user">` |
| Animasi latar | **CSS keyframes + SVG** (tanpa library tambahan) |
| Ikon | `lucide-react` |
| Linter | `oxlint` |
| Font | Plus Jakarta Sans (700, 800), Inter (400–700), JetBrains Mono (400–600) |

Pakai versi stabil terbaru yang saling kompatibel. Font **di-bundle lokal** (`@fontsource/*`) supaya deck tetap benar tanpa internet di ruang sidang.

```text
project-root/
├── index.html                  # lang="id"
├── public/images/              # gambar, diagram, screenshot
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # token, tipografi, shell, keyframes
    ├── data/
    │   ├── presentationMeta.js # identitas + daftar slide + mode latar
    │   └── content/            # isi per slide, terpisah dari komponen
    ├── components/
    │   ├── PresentationShell.jsx
    │   ├── AtmosphericBlueBackground.jsx
    │   ├── SlideHeader.jsx
    │   ├── SlideReveal.jsx
    │   ├── Panel.jsx
    │   └── FlowDiagram.jsx     # kerangka pemikiran & alur metode (SVG)
    └── sections/               # satu file per slide
```

---

## 3. Design System

### 3.1 Token warna

```css
@theme {
  --color-navy-950: #061A46;
  --color-navy-900: #0B2358;  /* latar gelap utama */
  --color-navy-850: #0E255D;
  --color-navy-800: #012B6A;
  --color-royal:    #173578;
  --color-luminous: #264C9A;
  --color-soft:     #4C82C9;
  --color-cyan:     #0293DB;  /* aksen cahaya, bukan teks kecil */
  --color-pale:     #82B7EA;

  --color-text-primary:   #FFFFFF;
  --color-text-secondary: #D6E6FB;
  --color-text-muted:     #B5D2F4;
  --color-line:           rgb(130 183 234 / 0.22);
  --color-panel:          rgb(6 26 70 / 0.62);
}
```

Gradient dasar:

```css
linear-gradient(125deg, #061A46 0%, #0B2358 30%, #173578 65%, #264C9A 100%);
```

### 3.2 Aturan pemakaian warna
- Komposisi didominasi biru tua. Cyan hanya aksen sesekali dan **tidak pernah** jadi bidang latar utama.
- Tidak ada hue ungu, pink, merah, atau hijau.
- Teks utama putih, teks pendukung `#D6E6FB` atau `#B5D2F4`.
- `#82B7EA` hanya untuk label dan angka besar, jangan di atas `#264C9A` (kontras sekitar 3,8:1).
- `#0293DB` hanya untuk garis, titik, dan penanda (kontrasnya di atas `#173578` sekitar 3,4:1).
- Penekanan di dalam teks memakai bobot huruf, bukan warna baru.

### 3.3 Panel konten
Latar `--color-panel`, border 1px `--color-line`, radius 12px, tanpa glow, tanpa bayangan tebal, tanpa `backdrop-filter` besar. Panel hanya dipakai bila perlu mengelompokkan isi. Daftar sederhana cukup dipisah garis 1px.

### 3.4 Tipografi proyektor

| Kelas | Font | Ukuran | Line height |
|---|---|---|---|
| `.heading-cover` | Plus Jakarta Sans 800 | `clamp(36px, 4.3vw, 74px)` | 1.06 |
| `.heading-slide` | Plus Jakarta Sans 800 | `clamp(28px, 2.95vw, 52px)` | 1.16 |
| `.body-lead` | Inter 400 | `clamp(17px, 1.15vw, 22px)` | 1.55 |
| `.body-copy` | Inter 400 | `clamp(16px, 1.06vw, 20.5px)` | 1.55 |
| `.table-copy` | Inter 400 | `clamp(15px, 0.96vw, 18.5px)` | 1.45 |
| `.caption-copy` | Inter 400 | `clamp(13.5px, 0.86vw, 16px)` | 1.45 |

Judul cover putih solid. Tidak memakai efek kilau.

---

## 4. Komponen Latar: `AtmosphericBlueBackground`

Ini bagian terpenting. **Gradient polos saja dianggap belum selesai.**

### 4.1 Arsitektur
- Dirender **satu kali** di `PresentationShell`, di luar container scroll, `position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; aria-hidden="true"`.
- Konten slide berada di `z-index: 1` dengan latar transparan.
- Animasi **tidak boleh restart** saat ganti slide. Komponen tidak boleh di-remount (jangan diberi `key` yang berubah).
- Slide hanya mengirim `mode`: `prominent` atau `calm`. Perubahan mode berupa transisi opacity 900ms.
- Semua bentuk punya koordinat tetap. Tidak ada `Math.random()` saat render.

### 4.2 Lapisan (belakang ke depan)

| # | Lapisan | Spesifikasi |
|---|---|---|
| 1 | Gradient dasar | 125deg sesuai 3.1, ditambah lapisan gradient kedua yang opacity-nya berubah sangat pelan |
| 2 | Cahaya radial | 4 titik: kiri atas, tengah kanan, tengah bawah, kiri bawah. Warna `#4C82C9`/`#0293DB`, opacity 0.10–0.22, tepi memudar penuh, tidak terlihat sebagai lingkaran bercahaya |
| 3 | Siluet arsitektur | SVG blok dan kolom abstrak di sepertiga bawah, opacity 0.05–0.08, memudar ke atas dengan mask. Bukan gedung yang bisa dikenali |
| 4 | Lingkaran & busur | 5–7 buah, diameter 20vw–60vw, sebagian keluar layar di kiri dan kanan. Isi gradient transparan opacity 0.06–0.14, beberapa hanya outline 1px, saling menumpuk. Tidak ada lingkaran solid |
| 5 | Pita gelombang | 3 path SVG Bezier besar, diagonal dan menyapu bagian bawah, isi biru transparan opacity 0.12–0.30. Terasa seperti grafis lembaga, bukan ombak atau wallpaper stok |
| 6 | Pola titik | SVG `<pattern>`, titik 2px jarak 18px, terkonsentrasi di kanan bawah (dan sedikit di kiri atas), opacity 0.15–0.35 dengan mask memudar |
| 7 | Garis & kilau | 3–4 garis lengkung 1px biru/cyan opacity 0.12–0.28, plus 1–2 cahaya yang menyusuri garis pelan |

Area tengah (sekitar 60% lebar × 60% tinggi) dijaga tenang. Garis tidak melintasi teks atau chart secara mencolok.

### 4.3 Mode

| Mode | Dipakai di | Perlakuan |
|---|---|---|
| `prominent` | Cover, penutup | Semua lapisan pada opacity penuh, lingkaran dan gelombang lebih terlihat |
| `calm` | Slide isi | Opacity lapisan 4–7 diturunkan 40–50%, tengah layar lebih gelap |

### 4.4 Sistem animasi

| Elemen | Gerak | Durasi per siklus | Amplitudo maks. |
|---|---|---|---|
| Lingkaran besar | melayang | 25–35 dtk | translate 24px, scale 1.03 |
| Pita gelombang | geser horizontal | 20–30 dtk | 3% lebar layar |
| Cahaya radial | denyut opacity & scale | 10–16 dtk | opacity ±0.05, scale 1.06 |
| Pola titik | naik-turun halus | 15–25 dtk | 12px |
| Kilau garis | sapuan diagonal | 12–20 dtk | mengikuti path |
| Gradient dasar | pergeseran nada | 30–45 dtk | crossfade lapisan kedua |

Ketentuan:
- `ease-in-out` dengan `alternate`, arah berselang-seling antar lapisan.
- Durasi dan `animation-delay` negatif berbeda-beda agar tidak sinkron.
- Tidak ada kedip, lompatan, atau restart yang terlihat.
- Animasikan **hanya `transform` dan `opacity`** (kilau garis boleh memakai `stroke-dashoffset`). Jangan menganimasikan `filter`, `background-position`, `width`, atau `top/left` pada latar.

```css
.bg-circle-a { animation: drift-a 31s ease-in-out -7s infinite alternate; }
@keyframes drift-a {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to   { transform: translate3d(18px, -22px, 0) scale(1.03); }
}
```

### 4.5 Parallax mouse (opsional)
Desktop saja (`pointer: fine`), maksimal 4–10px, dihaluskan dengan interpolasi (lerp) lewat `requestAnimationFrame`, berhenti saat sudah diam. Nonaktif di mobile dan saat reduced motion.

### 4.6 Reduced motion & performa
- `prefers-reduced-motion: reduce`: semua gerak berhenti, komposisi statis tetap utuh dan indah.
- Di layar `<= 768px`: kurangi jumlah lingkaran dan garis, matikan parallax.
- Animasi dijeda saat tab tidak terlihat.
- Tanpa video latar. Canvas hanya bila benar-benar perlu.
- Target: mulus di laptop biasa, tanpa scrollbar dan layout shift akibat bentuk yang meluber.

---

## 5. Navigasi & Shell

- Container: `height: 100dvh; overflow-y: auto; overflow-x: hidden; scroll-snap-type: y mandatory; scroll-behavior: smooth` (`proximity` di `<= 768px`).
- Slide: `min-height: 100dvh; scroll-snap-align: start; display: flex; align-items: center; justify-content: center`.
- Konten dibatasi area aman 16:9: `width: min(100%, 177.78dvh)`.
- Padding: `52px 84px` (lebar), `40px 68px` (`<= 1440px`), `32px 68px` (`max-height: 800px`), `56px 36px 64px 20px` (mobile).
- Slide aktif: event `scrollsnapchange` dengan fallback `IntersectionObserver` (threshold `[0.5, 0.75]`). Lock 650ms saat pindah terprogram.

Kontrol:
1. Progress bar 3px di atas, warna `#82B7EA`.
2. Judul singkat penelitian di kiri atas (sembunyi di mobile).
3. Dot nav kanan tengah, tombol 24×24px, `aria-current="step"`, `aria-label` jelas.
4. Panah kiri/kanan 40×40px (sembunyi di mobile).
5. Nomor slide `01 / 12` di kanan bawah (JetBrains Mono, `tabular-nums`).
6. Keyboard: `←` `→` `↑` `↓`, `PageUp`/`PageDown` (untuk clicker), `Spasi` (lanjut), `Home`, `End`, `F` (fullscreen). Diabaikan saat fokus di input. `Spasi` pada tombol tetap menjalankan tombol itu.

Dot nav hanya menghitung slide utama. Slide cadangan dibuka lewat `End` atau tautan di slide penutup.

---

## 6. Transisi Konten

`SlideReveal`: `opacity 0 → 1`, `y 10 → 0`, 320ms, easing `[0.25, 0.46, 0.45, 0.94]`. Satu pola untuk semua slide, menjadi `<div>` statis saat reduced motion. Tanpa flip, zoom, atau bounce.

---

## 7. Alur Slide Sempro

Default 12 slide utama, disusun untuk presentasi sekitar 10–15 menit. **Pedoman kampus dan arahan dosen pembimbing lebih diutamakan.**

| # | Bagian | Layout | Isi | Mode |
|---|---|---|---|---|
| 1 | Cover | Judul kiri besar, ruang latar di kanan | Judul penelitian, nama, NIM, prodi, kampus, pembimbing, tanggal | prominent |
| 2 | Latar belakang: fenomena | 1 angka atau chart besar + 2 kalimat konteks | Data nyata bersumber | calm |
| 3 | Latar belakang: masalah | 3 baris bernomor dipisah garis 1px + 1 kalimat simpulan | 3 masalah inti | calm |
| 4 | Rumusan masalah & tujuan | 2 kolom sejajar, pertanyaan ↔ tujuan berpasangan | RQ1–RQ3 | calm |
| 5 | Manfaat | 2 area: teoretis dan praktis | Manfaat spesifik, bukan klise | calm |
| 6 | Penelitian terdahulu & gap | Tabel ringkas 3–5 studi + 1 baris "celah penelitian" | Penulis, tahun, metode, temuan | calm |
| 7 | Landasan teori | Peta konsep sederhana | Teori utama dan sumbernya | calm |
| 8 | Kerangka pemikiran | Diagram alur SVG, muncul bertahap | Variabel/konsep dan hubungannya | calm |
| 9 | Metode | Stepper horizontal tahapan penelitian | Jenis, pendekatan, lokasi, waktu | calm |
| 10 | Data & sampel | 2 panel: sumber data dan teknik pengambilan | Sesuai pendekatan (lihat di bawah) | calm |
| 11 | Instrumen & analisis | Tabel operasional + teknik analisis | Sesuai pendekatan | calm |
| 12 | Jadwal & penutup | Gantt ringkas di atas, "Terima kasih, mohon masukan" di bawah | Jadwal per bulan | prominent |
| + | Cadangan | Tabel/teks ringkas | Daftar pustaka, instrumen lengkap, data pendukung | calm |

### Penyesuaian per pendekatan

| Pendekatan | Slide 8 | Slide 10 | Slide 11 |
|---|---|---|---|
| Kuantitatif | Model variabel + hipotesis (H1, H2, ...) | Populasi, sampel, teknik sampling | Operasional variabel, skala, uji statistik |
| Kualitatif | Fokus penelitian | Informan, teknik pemilihan | Teknik pengumpulan, analisis, keabsahan data |
| Pengembangan produk (R&D) | Masalah → solusi → rancangan | Pengguna sasaran, kebutuhan | Model pengembangan, cara pengujian |

---

## 8. Data & Visualisasi

- Setiap angka dan chart wajib mencantumkan sumber dan tahun di bawahnya (`.caption-copy`).
- Chart dibuat dengan SVG, bukan gambar buram hasil screenshot.
- Palet chart: `#82B7EA`, `#4C82C9`, `#FFFFFF`, `#0293DB`. Bedakan seri dengan label langsung atau pola garis, tidak hanya warna.
- Sumbu dimulai dari nol pada bar chart. Tanpa efek 3D.
- Screenshot produk (bila ada) memakai bingkai sederhana dengan `object-contain` agar tidak terpotong.
- Gaya sitasi konsisten (mengikuti pedoman kampus), dan setiap sitasi di slide ada di daftar pustaka.

### Penanganan field kosong

```js
export function clean(value) {
  if (typeof value !== 'string') return '';
  const v = value.trim();
  return !v || /^\[.*\]$/.test(v) ? '' : v;
}
```

Elemen disembunyikan bila hasilnya kosong. Slide yang seluruh isinya kosong tidak dirender, dan nomor slide menyesuaikan.

---

## 9. Aksesibilitas & Responsif
- Kontras teks minimal 4,5:1 (teks besar minimal 3:1), diuji di titik latar paling terang.
- Fokus keyboard terlihat (outline 2px `#82B7EA`).
- Gambar dan diagram punya `alt` atau `aria-label`.
- Slide boleh lebih tinggi dari layar di mobile, tanpa scroll horizontal.
- Tabel lebar di mobile diubah jadi daftar bertumpuk.

---

## 10. Tahapan Pengerjaan

1. **Audit** proyek dan laporkan rencana singkat.
2. **Fondasi:** token, tipografi, shell, navigasi.
3. **Latar statis:** 7 lapisan. Tinjau komposisi pada 1920×1080 sebelum dianimasikan.
4. **Animasi latar**, mode, reduced motion.
5. **Slide:** komponen per layout, isi dari `data/content/`.
6. **QA** sesuai Bagian 11, lalu buang efek yang tidak perlu.

---

## 11. Checklist QA (definisi selesai)

**Visual**
- [ ] Tampak seperti presentasi lembaga yang premium, bukan template generik
- [ ] 7 lapisan latar terlihat dan menyatu, tengah layar tenang
- [ ] Biru tua dominan, cyan hanya aksen, tidak ada hue lain
- [ ] Teks terbaca di semua slide

**Gerak**
- [ ] Animasi halus, tidak sinkron, tidak mengganggu
- [ ] Latar tidak restart saat ganti slide
- [ ] Reduced motion menghasilkan latar statis yang tetap bagus

**Fungsi**
- [ ] `npm run lint` dan `npm run build` bersih
- [ ] Keyboard, clicker, dot nav, fullscreen berjalan
- [ ] Diuji 1920×1080, 1366×768, 390×844
- [ ] Deck jalan tanpa internet
- [ ] Tidak ada placeholder, data rekaan, atau sitasi tanpa sumber

**Hari H**
- [ ] Dicoba di proyektor ruang sidang (latar gelap bisa pudar di proyektor lemah)
- [ ] Cadangan PDF dibuat dari screenshot tiap slide

---

## 12. Template Isi (diisi menyusul)

Kosongkan yang belum ada. Field kosong tidak akan tampil.

```markdown
## Identitas
- Judul penelitian:
- Judul singkat (header):
- Nama / NIM:
- Program studi / Kampus:
- Dosen pembimbing:
- Tanggal sempro:
- Pendekatan (kuantitatif / kualitatif / R&D):
- Durasi presentasi (menit):

## Latar Belakang
- Fenomena + data + sumber:
- Masalah 1:
- Masalah 2:
- Masalah 3:

## Rumusan & Tujuan
- RQ1 → Tujuan 1:
- RQ2 → Tujuan 2:
- RQ3 → Tujuan 3:

## Manfaat
- Teoretis:
- Praktis:

## Penelitian Terdahulu (3–5)
| Penulis (tahun) | Metode | Temuan | Beda dengan penelitian ini |
|---|---|---|---|
|  |  |  |  |
- Celah penelitian:

## Teori & Kerangka
- Teori utama + sumber:
- Variabel / fokus dan hubungannya:
- Hipotesis (jika ada):

## Metode
- Jenis, lokasi, waktu:
- Populasi & sampel / informan / pengguna:
- Pengumpulan data:
- Instrumen / operasional variabel:
- Teknik analisis:

## Jadwal
| Kegiatan | Bulan |
|---|---|
|  |  |

## Daftar Pustaka
-
```

---

## 13. Perintah Awal untuk Antigravity

> Baca seluruh PRD ini dan lihat screenshot acuan yang saya lampirkan. Periksa dulu proyek yang ada, lalu jelaskan rencana singkatmu. Kerjakan Tahap 2 sampai 4 (fondasi dan latar beranimasi) dengan satu slide cover sebagai contoh, lalu tunjukkan hasilnya sebelum lanjut ke slide isi. Jangan mengarang isi penelitian.
