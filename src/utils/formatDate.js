/**
 * Formats a Date instance into a localized Spanish date string.
 */
export function formatDate(date, locale = 'es-ES') {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
