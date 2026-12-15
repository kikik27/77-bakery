import { MENU_ITEMS, MOOD_FLOATING_IMAGES, buildMenuWaLink } from '../data/bakery';

export function MoodSection() {
  return (
    <section className="mood" aria-labelledby="mood-heading">
      <div className="mood-watermarks" aria-hidden="true">
        <span>77 bakery</span>
        <span>77 bakery</span>
        <span>77 bakery</span>
        <span>77 bakery</span>
      </div>

      {MOOD_FLOATING_IMAGES.map((img) => (
        <figure key={img.className} className={img.className}>
          <img
            src={img.src}
            alt={img.alt}
            width={156}
            height={156}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{img.label}</figcaption>
        </figure>
      ))}

      <div className="wrap mood-inner">
        <p className="eyebrow">Pilihan Rasa Harian</p>
        <h2 id="mood-heading">Rasa buat Setiap Mood</h2>
        <div className="mood-list">
          {MENU_ITEMS.map((item) => (
            <a
              key={item.id}
              className={item.id === 'bolen-coklat-meses' ? 'hot' : undefined}
              href={buildMenuWaLink(item.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{item.moodLabel}</span>
              {item.id === 'bolen-coklat-meses' && (
                <em className="tag">Paling dicari</em>
              )}
            </a>
          ))}
        </div>
        <p className="mood-sub">
          Klik nama rotinya untuk langsung pesan lewat WhatsApp.
        </p>
      </div>
    </section>
  );
}
