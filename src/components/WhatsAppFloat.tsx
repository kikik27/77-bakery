import { buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={buildWaLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan roti 77 Bakery via WhatsApp"
    >
      <WhatsAppIcon />
      <span>Pesan Roti</span>
    </a>
  );
}
