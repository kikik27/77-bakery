import { WEEKLY_PICKS, buildMenuWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WeeklyTrioSection() {
  return (
    <section className="band" aria-labelledby="minggu-ini-heading">
      <div className="wrap">
        <h2 id="minggu-ini-heading">Menu Minggu Ini</h2>
        <p className="sub">Tiga yang paling sering dicari pelanggan kami.</p>
        <div className="trio" id="trio">
          {WEEKLY_PICKS.map((pick) => (
            <div key={pick.id} className="loop">
              <svg className="arc" viewBox="0 0 220 92" aria-hidden="true">
                <defs>
                  <path id={pick.id} d="M 20 82 A 95 95 0 0 1 200 82" />
                </defs>
                <text>
                  <textPath href={`#${pick.id}`} startOffset="50%" textAnchor="middle">
                    {pick.label}
                  </textPath>
                </text>
              </svg>
              <div className={`scallop ${pick.scallopClass}`}>
                <img
                  src={pick.img}
                  alt={pick.alt}
                  width={280}
                  height={280}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p>{pick.note}</p>
              <a
                className="order"
                href={buildMenuWaLink(pick.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Pesan {pick.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
