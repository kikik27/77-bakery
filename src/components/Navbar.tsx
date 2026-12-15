import { BAKERY_INFO, NAV_LINKS, buildWaLink } from '../data/bakery';

export function Navbar() {
  return (
    <nav className="site-nav" aria-label="Navigasi utama">
      <div className="wrap nav-in">
        <a className="logo" href="#atas" aria-label="77 Bakery Rambipuji, Jember">
          <img
            src={BAKERY_INFO.logo}
            alt="Logo 77 Bakery"
            width={56}
            height={56}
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
        <a
          className="nav-cta"
          href={buildWaLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pesan via WhatsApp
        </a>
      </div>
    </nav>
  );
}
