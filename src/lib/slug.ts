const SUFFIX_ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789'

/**
 * Turns a title into a URL-friendly, lowercase, hyphenated string.
 * Falls back to "note" if the title has no usable characters
 * (e.g. it's entirely emoji or punctuation).
 */
export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '')

  return base || 'note'
}

/** Short random string appended to slugs to avoid collisions. */
export function randomSuffix(length = 6): string {
  let result = ''
  for (let i = 0; i < length; i++) {
    result += SUFFIX_ALPHABET[Math.floor(Math.random() * SUFFIX_ALPHABET.length)]
  }
  return result
}

/** Generates a unique-enough slug from a post title. */
export function generateSlug(title: string): string {
  return `${slugify(title)}-${randomSuffix()}`
}
