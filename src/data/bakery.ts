export type MenuCategory = 'semua' | 'manis' | 'gurih' | 'favorit';

export interface MenuItem {
  id: string;
  name: string;
  moodLabel: string;
  category: 'manis' | 'gurih';
  img: string;
  alt: string;
  desc: string;
  price: string | null;
  priceNumeric?: number;
  badge?: string;
  isHot?: boolean;
  isMagentaBadge?: boolean;
}

export interface WeeklyPick {
  id: string;
  name: string;
  label: string;
  img: string;
  alt: string;
  ringColor: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  productTag: string;
}

export interface WhatsAppProof {
  id: string;
  img: string;
  alt: string;
  badge: string;
  caption: string;
  customer: string;
}

export interface OrderStep {
  num: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_URL = 'https://77-bakery.vercel.app';

export const BAKERY_INFO = {
  name: '77 Bakery',
  tagline: 'Roti Fresh Tiap Pagi dari Rambipuji',
  district: 'Rambipuji, Jember',
  fullAddress: 'Kecamatan Rambipuji, Kabupaten Jember, Jawa Timur',
  whatsappNumber: '6285230563126',
  whatsappDisplay: '085230563126',
  defaultMessage: 'Halo 77 Bakery, saya mau pesan roti',
  logo: '/assets/logo-77-bakery.webp',
  heroPhoto: '/assets/hero-roti-o.jpg',
  heroPhotoAlt: 'Roti O 77 Bakery baru keluar dari loyang',
  stickerDonat: '/assets/sticker-donat.webp',
  stickerAbon: '/assets/sticker-abon.webp',
  stickerFooter: '/assets/sticker-footer.webp',
  footerGiant: '/assets/donat-gula.jpg',
  ovenVideo: '/assets/oven-dapur.mp4',
  ovenPoster: '/assets/oven-poster.jpg',
  kitchenPhoto: '/assets/roti-sobek-wijen.jpg',
  bolenBoxPhoto: '/assets/bolen-coklat-box.jpg',
  bolenBoxAlt: 'Bolen Coklat Meses 77 Bakery tersusun rapi di dalam dus siap kirim',
  testimonialPhoto: '/assets/testimoni-roll-abon.jpg',
} as const;

export function buildWaLink(customText?: string): string {
  const text = customText ?? BAKERY_INFO.defaultMessage;
  return `https://wa.me/${BAKERY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMenuWaLink(itemName: string): string {
  return buildWaLink(`Halo 77 Bakery, saya mau pesan ${itemName}`);
}

export const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#dapur', label: 'Dapur Kami' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#cara-order', label: 'Cara Order' },
] as const;

export const HERO_PILLS = [
  {
    id: 'fresh',
    label: 'Fresh tiap pagi',
    thumb: '/assets/bolen-coklat-loyang.jpg',
    alt: 'Bolen Coklat Meses fresh dari loyang',
    variant: 'p1',
  },
  {
    id: 'cod',
    label: 'Bisa COD Rambipuji',
    thumb: '/assets/roti-pizza-sosis.jpg',
    alt: 'Roti Pizza Sosis 77 Bakery',
    variant: 'p2',
  },
  {
    id: 'price',
    label: 'Mulai Rp5.000 aja',
    thumb: '/assets/donat-gula.jpg',
    alt: 'Donat Gula 77 Bakery',
    variant: 'p3',
  },
] as const;

export const MOOD_FLOATING_IMAGES = [
  {
    src: '/assets/donat-gula.jpg',
    alt: 'Donat gula 77 Bakery',
    label: 'Donat Gula',
    className: 'mood-medallion mi1',
  },
  {
    src: '/assets/roll-abon.jpg',
    alt: 'Roll abon 77 Bakery',
    label: 'Roll Abon',
    className: 'mood-medallion mi2',
  },
  {
    src: '/assets/bolen-coklat-loyang.jpg',
    alt: 'Bolen coklat meses 77 Bakery',
    label: 'Bolen Coklat',
    className: 'mood-medallion mi3',
  },
  {
    src: '/assets/roti-pizza-sosis.jpg',
    alt: 'Roti pizza sosis 77 Bakery',
    label: 'Roti Pizza',
    className: 'mood-medallion mi4',
  },
] as const;

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Menu' },
  { id: 'favorit', label: 'Favorit Pelanggan' },
  { id: 'manis', label: 'Varian Manis' },
  { id: 'gurih', label: 'Varian Gurih' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'roti-o',
    name: 'Roti O',
    moodLabel: 'Roti O Kopi',
    category: 'manis',
    img: '/assets/roti-o-kopi.jpg',
    alt: 'Roti O topping kopi 77 Bakery baru keluar dari loyang',
    desc: 'Topping kopi yang wangi dengan isi gurih lembut di dalamnya. Paling nikmat disantap selagi hangat.',
    price: 'Rp5.000',
    priceNumeric: 5000,
    badge: 'Mulai Rp5.000',
    isHot: true,
  },
  {
    id: 'bolen-coklat-meses',
    name: 'Bolen Coklat Meses',
    moodLabel: 'Bolen Coklat Meses',
    category: 'manis',
    img: '/assets/bolen-coklat-loyang.jpg',
    alt: 'Bolen coklat meses 77 Bakery panggang keemasan di loyang',
    desc: 'Kulit pastry berlapis yang merpel renyah, isian coklat padat di setiap gigitan, dengan taburan meses melimpah.',
    price: null,
    badge: 'Best Seller',
    isHot: true,
    isMagentaBadge: true,
  },
  {
    id: 'roll-abon',
    name: 'Roll Abon',
    moodLabel: 'Roll Abon Gurih',
    category: 'gurih',
    img: '/assets/roll-abon.jpg',
    alt: 'Roll abon 77 Bakery dengan taburan abon gurih melimpah',
    desc: 'Roti lembut gulung isi abon gurih yang kerasa banget. Menu andalan yang sampai dipuji guru di sekolah.',
    price: null,
    badge: 'Favorit Pelanggan',
    isHot: true,
    isMagentaBadge: true,
  },
  {
    id: 'roti-pizza-sosis',
    name: 'Roti Pizza Sosis',
    moodLabel: 'Roti Pizza Sosis',
    category: 'gurih',
    img: '/assets/roti-pizza-sosis.jpg',
    alt: 'Roti pizza sosis panggang dengan saus dan taburan oregano 77 Bakery',
    desc: 'Roti empuk panggang dengan topping sosis, saus gurih, dan taburan oregano harum. Cocok untuk camilan dan snackbox.',
    price: null,
    badge: 'Baru Difoto',
  },
  {
    id: 'roti-isian-coklat',
    name: 'Roti Isian Coklat',
    moodLabel: 'Roti Isian Coklat',
    category: 'manis',
    img: '/assets/roti-isian-coklat.jpg',
    alt: 'Roti lembut isian coklat 77 Bakery',
    desc: 'Roti rumahan lembut dengan isian coklat manis yang pas. Praktis dan jadi favorit untuk bekal anak sekolah.',
    price: 'Rp5.000',
    priceNumeric: 5000,
    badge: 'Mulai Rp5.000',
  },
  {
    id: 'donat-gula',
    name: 'Donat Gula',
    moodLabel: 'Donat Gula Halus',
    category: 'manis',
    img: '/assets/donat-gula.jpg',
    alt: 'Donat empuk tabur gula halus 77 Bakery',
    desc: 'Donat rumahan empuk dengan taburan gula halus. Manisnya pas, ringan, dan tidak bikin enek.',
    price: null,
  },
  {
    id: 'roti-sobek-wijen',
    name: 'Roti Sobek Wijen',
    moodLabel: 'Roti Sobek Wijen',
    category: 'manis',
    img: '/assets/roti-sobek-wijen.jpg',
    alt: 'Roti sobek tabur wijen 77 Bakery dalam kemasan siap saji',
    desc: 'Roti sobek empuk wangi tabur wijen, pas untuk dibagi-bagi bareng keluarga di rumah atau suguhan tamu.',
    price: null,
  },
];

export const WEEKLY_PICKS: WeeklyPick[] = [
  {
    id: 'arc0',
    name: 'Roti O',
    label: 'Roti O Kopi',
    img: '/assets/roti-o-kopi.jpg',
    alt: 'Roti O topping kopi 77 Bakery',
    ringColor: '#F6B8E6',
    note: 'Topping kopi harum, isi gurih hangat, cuma Rp5.000.',
  },
  {
    id: 'arc1',
    name: 'Bolen Coklat Meses',
    label: 'Bolen Coklat',
    img: '/assets/bolen-coklat-loyang.jpg',
    alt: 'Bolen Coklat Meses 77 Bakery baru matang',
    ringColor: '#FF8BC6',
    note: 'Kulit merpel berlapis, isian coklat full di setiap gigitan.',
  },
  {
    id: 'arc2',
    name: 'Roll Abon',
    label: 'Roll Abon',
    img: '/assets/roll-abon.jpg',
    alt: 'Roll Abon gurih 77 Bakery',
    ringColor: '#FFC43D',
    note: 'Roti lembut, gurih abonnya nendang, favorit pelanggan.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-bolen-isian',
    quote: '“Pancen muantul mbk, isian full di setiap gigitan.”',
    author: 'Pelanggan Bolen 77 Bakery',
    context: 'Chat WhatsApp & foto gigitan asli',
    productTag: 'Bolen Coklat',
  },
  {
    id: 't-bolen-merpel',
    quote: '“Wenakk boleneee. Doyann kabehh enkk, merpellll, tibakno enak!”',
    author: 'Pelanggan 77 Bakery, Rambipuji',
    context: 'Chat WhatsApp pelanggan · 28 Nov 2026',
    productTag: 'Bolen Coklat',
  },
  {
    id: 't-order-180',
    quote: '“Untuk pesanannya 180 ternyata.” Dipercaya untuk pesanan acara jumlah besar langsung dari dapur kami.',
    author: 'Pelanggan Pesanan Acara, Rambipuji',
    context: 'Bukti chat pesanan 180 pcs via WhatsApp',
    productTag: 'Order 180 Pcs',
  },
  {
    id: 't-roll-abon',
    quote: '“Gurune anakku muni enaakkk. Gurunya suka banget sama roll abon. Rotine wes ludes, gak enek sisa!”',
    author: 'Pelanggan 77 Bakery, Rambipuji',
    context: 'Testimoni pelanggan via WhatsApp',
    productTag: 'Roll Abon',
  },
];

export const WHATSAPP_PROOFS: WhatsAppProof[] = [
  {
    id: 'wa-bolen-isian',
    img: '/assets/testimoni-wa-bolen-isian.jpg',
    alt: 'Bukti chat WhatsApp pelanggan mengirim foto gigitan Bolen 77 Bakery dengan komentar isian full di setiap gigitan',
    badge: 'Foto Gigitan Asli',
    caption: '“Pancen muantul mbk, isian full disetiap gigitan.”',
    customer: 'Pelanggan Bolen · Identitas Disamarkan',
  },
  {
    id: 'wa-bolen-merpel',
    img: '/assets/testimoni-wa-bolen-merpel.jpg',
    alt: 'Bukti chat WhatsApp pelanggan memuji Bolen 77 Bakery enak dan merpel',
    badge: 'Testimoni Asli',
    caption: '“Wenakk boleneee. Doyann kabehh enkk, merpellll!”',
    customer: 'Pelanggan Bolen · 28 Nov 2026',
  },
  {
    id: 'wa-order-180',
    img: '/assets/testimoni-wa-order-180.jpg',
    alt: 'Bukti chat WhatsApp pesanan 180 pcs roti dari pelanggan acara ke 77 Bakery',
    badge: 'Pesanan 180 Pcs',
    caption: 'Dipercaya pelanggan untuk pesanan 180 pcs roti acara.',
    customer: 'Pelanggan Acara · Identitas Disamarkan',
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    num: '1',
    title: 'Pilih Menu & Chat WA',
    desc: 'Klik tombol pesan pada roti pilihanmu, atau chat langsung ke 085230563126 untuk tanya menu harian maupun paket acara.',
  },
  {
    num: '2',
    title: 'Dipanggang Fresh',
    desc: 'Pesananmu kami panggang sesuai antrean. Pre-order hari ini supaya besok pagi roti datang dalam kondisi hangat dan fresh.',
  },
  {
    num: '3',
    title: 'Ambil atau COD',
    desc: 'Bisa ambil langsung di Rambipuji atau pilih bayar di tempat (COD) saat pesanan sampai di rumahmu.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-cara-pesan',
    question: 'Bagaimana cara pesan roti di 77 Bakery?',
    answer:
      'Klik tombol pesan pada menu pilihan atau chat langsung ke WhatsApp 085230563126. Pesanan dibuat fresh dengan sistem pre-order hari ini, ready besok pagi.',
  },
  {
    id: 'faq-cod',
    question: 'Apakah 77 Bakery melayani COD di Rambipuji, Jember?',
    answer:
      'Ya, pesanan bisa diambil langsung di Kecamatan Rambipuji atau bayar di tempat (COD) saat roti sampai untuk area Rambipuji dan sekitarnya.',
  },
  {
    id: 'faq-harga',
    question: 'Berapa harga roti di 77 Bakery?',
    answer:
      'Harga mulai Rp5.000 untuk Roti O dan Roti Isian Coklat. Untuk harga Roll Abon, Bolen Coklat Meses, Roti Pizza Sosis, Donat Gula, Roti Sobek Wijen, dan Chiffon Cake bisa ditanyakan langsung via WhatsApp 085230563126.',
  },
  {
    id: 'faq-snackbox',
    question: 'Apakah menerima pesanan jumlah banyak untuk acara atau snackbox?',
    answer:
      'Bisa banget. Kami melayani pesanan jumlah besar seperti pengajian, arisan, rapat, hingga acara keluarga (termasuk pesanan 100 sampai 180+ pcs). Sebaiknya hubungi WhatsApp lebih awal agar jadwal panggangnya aman.',
  },
];
