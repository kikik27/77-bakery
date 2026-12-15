export function OvenIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="4" y="7" width="28" height="23" rx="5" stroke="currentColor" strokeWidth="2.4" />
      <path d="M4 13.5h28" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="10.5" cy="10.2" r="1.4" fill="currentColor" />
      <circle cx="15.5" cy="10.2" r="1.4" fill="currentColor" />
      <rect x="9" y="17.5" width="18" height="8.5" rx="2.2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M13 21.8c1.4-1.6 2.8-1.6 4.2 0 1.4 1.6 2.8 1.6 4.2 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SunriseIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 6v4M8.8 10.5l2.8 2.8M27.2 10.5l-2.8 2.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M11 23a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5 23h26M8.5 27.5h19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function CodBoxIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M5.5 13.5 18 7l12.5 6.5v11.5L18 31 5.5 25V13.5Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M5.5 13.5 18 19.5l12.5-6M18 19.5V31" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11.8 10.2 24 16.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckBadgeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.4 10.2 8.8 12.6 13.8 7.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScallopRing({ color }: { color: string }) {
  return (
    <svg className="scallop-ring" viewBox="0 0 260 260" fill="none" aria-hidden="true">
      <path
        d="M130 12c12 0 18 12 29 15 11 3 23-4 33 2 10 6 9 20 17 28 8 8 22 7 28 17 6 10-1 22 2 33 3 11 15 17 15 29 0 12-12 18-15 29-3 11 4 23-2 33-6 10-20 9-28 17-8 8-7 22-17 28-10 6-22-1-33 2-11 3-17 15-29 15-12 0-18-12-29-15-11-3-23 4-33-2-10-6-9-20-17-28-8-8-22-7-28-17-6-10 1-22-2-33-3-11-15-17-15-29 0-12 12-18 15-29 3-11-4-23 2-33 6-10 20-9 28-17 8-8 7-22 17-28 10-6 22 1 33-2 11-3 17-15 29-15Z"
        stroke={color}
        strokeWidth="7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BreadDoodle() {
  return (
    <svg className="doodle-bun" viewBox="0 0 110 92" fill="none" aria-hidden="true">
      <path
        d="M16 58c0-22 17-40 39-40s39 18 39 40c0 12-9 20-21 20H37c-12 0-21-8-21-20Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M35 28c2 8 6 14 13 17M53 20c1 9 5 15 11 19M71 27c-1 7-4 12-9 15" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="44" cy="56" r="2.4" fill="currentColor" />
      <circle cx="66" cy="56" r="2.4" fill="currentColor" />
      <path d="M51 60c2.2 2.4 5.8 2.4 8 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
