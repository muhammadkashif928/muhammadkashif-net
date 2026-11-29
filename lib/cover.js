/**
 * Generated blog covers (/api/cover/<slug>/) are drawn at 1200×630 for social
 * sharing. Where a page shows one in a box of a different shape, ask the
 * route for that shape so object-fit: cover does not crop the title.
 * Any other image path is returned unchanged.
 *
 *   coverFor(post.image, '4x3')   // '4x3' | '16x10' | '16x9'
 */
export function coverFor(src, shape) {
  if (typeof src !== 'string' || !src.startsWith('/api/cover/')) return src
  return `${src}${src.includes('?') ? '&' : '?'}ar=${shape}`
}
