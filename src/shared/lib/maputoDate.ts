// Sanity date fields use YYYY-MM-DD, independent of the visitor's time zone.
const formatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Maputo' });

export function maputoDate(now = new Date()) {
  return formatter.format(now);
}
