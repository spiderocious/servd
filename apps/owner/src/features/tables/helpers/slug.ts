/** The characters a table link may contain (mirrors the backend: lowercase letters, digits, hyphens). */
export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-{2,}/g, '-')
    .slice(0, 40)
}

/** A readable slug from free text: "Pepper Soup Place" → "pepper-soup-place". */
export function slugify(input: string): string {
  return sanitizeSlug(
    input
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/&/g, ' and ')
      .trim(),
  ).replace(/^-+|-+$/g, '')
}

/** The default link for a table: the business's first word(s) + the table tag, e.g. "peppersoup-t08".
 * Single-digit numbers are zero-padded so links sort and read evenly. */
export function suggestSlug(businessName: string, tag: string): string {
  // Drop a leading article so "The Pepper Soup Place" → "peppersoup…", not "thepeppersoup…".
  const biz = slugify(businessName.replace(/^\s*the\s+/i, '')).replace(/-/g, '').slice(0, 16) || 'table'
  const t = tag.toLowerCase().replace(/[^a-z0-9]/g, '')
  const padded = t.replace(/^([a-z]+)(\d)$/, '$10$2')
  return sanitizeSlug(padded ? `${biz}-${padded}` : biz)
}

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'

/** A shuffled variant of a base slug — the base plus a short random suffix: "peppersoup-t08" →
 * "peppersoup-t08-k4x". Used by the shuffle button and when the suggestion is already taken. */
export function shuffleSlug(base: string): string {
  const b = sanitizeSlug(base).slice(0, 34).replace(/-+$/g, '') || 'table'
  let suffix = ''
  for (let i = 0; i < 3; i++) suffix += ALPHABET[Math.floor(Math.random() * ALPHABET.length)] ?? 'x'
  return `${b}-${suffix}`
}
