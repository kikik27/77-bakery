import { BAKERY_INFO, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <header className="hero" id="atas">
      <div className="wrap hero-in">
        <div>
          <div className="pills" aria-label="Keunggulan utama 77 Bakery">
            <span className="pill p1">Fresh tiap pagi</span>
            <span className="pill p2">Bisa COD</span>
            <span className="pill p3">Mulai 5 ribu aja</span>
          </div>
          <h1>
            NGEROTI
            <br />
            <span className="alt">DULU,</span>
            <br />
            YUK!
          </h1>
          <p className="lead">
            Roti rumahan dari Rambipuji, Kabupaten Jember. Dipanggang sesuai pesanan, ready tiap pagi, tinggal chat WhatsApp terus tunggu rotinya datang.
          </p>
          <div className="hero-cta">
            <a
              className="btn"
              href={buildWaLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Pesan Sekarang
            </a>
            <span className="hero-note">
              Pre-order hari ini,
              <br />
              ready besok pagi
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="sticker st-donat"
            src={BAKERY_INFO.stickerDonat}
            alt=""
            aria-hidden="true"
            width={150}
            height={150}
            decoding="async"
          />
          <div className="hero-photo">
            <img
              src={BAKERY_INFO.heroPhoto}
              alt={BAKERY_INFO.heroPhotoAlt}
              width={560}
              height={560}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <img
            className="sticker st-abon"
            src={BAKERY_INFO.stickerAbon}
            alt=""
            aria-hidden="true"
            width={132}
            height={132}
            decoding="async"
          />
          <span className="price-tag">Roti O cuma Rp5.000</span>
        </div>
      </div>
    </header>
  );
}
