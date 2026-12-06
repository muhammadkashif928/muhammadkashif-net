import sizes from '@/data/work-images.json'

/**
 * Real client images inside a blog post, shown large and uncropped so an
 * infographic can actually be read. Each links to its portfolio case study.
 * Only use images that already appear on a portfolio page.
 *
 *   <WorkThumbs label="FROM MY WORK" caption="..." items={[
 *     { src: '/case-studies/.../01-cover-720.webp', alt: '...', href: '/portfolio/.../', title: 'Eagle Shoe Care' },
 *   ]} />
 *
 * Image dimensions and the larger version come from data/work-images.json
 * (run `node scripts/work-images.mjs` after adding images to a post).
 * Styling lives in styles/lumora-site.css (.wt-*).
 * The props are part of the blog bot's contract (scripts/new-post.mjs) — keep them.
 */
const shapeOf = ({ w, h }) => (h / w > 2.6 ? 'page' : w / h > 1.25 ? 'wide' : h / w > 1.25 ? 'tall' : 'square')

export default function WorkThumbs({ label = 'FROM MY WORK', caption, items = [] }) {
  const safe = Array.isArray(items) ? items.filter((i) => i && i.src && i.alt).slice(0, 4) : []
  if (safe.length === 0) return null
  const shown = safe.map((item) => {
    const size = sizes[item.src] || { w: 640, h: 640 }
    return { ...item, size, shape: shapeOf(size) }
  })
  const small = shown.filter((i) => i.shape !== 'wide')
  const allTall = small.every((i) => i.shape === 'tall')

  return (
    <figure className="pf wt">
      {label && <p className="pf-kicker">{label}</p>}
      <div className="wt-row">
        {shown.map((item) => {
          const { w, h, large, lw } = item.size
          // An odd one out leads at full width; three phone slides sit side by side.
          const span = item.shape === 'wide' ? 'full'
            : allTall && small.length === 3 ? 'third'
            : small.length % 2 === 1 && item === small[0] ? (item.shape === 'square' ? 'full' : 'solo')
            : 'half'
          const img = (
            <img
              src={item.src}
              srcSet={large ? `${item.src} ${w}w, ${large} ${lw}w` : undefined}
              sizes={large ? (span === 'full' ? '(min-width: 1024px) 800px, 92vw' : '(min-width: 640px) 400px, 92vw') : undefined}
              alt={item.alt} width={w} height={h} loading="lazy" decoding="async"
            />
          )
          return (
            <div className={`wt-item wt-item--${span} wt-item--${item.shape}`} key={item.src}>
              {item.href ? <a href={item.href}>{img}</a> : img}
              {item.title && <span className="wt-title">{item.title}</span>}
            </div>
          )
        })}
      </div>
      {caption && <figcaption className="pf-caption">{caption}</figcaption>}
    </figure>
  )
}
