import { MENU_ITEMS, MOOD_FLOATING_IMAGES, buildMenuWaLink } from '../data/bakery';

export function MoodSection() {
  return (
    <section className="mood" aria-labelledby="mood-heading">
      {MOOD_FLOATING_IMAGES.map((img) => (
        <img
          key={img.className}
          className={img.className}
          src={img.src}
          alt={img.alt}
          width={170}
          height={170}
          loading="lazy"
          decoding="async"
        />
      ))}
      <div className="wrap">
        <h2 id="mood-heading">Rasa buat Setiap Mood</h2>
        <div className="mood-list">
          {MENU_ITEMS.map((item) => (
            <a
              key={item.id}
              className={item.isHot ? 'hot' : undefined}
              href={buildMenuWaLink(item.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.moodLabel}{' '}
              {item.isHot && <span className="tag">Favorit pelanggan</span>}
            </a>
          ))}
        </div>
        <p className="mood-sub">Klik namanya, langsung nyambung ke WhatsApp. Gampang, kan?</p>
      </div>
    </section>
  );
}
