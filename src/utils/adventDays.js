const DAY_WORDS = [
  'Gratitud',
  'Alegría',
  'Magia',
  'Confianza',
  'Brillo',
  'Perseverancia',
  'Amistad',
  'Hogar',
  'Felicidad',
  'Creatividad',
  'Dulzura',
  'Paciencia',
  'Ternura',
  'Valentía',
  'Protección',
  'Equilibrio',
  'Esperanza',
  'Paz',
  'Sueños',
  'Ilusión',
  'Encanto',
  'Armonía',
  'Bendición',
  'Amor',
];

const DOOR_TONES = ['blush', 'barbie', 'cream', 'berry'];

export const ADVENT_DAYS = Array.from({ length: 24 }, (_, index) => {
  const day = index + 1;
  return {
    day,
    label: DAY_WORDS[index],
    tone: DOOR_TONES[index % DOOR_TONES.length],
  };
});

/**
 * Returns true if the given December day (1-24) is unlocked as of referenceDate.
 * Admin users can open any day without date restrictions.
 */
export function isDayUnlocked(day, referenceDate = new Date(), isAdmin = false) {
  if (isAdmin) {
    return day >= 1 && day <= 24;
  }

  const month = referenceDate.getMonth();
  const currentDay = referenceDate.getDate();

  // Month 11 = December. Before December nothing is unlocked.
  if (month !== 11) {
    return false;
  }

  return day >= 1 && day <= Math.min(currentDay, 24);
}
