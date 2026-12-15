import { BAKERY_INFO, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="site">
      <div className="footer-confetti" aria-hidden="true" />
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <div className="foot-logo">
            <img
              src={BAKERY_INFO.logo}
              alt="Logo 77 Bakery"
              width={78}
              height={78}
              loading="lazy"
              decoding="async"
            />
            <div>
              <b>{BAKERY_INFO.name}</b>
              <small>{BAKERY_INFO.district}</small>
            </div>
          </div>
          <p>
            Bakery rumahan dari Kecamatan Rambipuji, Kabupaten Jember. Dipanggang sesuai pesanan, ready tiap pagi, bisa ambil di tempat atau COD.
          </p>
          <a
            className="foot-wa-pill"
            href={buildWaLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            WhatsApp {BAKERY_INFO.whatsappDisplay}
          </a>
        </div>

        <div>
          <h4>Menu Favorit</h4>
          <ul>
            <li>
              <a href="#menu">Roti O Kopi (Rp5.000)</a>
            </li>
            <li>
              <a href="#menu">Bolen Coklat Meses</a>
            </li>
            <li>
              <a href="#menu">Roll Abon Gurih</a>
            </li>
            <li>
              <a href="#menu">Roti Pizza Sosis</a>
            </li>
            <li>
              <a href="#menu">Donat Gula &amp; Sobek Wijen</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Informasi &amp; Layanan</h4>
          <ul>
            <li>
              <a href="#dapur">Dapur Kami</a>
            </li>
            <li>
              <a href="#testimoni">Testimoni &amp; Bukti WA</a>
            </li>
            <li>
              <a href="#cara-order">Cara Order &amp; COD</a>
            </li>
            <li>
              <a href="#faq">Pertanyaan Umum (FAQ)</a>
            </li>
            <li>
              <a
                href={buildWaLink('Halo 77 Bakery, saya mau tanya pesanan acara / snackbox')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pesanan Acara (100-180+ Pcs)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <img
        className="foot-sticker"
        src={BAKERY_INFO.stickerFooter}
        alt=""
        aria-hidden="true"
        width={210}
        height={210}
        loading="lazy"
        decoding="async"
      />
      <img
        className="foot-giant"
        src={BAKERY_INFO.footerGiant}
        alt=""
        aria-hidden="true"
        width={290}
        height={290}
        loading="lazy"
        decoding="async"
      />

      <div className="copy">
        © 2026 {BAKERY_INFO.name} · {BAKERY_INFO.fullAddress}. Pesan resmi via WhatsApp {BAKERY_INFO.whatsappDisplay}.
      </div>
    </footer>
  );
}
