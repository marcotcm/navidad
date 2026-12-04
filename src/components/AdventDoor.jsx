import { AdventIcon } from './AdventIcon';

/**
 * Single animated Advent Calendar door tile (days 1-24).
 */
export function AdventDoor({
  day,
  label,
  tone,
  isOpened,
  isLocked,
  isAnimating,
  isShaking,
  onSelect,
}) {
  const tileClasses = [
    'advent-door-slot',
    `tone-${tone}`,
    isOpened ? 'is-opened' : '',
    isAnimating ? 'is-opening' : '',
    isLocked ? 'is-locked' : 'is-available',
    isShaking ? 'is-shaking' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={tileClasses}
      onClick={() => onSelect(day)}
      aria-label={
        isLocked
          ? `Día ${day} de diciembre, bloqueado hasta su fecha`
          : isOpened
            ? `Día ${day} de diciembre, ya abierto`
            : `Abrir día ${day} de diciembre`
      }
    >
      {/* Interior revealed behind the swinging door */}
      <span className="door-interior">
        <span className="door-interior-sparkle" aria-hidden="true">✨</span>
        <span className="door-interior-day">Día {day}</span>
        <span className="door-interior-tag">Abierto</span>
      </span>

      {/* Front hinged door panel */}
      <span className="door-front">
        <span className="door-top-row">
          <span className="door-number">{day}</span>
          {isLocked ? (
            <span className="door-badge door-badge-lock" aria-hidden="true">🔒</span>
          ) : !isOpened ? (
            <span className="door-badge door-badge-spark" aria-hidden="true">★</span>
          ) : null}
        </span>

        <span className="door-illustration">
          <AdventIcon day={day} />
        </span>

        <span className="door-word">{label}</span>
      </span>
    </button>
  );
}
