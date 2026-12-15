export interface MenuItem {
  id: string;
  name: string;
  moodLabel: string;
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
  scallopClass: 'sc1' | 'sc2' | 'sc3';
  note: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
}

export interface OrderStep {
  num: string;
  title: string;
  desc: string;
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
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#cara-order', label: 'Cara Order' },
] as const;

export const MOOD_FLOATING_IMAGES = [
  { src: '/assets/donat-gula.jpg', alt: 'Donat gula 77 Bakery', className: 'mood-img mi1' },
  { src: '/assets/roll-abon.jpg', alt: 'Roll abon 77 Bakery', className: 'mood-img mi2' },
  { src: '/assets/bolen-coklat-meses.jpg', alt: 'Bolen coklat meses 77 Bakery', className: 'mood-img mi3' },
  { src: '/assets/roti-isian-coklat.jpg', alt: 'Roti isian coklat 77 Bakery', className: 'mood-img mi4' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'roti-o',
    name: 'Roti O',
    moodLabel: 'Roti O Kopi',
    img: '/assets/roti-o-kopi.jpg',
    alt: 'Roti O topping kopi 77 Bakery',
    desc: 'Topping kopi yang wangi, isi gurih di dalamnya. Paling enak dimakan pas masih hangat.',
    price: 'Rp5.000',
    priceNumeric: 5000,
    badge: '5 ribu aja',
  },
  {
    id: 'roti-isian-coklat',
    name: 'Roti Isian Coklat',
    moodLabel: 'Isian Coklat',
    img: '/assets/roti-isian-coklat.jpg',
    alt: 'Roti isian coklat 77 Bakery',
    desc: 'Roti lembut dengan isian coklat. Favorit buat bekal anak sekolah.',
    price: 'Rp5.000',
    priceNumeric: 5000,
    badge: '5 ribu aja',
  },
  {
    id: 'roll-abon',
    name: 'Roll Abon',
    moodLabel: 'Roll Abon',
    img: '/assets/roll-abon.jpg',
    alt: 'Roll abon 77 Bakery',
    desc: 'Gurih abonnya kerasa, rotinya lembut. Yang ini sampai dipuji guru di sekolah.',
    price: null,
    badge: 'Favorit pelanggan',
    isHot: true,
    isMagentaBadge: true,
  },
  {
    id: 'donat-gula',
    name: 'Donat Gula',
    moodLabel: 'Donat Gula',
    img: '/assets/donat-gula.jpg',
    alt: 'Donat gula 77 Bakery',
    desc: 'Donat empuk tabur gula halus. Manisnya pas, nggak bikin enek.',
    price: null,
  },
  {
    id: 'bolen-coklat-meses',
    name: 'Bolen Coklat Meses',
    moodLabel: 'Bolen Coklat',
    img: '/assets/bolen-coklat-meses.jpg',
    alt: 'Bolen coklat meses 77 Bakery',
    desc: 'Kulit bolen berlapis, isi coklat, taburan meses di atasnya.',
    price: null,
  },
  {
    id: 'roti-sobek-wijen',
    name: 'Roti Sobek Wijen',
    moodLabel: 'Sobek Wijen',
    img: '/assets/roti-sobek-wijen.jpg',
    alt: 'Roti sobek wijen 77 Bakery',
    desc: 'Roti sobek tabur wijen, enak buat dibagi-bagi bareng keluarga.',
    price: null,
  },
];

export const WEEKLY_PICKS: WeeklyPick[] = [
  {
    id: 'arc0',
    name: 'Roti O',
    label: 'Roti O Kopi',
    img: '/assets/roti-o-kopi.jpg',
    alt: 'Roti O 77 Bakery',
    scallopClass: 'sc1',
    note: 'Topping kopi, isi gurih, cuma Rp5.000.',
  },
  {
    id: 'arc1',
    name: 'Roll Abon',
    label: 'Roll Abon',
    img: '/assets/roll-abon.jpg',
    alt: 'Roll abon 77 Bakery',
    scallopClass: 'sc2',
    note: 'Favorit pelanggan, gurihnya nendang.',
  },
  {
    id: 'arc2',
    name: 'Donat Gula',
    label: 'Donat Gula',
    img: '/assets/donat-gula.jpg',
    alt: 'Donat gula 77 Bakery',
    scallopClass: 'sc3',
    note: 'Empuk, manisnya pas, tabur gula halus.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: '“Rotine wes ludes, gak enek sisa. Enaaakkk!”',
    author: 'Pelanggan 77 Bakery, lewat chat WhatsApp',
  },
  {
    id: 't2',
    quote: '“Gurune anakku muni enaakkk. Gurunya suka banget sama roll abon.”',
    author: 'Pelanggan 77 Bakery, lewat chat WhatsApp',
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    num: '1',
    title: 'Chat WhatsApp',
    desc: 'Klik tombol pesan di menu pilihanmu, atau chat langsung ke 085230563126.',
  },
  {
    num: '2',
    title: 'Kami Panggang',
    desc: 'Pesananmu kami buat fresh. Pre-order hari ini, ready besok pagi.',
  },
  {
    num: '3',
    title: 'Ambil atau COD',
    desc: 'Ambil di Rambipuji atau bayar di tempat pas rotinya sampai.',
  },
];
