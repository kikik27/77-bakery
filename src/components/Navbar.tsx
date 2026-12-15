import { useState } from 'react';
import { BAKERY_INFO, NAV_LINKS, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="site-nav" aria-label="Navigasi utama">
      <div className="wrap nav-in">
        <a
          className="logo"
          href="#atas"
          aria-label="77 Bakery Rambipuji, Jember"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={BAKERY_INFO.logo}
            alt="Logo 77 Bakery"
            width={52}
            height={52}
            decoding="async"
          />
          <span>
            <b>{BAKERY_INFO.name}</b>
            <small>{BAKERY_INFO.district}</small>
          </span>
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a
            className="nav-cta"
            href={buildWaLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>Pesan WA</span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true" className={menuOpen ? 'bar open' : 'bar'} />
            <span aria-hidden="true" className={menuOpen ? 'bar open' : 'bar'} />
            <span aria-hidden="true" className={menuOpen ? 'bar open' : 'bar'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-nav-drawer">
          <div className="wrap mobile-drawer-in">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="btn mobile-drawer-cta"
              href={buildWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <WhatsAppIcon />
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
