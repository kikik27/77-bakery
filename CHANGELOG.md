# Changelog

## v1.1.0 (2026-12-15)
- Pembaruan desain profesional mengikuti referensi *color-blocked editorial* Glaze (sticky navbar dengan drawer mobile, potongan diagonal halus, bento dapur berikon SVG kustom, cincin scallop SVG pada menu favorit mingguan, dan footer ringan).
- Penambahan katalog foto produk asli terbaru: **Roti Pizza Sosis**, **Bolen Coklat Meses (loyang fresh)**, dan **Bolen Coklat dalam Dus Siap Kirim**, lengkap dengan filter kategori interaktif (`Semua`, `Favorit`, `Manis`, `Gurih`).
- Pembaruan seksi testimoni dengan 3 **bukti chat asli pelanggan WhatsApp** (foto gigitan isian full, ulasan bolen merpel, dan bukti pesanan acara 180 pcs) yang sudah disamarkan identitas dan dipotong dari chat sensitif, lengkap dengan modal perbesar (*lightbox*).
- Penambahan accordion **FAQ** di halaman untuk menyelaraskan 100% dengan `FAQPage` JSON-LD SEO.

## v1.0.0 (2026-12-15)
- Migrasi halaman tunggal `77 Bakery Versi 3.html` ke arsitektur modular **React + Vite + TypeScript**.
- Ekstraksi seluruh aset media (gambar & video oven) dari base64 menjadi file statis ter-cache di `public/assets/`.
- Penambahan build-time HTML prerender (`scripts/prerender.mjs`), metadata Open Graph & Twitter Card, JSON-LD terstruktur (`Bakery`, `Menu`, `Offer`, `Review`, `WebSite`, `FAQPage`), `robots.txt`, `sitemap.xml`, dan `site.webmanifest`.
- Deploy live produksi ke Vercel (`https://77-bakery.vercel.app/`).
