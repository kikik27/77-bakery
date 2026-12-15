# 77 Bakery Website

Website resmi **77 Bakery** (Rambipuji, Kabupaten Jember) berbasis React + Vite + TypeScript dengan prerender HTML statis dan optimasi SEO lokal.

## Struktur Penting untuk Pengelolaan
- `src/data/bakery.ts`: Ubah daftar menu, harga, deskripsi, testimoni, langkah order, dan nomor WhatsApp di satu tempat.
- `public/assets/`: Seluruh foto asli produk, logo, stiker, dan video oven dapur (`oven-dapur.mp4`).
- `index.html`: Meta SEO, Open Graph, Twitter Card, dan JSON-LD Structured Data (`Bakery`, `Menu`, `Review`, `FAQPage`).
- `scripts/prerender.mjs`: Merender konten React ke HTML statis saat `npm run build` agar mesin pencari langsung membaca seluruh isi halaman.

## Perintah
```bash
npm install
npm run dev
npm run build
npm run preview
```
