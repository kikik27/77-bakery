# Changelog

## v1.0.0 - 2026-12-15
- Migrasi website **77 Bakery** (Rambipuji, Kabupaten Jember) dari single-file HTML monolitik (~4,07 MB) ke **React + Vite + TypeScript** di `D:\MulaLabs-Projects\77-bakery`.
- Ekstraksi dan deduplikasi 25 aset base64 menjadi 14 aset terpisah di `public/assets/` (13 gambar ringan ter-cache + 1 video MP4 asli dapur `oven-dapur.mp4`).
- Pemisahan data usaha, menu, testimoni, langkah order, dan tautan WhatsApp ke `src/data/bakery.ts` agar mudah dikelola ke depannya.
- Optimasi SEO penuh: prerender HTML statis saat build (`scripts/prerender.mjs`), meta description & keywords lokal Rambipuji/Jember, canonical URL, Open Graph & Twitter Card, `robots.txt`, `sitemap.xml`, `site.webmanifest`, serta JSON-LD Structured Data (`Bakery`, `Menu`, `Review`, `WebSite`, `FAQPage`).
- Deploy live produksi ke Vercel.
