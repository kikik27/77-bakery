import { useEffect, useState } from 'react';
import {
  BAKERY_INFO,
  TESTIMONIALS,
  WHATSAPP_PROOFS,
  WhatsAppProof,
} from '../data/bakery';
import { BreadDoodle, CheckBadgeIcon } from './BakeryIcons';

export function TestimonialsSection() {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [lightboxProof, setLightboxProof] = useState<WhatsAppProof | null>(null);

  useEffect(() => {
    if (!lightboxProof) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProof(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxProof]);

  const activeQuote = TESTIMONIALS[activeQuoteIndex];

  return (
    <section className="testi" id="testimoni" aria-labelledby="testimoni-heading">
      <div className="wrap testi-wrap">
        <div className="testi-head">
          <div>
            <p className="eyebrow amber">Testimoni Pelanggan Asli</p>
            <h2 id="testimoni-heading">
              Disukai Pelanggan,
              <br />
              Dari Camilan Sampai Acara
            </h2>
          </div>
          <BreadDoodle />
        </div>

        <div className="testi-featured">
          <div className="testi-box-frame">
            <img
              src={BAKERY_INFO.bolenBoxPhoto}
              alt={BAKERY_INFO.bolenBoxAlt}
              width={520}
              height={420}
              loading="lazy"
              decoding="async"
            />
            <span className="testi-box-cap">Bolen Coklat dalam Dus · 77 Bakery</span>
          </div>

          <div className="testi-quote-panel">
            <blockquote className="featured-quote">
              <span className="quote-tag">
                <CheckBadgeIcon /> {activeQuote.productTag}
              </span>
              <p>{activeQuote.quote}</p>
              <footer>
                <strong>{activeQuote.author}</strong>
                <span>{activeQuote.context}</span>
              </footer>
            </blockquote>

            <div className="quote-tabs" role="tablist" aria-label="Pilih ulasan pelanggan">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeQuoteIndex}
                  className={idx === activeQuoteIndex ? 'quote-tab active' : 'quote-tab'}
                  onClick={() => setActiveQuoteIndex(idx)}
                >
                  <span className="qt-tag">{item.productTag}</span>
                  <span className="qt-text">{item.quote}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="wa-proof-block">
          <div className="wa-proof-head">
            <div>
              <h3>Bukti Chat Asli Pelanggan (WhatsApp)</h3>
              <p>
                Tangkapan layar langsung dari pelanggan kami. Nama, foto profil, dan chat pribadi sengaja disamarkan demi menjaga privasi pelanggan.
              </p>
            </div>
            <span className="wa-proof-hint">Klik kartu untuk perbesar</span>
          </div>

          <div className="wa-proof-grid">
            {WHATSAPP_PROOFS.map((proof) => (
              <button
                key={proof.id}
                type="button"
                className="wa-proof-card"
                onClick={() => setLightboxProof(proof)}
                aria-label={`Perbesar bukti WhatsApp: ${proof.badge}`}
              >
                <div className="wa-proof-shot">
                  <img
                    src={proof.img}
                    alt={proof.alt}
                    width={420}
                    height={520}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="wa-proof-badge">{proof.badge}</span>
                </div>
                <div className="wa-proof-info">
                  <p>{proof.caption}</p>
                  <span>{proof.customer}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxProof && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Bukti WhatsApp: ${lightboxProof.badge}`}
          onClick={() => setLightboxProof(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <div>
                <strong>{lightboxProof.badge}</strong>
                <span>{lightboxProof.customer}</span>
              </div>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Tutup pratinjau bukti chat"
                onClick={() => setLightboxProof(null)}
              >
                Tutup
              </button>
            </div>
            <div className="lightbox-img-wrap">
              <img src={lightboxProof.img} alt={lightboxProof.alt} />
            </div>
            <p className="lightbox-caption">{lightboxProof.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
