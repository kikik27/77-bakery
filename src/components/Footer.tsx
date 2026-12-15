import { BAKERY_INFO } from '../data/bakery';

export function Footer() {
  return (
    <footer className="site">
      <div className="wrap foot-grid">
        <div>
          <div className="foot-logo">
            <img
              src={BAKERY_INFO.logo}
              alt="Logo 77 Bakery"
              width={92}
              height={92}
              loading="lazy"
              decoding="async"
            />
            <b>{BAKERY_INFO.name}</b>
          </div>
          <p>
            Bakery rumahan dari Kecamatan Rambipuji, Kabupaten Jember. Dipanggang sesuai pesanan, ready tiap pagi, bisa COD.
          </p>
        </div>
        <div>
          <h4>Menu</h4>
          <ul>
            <li>
              <a href="#menu">Roti O</a>
            </li>
            <li>
              <a href="#menu">Roll Abon</a>
            </li>
            <li>
              <a href="#menu">Donat Gula</a>
            </li>
            <li>
              <a href="#menu">Bolen Coklat Meses</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Pesan</h4>
          <ul>
            <li>
              <a
                href={`https://wa.me/${BAKERY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {BAKERY_INFO.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href="#cara-order">Cara Order</a>
            </li>
            <li>
              <a href="#testimoni">Testimoni</a>
            </li>
          </ul>
        </div>
      </div>

      <img
        className="foot-sticker"
        src={BAKERY_INFO.stickerFooter}
        alt=""
        aria-hidden="true"
        width={240}
        height={240}
        loading="lazy"
        decoding="async"
      />
      <img
        className="foot-giant"
        src={BAKERY_INFO.footerGiant}
        alt=""
        aria-hidden="true"
        width={340}
        height={340}
        loading="lazy"
        decoding="async"
      />

      <div className="copy">
        77 Bakery, Rambipuji, Kabupaten Jember. Pesan via WhatsApp {BAKERY_INFO.whatsappDisplay}.
      </div>
    </footer>
  );
}
