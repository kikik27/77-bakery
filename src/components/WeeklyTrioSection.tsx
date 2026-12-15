import { WEEKLY_PICKS, buildMenuWaLink } from '../data/bakery';
import { ScallopRing } from './BakeryIcons';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WeeklyTrioSection() {
  return (
    <section className="band" aria-labelledby="minggu-ini-heading">
      <div className="wrap">
        <p className="eyebrow light">Favorit Minggu Ini</p>
        <h2 id="minggu-ini-heading">Tiga yang Paling Sering Dicari</h2>
        <p className="sub">
          Pilihan andalan pelanggan 77 Bakery buat teman ngopi, bekal anak, sampai acara keluarga.
        </p>

        <div className="trio" id="trio">
          {WEEKLY_PICKS.map((pick) => (
            <div key={pick.id} className="loop">
              <svg className="arc" viewBox="0 0 220 98" aria-hidden="true">
                <defs>
                  <path id={pick.id} d="M 20 90 A 92 92 0 0 1 200 90" />
                </defs>
                <text>
                  <textPath href={`#${pick.id}`} startOffset="50%" textAnchor="middle">
                    {pick.label}
                  </textPath>
                </text>
              </svg>

              <div className="scallop-wrap">
                <ScallopRing color={pick.ringColor} />
                <div className="scallop-photo">
                  <img
                    src={pick.img}
                    alt={pick.alt}
                    width={240}
                    height={240}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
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
