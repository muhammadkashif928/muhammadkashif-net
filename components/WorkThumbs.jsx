/**
 * A small strip of real client images inside a blog post.
 *
 * Blog figures (PostFigure) are diagrams; this is the proof beside them —
 * two to four thumbnails from published portfolio work, each linking to its
 * case study. Only use images that already appear on a portfolio page, so a
 * post never shows client work the site has not been cleared to show.
 *
 *   <WorkThumbs label="FROM MY WORK" caption="..." items={[
 *     { src: '/case-studies/.../01-cover-720.webp', alt: '...', href: '/portfolio/.../', title: 'Eagle Shoe Care' },
 *   ]} />
 *
 * Styling lives in styles/lumora-site.css (.wt-*).
 * The props are part of the blog bot's contract (scripts/new-post.mjs) — keep them.
 */
export default function WorkThumbs({ label = 'FROM MY WORK', caption, items = [] }) {
  const safe = Array.isArray(items) ? items.filter((i) => i && i.src && i.alt).slice(0, 4) : []
  if (safe.length === 0) return null

  return (
    <figure className="pf wt">
      {label && <p className="pf-kicker">{label}</p>}
      <div className="wt-row">
        {safe.map((item) => {
          const img = <img src={item.src} alt={item.alt} width="320" height="320" loading="lazy" decoding="async" />
          return (
            <div className="wt-item" key={item.src}>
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
