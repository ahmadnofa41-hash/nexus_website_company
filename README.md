# Nexus Solutions - Premium Corporate Template

Template korporat premium multi-halaman, responsif penuh, dibangun dengan HTML5, vanilla JavaScript, dan Tailwind CSS.

## Struktur File

```
/
├── index.html            (Homepage — Hero, Stats, Bento Grid, CTA)
├── about.html            (Vision, Mission, dan Team Grid)
├── services.html         (Layanan dengan layout Zigzag)
├── pricing.html          (3-Tier Pricing Cards)
├── contact.html          (Form Kontak + validasi + Info)
├── careers.html          (Halaman Karir)
├── blog.html             (Halaman Blog)
├── privacy.html          (Kebijakan Privasi)
├── terms.html            (Syarat & Ketentuan)
├── cookies.html          (Kebijakan Cookie)
├── 404.html              (Halaman Error 404)
├── package.json          (Dependensi Tailwind)
├── tailwind.config.js    (Konfigurasi tema & warna)
├── README.md             (Dokumentasi ini)
└── assets/
    ├── css/
    │   ├── input.css     (Direktif Tailwind + utilitas kustom)
    │   └── style.css     (CSS hasil kompilasi — jangan diedit langsung)
    ├── js/
    │   └── main.js       (Navigasi, mobile menu, scroll-reveal)
    └── images/
        ├── brand/        (favicon.svg, og-image.jpg)
        ├── heroes/       (Gambar hero section)
        ├── clients/      (Logo klien)
        ├── team/         (Foto tim)
        └── features/     (Ilustrasi layanan)
```

---

## Prasyarat

Pastikan sudah terinstal:
- **[Node.js](https://nodejs.org/)** versi 16 atau lebih baru
- **npm** (sudah termasuk bersama Node.js)

Cek versi dengan:
```bash
node -v
npm -v
```

---

## Instalasi

1. **Clone atau ekstrak** folder proyek ini ke direktori lokal kamu.

2. **Masuk ke folder proyek** di terminal:
   ```bash
   cd nexus_template_website
   ```

3. **Install dependensi** (hanya Tailwind CSS):
   ```bash
   npm install
   ```

---

## Menjalankan Website

### Cara Paling Mudah

Cukup buka file `index.html` langsung di browser (dobel klik atau drag ke Chrome/Firefox). Tidak perlu server lokal.

### Mode Development (dengan auto-reload CSS)

Jalankan perintah ini agar CSS otomatis dikompilasi ulang setiap ada perubahan pada HTML atau JS:
```bash
npm run watch:css
```

Lalu buka `index.html` di browser seperti biasa.

### Mode Production (build sekali)

Jika hanya ingin build CSS tanpa watch:
```bash
npm run build:css
```



---

## Kustomisasi

### Warna & Font

Edit `tailwind.config.js`:
```js
colors: {
  corporate: {
    blue: '#0052CC',    // Warna utama
    dark: '#0A192F',    // Warna gelap
    light: '#F8FAFC',   // Warna terang
    emerald: '#10B981'  // Warna aksen
  }
}
```
Setelah mengubah, jalankan ulang: `npm run build:css`

### Gambar

Ganti gambar di folder `assets/images/` sesuai kategori:
- `brand/og-image.jpg` → gambar Open Graph (ukuran 1200×630px)
- `heroes/` → gambar hero section
- `team/` → foto anggota tim
- `features/` → ilustrasi layanan
- `clients/` → logo klien (format SVG disarankan)

### Domain OG Tags

Cari dan ganti `https://www.nexussolutions.com` di semua file HTML dengan domain kamu.

---

## Fitur

- 11 halaman lengkap dan terkoneksi
- Navigasi responsif (transparan di homepage, solid di halaman dalam, hamburger menu di mobile)
- Validasi form kontak sisi klien dengan pesan error inline dan banner sukses
- Animasi scroll-reveal berbasis `IntersectionObserver` (tambah class `reveal` ke elemen manapun)
- Tahun copyright otomatis diperbarui via JavaScript
- SEO-ready: meta description + Open Graph tags di semua halaman
- SVG favicon tanpa dependensi eksternal
- Tidak ada link mati di footer
