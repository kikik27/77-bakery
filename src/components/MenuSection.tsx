import { useState } from 'react';
import {
  BAKERY_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  buildMenuWaLink,
  buildWaLink,
} from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('semua');

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (activeCategory === 'semua') return true;
    if (activeCategory === 'favorit') return Boolean(item.isHot);
    return item.category === activeCategory;
  });

  return (
    <section className="menu" id="menu" aria-labelledby="menu-heading">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Katalog Resmi Dapur 77 Bakery</p>
            <h2 id="menu-heading">
              Menu yang Kami
              <br />
              Panggang <em>Tiap Hari</em>
            </h2>
          </div>
          <p className="sec-desc">
            Semua foto di sini asli dari dapur kami di Rambipuji, bukan foto stok. Untuk menu bertanda tanya harga, chat langsung lewat WhatsApp agar kami infokan daftar harga terbaru.
          </p>
        </div>

        <div className="menu-filters" role="tablist" aria-label="Filter kategori menu">
          {MENU_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'semua'
                ? MENU_ITEMS.length
                : cat.id === 'favorit'
                  ? MENU_ITEMS.filter((i) => i.isHot).length
                  : MENU_ITEMS.filter((i) => i.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={
                  activeCategory === cat.id ? 'filter-pill active' : 'filter-pill'
                }
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid" id="grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="card">
              <div className="ph">
                <img
                  src={item.img}
                  alt={item.alt}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                />
                {item.badge && (
                  <span className={`badge${item.isMagentaBadge ? ' mag' : ''}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="bd">
                <div className="card-meta">
                  <span className="cat-chip">
                    {item.category === 'gurih' ? 'Gurih' : 'Manis'}
                  </span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="row">
                  {item.price ? (
                    <span className="price">{item.price}</span>
                  ) : (
                    <span className="price ask">Tanya harga di WA</span>
                  )}
                  <a
                    className="order"
                    href={buildMenuWaLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pesan ${item.name} lewat WhatsApp`}
                  >
                    <WhatsAppIcon />
                    Pesan
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="also">
          <div className="also-thumb">
            <img
              src={BAKERY_INFO.bolenBoxPhoto}
              alt={BAKERY_INFO.bolenBoxAlt}
              width={220}
              height={165}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="also-body">
            <span className="also-tag">Pesanan Khusus &amp; Acara</span>
            <h3>Tersedia Juga Chiffon Cake &amp; Paket Acara (100-180+ Pcs)</h3>
            <p>
              Butuh snackbox pengajian, arisan, rapat, atau Chiffon Cake lembut? Diskusikan jumlah, campuran varian roti, dan jadwal ambil lewat WhatsApp kami.
            </p>
          </div>
          <a
            className="btn white"
            href={buildWaLink(
              'Halo 77 Bakery, saya mau tanya Chiffon Cake dan pesanan acara / snackbox'
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Tanya di WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
