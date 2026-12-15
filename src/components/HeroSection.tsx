import { BAKERY_INFO, HERO_PILLS, buildWaLink } from '../data/bakery';
import { CheckBadgeIcon } from './BakeryIcons';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <header className="hero" id="atas">
      <div className="hero-waves" aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <div className="hero-pills" aria-label="Keunggulan utama 77 Bakery">
            {HERO_PILLS.map((pill) => (
              <div key={pill.id} className={`hero-pill ${pill.variant}`}>
                <img
                  src={pill.thumb}
                  alt={pill.alt}
                  width={42}
                  height={42}
                  decoding="async"
                />
                <span>{pill.label}</span>
              </div>
            ))}
          </div>

          <h1>
            NGEROTI
            <br />
            <span className="alt">DULU,</span> YUK!
          </h1>

          <p className="lead">
            Bakery rumahan dari <strong>Rambipuji, Kabupaten Jember</strong>. Roti dipanggang sesuai pesanan, ready tiap pagi, bisa ambil di tempat atau COD.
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
            <a className="btn-ghost" href="#menu">
              Lihat 7 Menu Asli
            </a>
          </div>

          <div className="hero-trust" aria-label="Ringkasan layanan">
            <span>
              <CheckBadgeIcon /> Pre-order hari ini, ready besok pagi
            </span>
            <span>
              <CheckBadgeIcon /> Terima pesanan acara hingga 180+ pcs
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <a className="hero-starburst" href="#menu" aria-label="Lihat menu mulai 5 ribu">
            <span>Mulai</span>
            <strong>Rp5.000</strong>
          </a>

          <div className="hero-photo-frame">
            <img
              src={BAKERY_INFO.heroPhoto}
              alt={BAKERY_INFO.heroPhotoAlt}
              width={560}
              height={560}
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-photo-chip">
              <strong>Roti O Kopi</strong>
              <span>Fresh dari loyang</span>
            </div>
          </div>

          <div className="hero-mini hm-top" aria-hidden="true">
            <img
              src="/assets/bolen-coklat-box.jpg"
              alt=""
              width={136}
              height={136}
              decoding="async"
            />
          </div>
          <div className="hero-mini hm-bottom" aria-hidden="true">
            <img
              src="/assets/roti-pizza-sosis.jpg"
              alt=""
              width={126}
              height={126}
              decoding="async"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
