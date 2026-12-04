/**
 * Crisp pink holiday SVG illustrations for each advent day (1-24).
 */
export function AdventIcon({ day }) {
  const variant = ((day - 1) % 8) + 1;

  switch (variant) {
    case 1:
      // Bow / Ribbon gift
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <rect x="14" y="24" width="36" height="28" rx="5" fill="#fff0f6" stroke="#d81b78" strokeWidth="2.5" />
          <rect x="29" y="24" width="6" height="28" fill="#ff4fa3" />
          <rect x="14" y="34" width="36" height="6" fill="#ff4fa3" />
          <path d="M32 24 C22 12, 12 18, 22 24 Z" fill="#ff74b8" stroke="#d81b78" strokeWidth="2" />
          <path d="M32 24 C42 12, 52 18, 42 24 Z" fill="#ff74b8" stroke="#d81b78" strokeWidth="2" />
          <circle cx="32" cy="23" r="3.5" fill="#d81b78" />
        </svg>
      );
    case 2:
      // Christmas stocking
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <path
            d="M24 14 H42 V36 C42 46, 36 52, 24 52 C16 52, 14 45, 20 40 L24 37 Z"
            fill="#ff4fa3"
            stroke="#b81462"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="21" y="10" width="24" height="9" rx="4" fill="#ffffff" stroke="#d81b78" strokeWidth="2" />
          <circle cx="33" cy="30" r="3" fill="#ffe4f1" />
        </svg>
      );
    case 3:
      // Candy cane & heart
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <path
            d="M24 26 C24 14, 42 14, 42 26 V50"
            fill="none"
            stroke="#ffffff"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M24 26 C24 14, 42 14, 42 26 V50"
            fill="none"
            stroke="#e91e8c"
            strokeWidth="5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <path d="M22 36 C16 30, 12 38, 22 46 C32 38, 28 30, 22 36 Z" fill="#ff85c0" stroke="#b81462" strokeWidth="1.8" />
        </svg>
      );
    case 4:
      // Bell
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <path
            d="M32 14 C22 14, 18 24, 18 35 L13 44 H51 L46 35 C46 24, 42 14, 32 14 Z"
            fill="#ffd1e8"
            stroke="#c2186a"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="47" r="4" fill="#ff4fa3" />
          <circle cx="32" cy="11" r="3" fill="#ff4fa3" />
        </svg>
      );
    case 5:
      // Ornament bauble
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <line x1="32" y1="6" x2="32" y2="14" stroke="#b81462" strokeWidth="2.5" />
          <rect x="27" y="13" width="10" height="5" rx="2" fill="#f9a8d4" stroke="#b81462" strokeWidth="2" />
          <circle cx="32" cy="36" r="17" fill="#ff4fa3" stroke="#b81462" strokeWidth="2.5" />
          <path d="M17 34 Q32 42 47 34" fill="none" stroke="#fff0f6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="27" r="2.5" fill="#ffffff" />
        </svg>
      );
    case 6:
      // Wreath
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <circle cx="32" cy="34" r="16" fill="none" stroke="#ff6eb4" strokeWidth="9" />
          <circle cx="32" cy="34" r="16" fill="none" stroke="#d81b78" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="24" cy="21" r="3" fill="#ffffff" />
          <circle cx="40" cy="21" r="3" fill="#ffffff" />
          <path d="M32 18 L26 12 L32 15 L38 12 Z" fill="#e91e8c" />
        </svg>
      );
    case 7:
      // Hot cocoa mug
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <path d="M18 26 H44 V44 C44 49, 40 52, 31 52 C22 52, 18 49, 18 44 Z" fill="#fff0f6" stroke="#c2186a" strokeWidth="2.5" />
          <path d="M44 30 H49 C52 30, 52 40, 44 40" fill="none" stroke="#c2186a" strokeWidth="2.5" />
          <path d="M25 18 Q27 12 24 9" fill="none" stroke="#ff74b8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M35 18 Q37 12 34 9" fill="none" stroke="#ff74b8" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="31" cy="38" r="4" fill="#ff74b8" />
        </svg>
      );
    default:
      // Gingerbread pink house / star
      return (
        <svg viewBox="0 0 64 64" className="door-svg" aria-hidden="true">
          <polygon points="32,12 12,28 52,28" fill="#ff4fa3" stroke="#b81462" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="17" y="28" width="30" height="23" rx="3" fill="#ffe4f1" stroke="#b81462" strokeWidth="2.5" />
          <rect x="27" y="37" width="10" height="14" rx="5" fill="#ff74b8" stroke="#b81462" strokeWidth="2" />
          <circle cx="32" cy="21" r="2.5" fill="#ffffff" />
        </svg>
      );
  }
}
