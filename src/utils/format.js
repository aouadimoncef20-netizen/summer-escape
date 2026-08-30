/**
 * Shared utility functions for formatting.
 */

/** Format a number as USD currency: $1,499 */
export function formatPrice(n) {
  if (n == null) return '';
  return `$${Number(n).toLocaleString('en-US')}`;
}

/** Format a date string to a readable format: "Aug 29, 2026" */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** Format a date range: "Aug 29 – Sep 5, 2026" */
export function formatDateRange(start, end) {
  if (!start || !end) return formatDate(start) || formatDate(end) || '';
  const s = new Date(start);
  const e = new Date(end);
  if (isNaN(s) || isNaN(e)) return `${start} – ${end}`;
  const sameYear = s.getFullYear() === e.getFullYear();
  const sameMonth = sameMonth(s, e);
  if (sameMonth) {
    return `${s.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${e.toLocaleDateString('en-US', { day: 'numeric', year: 'numeric' })}`;
  }
  return `${s.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${e.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
}

function sameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

/** Truncate text to a max length with ellipsis */
export function truncate(str, maxLen = 100) {
  if (!str || str.length <= maxLen) return str;
  return str.slice(0, maxLen).trimEnd() + '…';
}

/** Slugify a string: "Bali, Indonesia" → "bali-indonesia" */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Pluralize: formatCount(1, 'item') → "1 item", formatCount(5, 'item') → "5 items" */
export function formatCount(n, singular, plural) {
  return `${n} ${n === 1 ? singular : (plural || singular + 's')}`;
}
