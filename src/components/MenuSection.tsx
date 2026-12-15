import { MENU_ITEMS, buildMenuWaLink, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MenuSection() {
  return (
    <section className="menu" id="menu" aria-labelledby="menu-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="menu-heading">
            Menu yang Kami
            <br />
            Panggang <em>Tiap Hari</em>
          </h2>
          <p>
            Foto-fotonya asli dari dapur kami, bukan foto stok. Yang belum ada harganya, tanya langsung di WhatsApp ya.
          </p>
        </div>

        <div className="grid" id="grid">
          {MENU_ITEMS.map((item) => (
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
          <div>
            <h3>Plus Roti Pizza &amp; Chiffon Cake</h3>
            <p>
              Dua ini juga bisa dipesan, fotonya menyusul. Tanya harga dan ketersediaannya langsung lewat WhatsApp.
            </p>
          </div>
          <a
            className="btn white"
            href={buildWaLink('Halo 77 Bakery, mau tanya Roti Pizza dan Chiffon Cake')}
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
