// Sections shared by more than one Lumora-design page. Prices and scope always come
// from data/services.js, the same catalogue the Stripe checkout charges from.
import { services, priceLabel, onSale, regularLabel, savingsPercent } from '@/data/services'
import { servicePresentation } from '@/data/service-presentation'
import { questions } from '@/data/faqs'
import { shopifyService } from '@/data/shopify'
import { Icon, Pill, Stars } from './Icons'
import HeroWater from './HeroWater'
import JsonLd from '@/components/JsonLd'
import { getBreadcrumbJsonLd } from '@/lib/seo'

// Portfolio filter tabs — each case study's `category` is one of these ids.
export const WORK_CATEGORIES = [
  { id: 'websites', icon: 'globe', label: 'Websites', unit: 'project', blurb: 'Shopify stores and custom-coded sites', img: '/images/lx/work/eagle-shoe-care-website.webp' },
  { id: 'listings', icon: 'grid', label: 'Amazon listing sets', unit: 'project', blurb: 'Full image sets for one product', img: '/images/lx/work/leather-hero-salve.webp' },
  { id: 'brand-store', icon: 'store', label: 'Amazon Brand Store', unit: 'project', blurb: 'Storefronts built module by module', img: '/images/lx/work/fiamme-brand-store.webp' },
  { id: 'carousels', icon: 'slides', label: 'Carousels', unit: 'project', blurb: 'Swipeable how-to slides for social and listings', img: '/images/lx/work/eagle-saddle-soap-kit-carousel.webp' },
  { id: 'main-images', icon: 'frame', label: 'Main images & composites', unit: 'project', blurb: 'Search-result images and lifestyle scenes', img: '/images/lx/work/jason-markk-repel.webp' },
]
// AI ad videos have their own page, so this card is a link rather than a filter.
export const VIDEO_CATEGORY = { id: 'ad-videos', icon: 'play', label: 'AI ad videos', unit: 'video', blurb: 'Short product ads in 4K', img: '/videos/ads/eagle-mink-oil-kit.jpg', href: '/ai-ad-videos/' }

/* ---------- Four featured case studies (dark cards) ---------- */
export const FEATURED = [
  {
    slug: 'eagle-shoe-care-website',
    category: 'websites',
    href: '/portfolio/eagle-shoe-care-website/',
    img: '/images/lx/work/eagle-shoe-care-website.webp',
    meta: 'Shopify — Design + development',
    title: 'Eagle Shoe Care — Shopify Store',
    desc: 'A fully custom Shopify theme for a shoe-care brand — one store that sells to shoppers and signs up the retailers that stock it.',
    tags: ['Custom Shopify Theme', 'B2B Wholesale', 'Mobile-first'],
  },
  {
    slug: 'leather-hero-furniture-salve',
    category: 'listings',
    href: '/portfolio/leather-hero-furniture-salve/',
    img: '/images/lx/work/leather-hero-salve.webp',
    imgStyle: { objectPosition: 'center 20%' },
    meta: 'Amazon Listing Set — Case study',
    title: 'Leather Hero — Furniture Salve',
    desc: 'Four near-identical images rebuilt into a ten-image set led by before-and-after proof, real furniture settings and a cross-section of the salve at work.',
    tags: ['Listing Set', 'Infographics', 'Lifestyle'],
  },
  {
    slug: 'leather-hero-purse-care-kit',
    category: 'listings',
    href: '/portfolio/leather-hero-purse-care-kit/',
    img: '/images/lx/work/leather-hero-purse.webp',
    meta: 'Leather Care — Repeat client',
    title: 'Leather Hero — Purse Care Kit',
    desc: "The brand's second product, given the same proof-first treatment: an eight-image set led by one aged crossbody, restored in a single split frame.",
    tags: ['8-Image Set', 'Before / After', 'Amazon US'],
  },
  {
    slug: 'jason-markk-lifestyle-composite',
    category: 'main-images',
    href: '/blackdsn-portfolio/jason-markk-lifestyle-composite/',
    img: '/images/lx/work/jason-markk-repel.webp',
    imgClass: 'pcard__img--inset',
    imgStyle: { '--zoom': 0.74, '--zoom-at': '50% 2%' },
    meta: 'Lifestyle Composite',
    title: 'Jason Markk — Repel Spray',
    desc: 'A clean white product shot turned into a lifestyle composite: an AI-generated sneaker set behind the spray, so the image shows the outcome, not just the bottle.',
    tags: ['Lifestyle Composite', 'AI + Photoshop', 'A/B Variant'],
  },
]

// Case studies listed on /my-portfolio/ only — kept out of FEATURED so the
// homepage 2×2 grid and the "More case studies" rows stay at four cards.
export const PORTFOLIO_ONLY = [
  {
    slug: 'ventara-one-website',
    category: 'websites',
    href: '/portfolio/ventara-one-website/',
    img: '/images/lx/work/ventara-one-website.webp',
    imgStyle: { objectPosition: 'center top' },
    meta: 'Online store — Design + development',
    title: 'Ventara ONE — Online Store',
    desc: 'A custom-coded online store for groceries and everyday essentials — 13 departments, 165 products and Stripe checkout.',
    tags: ['Custom Store', 'Stripe Checkout', 'Mobile-first'],
  },
  {
    slug: 'designer-trends-inc-website',
    category: 'websites',
    href: '/portfolio/designer-trends-inc-website/',
    img: '/images/lx/work/designer-trends-inc-website.webp',
    meta: 'Website — Design + development',
    title: 'Designer Trends Inc. — Company Website',
    desc: 'A fully custom company website for a footwear and leather-care group — four brands, a news journal and wholesale enquiries in one place.',
    tags: ['Custom Website', 'Next.js', 'B2B Wholesale'],
  },
  {
    slug: 'eagle-shoe-polish-carousel',
    category: 'carousels',
    href: '/portfolio/eagle-shoe-polish-carousel/',
    img: '/images/lx/work/eagle-shoe-polish-carousel.webp',
    meta: 'Shoe Care — Lifestyle carousel',
    title: 'Eagle Shoe Care — Shoe Polish Carousel',
    desc: 'A tin of black wax polish told as a five-slide vertical carousel on black leather boots — the before-and-after, three steps and the shine restored.',
    tags: ['5-Slide Carousel', 'How-To Steps', 'Before / After'],
  },
  {
    slug: 'leather-hero-suede-protector-carousel',
    category: 'carousels',
    href: '/portfolio/leather-hero-suede-protector-carousel/',
    img: '/images/lx/work/leather-hero-suede-protector-carousel.webp',
    meta: 'Shoe Care — TikTok carousel',
    title: 'Leather Hero — Suede Protector Carousel',
    desc: 'A suede protector spray told as a five-slide vertical TikTok carousel on one pair of sheepskin boots — the comparison, two steps, a water test and winter wear.',
    tags: ['5-Slide Carousel', 'TikTok', 'Water Test'],
  },
  {
    slug: 'eagle-leather-care-kit-carousel',
    category: 'carousels',
    href: '/portfolio/eagle-leather-care-kit-carousel/',
    img: '/images/lx/work/eagle-leather-care-kit-carousel.webp',
    meta: 'Shoe Care — Lifestyle carousel',
    title: 'Eagle Shoe Care — Boot Care Kit Carousel',
    desc: 'A five-piece leather care kit told as a six-slide vertical carousel on one western boot — the before-and-after, four steps and the restored pair.',
    tags: ['6-Slide Carousel', 'How-To Steps', 'Before / After'],
  },
  {
    slug: 'eagle-saddle-soap-kit-carousel',
    category: 'carousels',
    href: '/portfolio/eagle-saddle-soap-kit-carousel/',
    img: '/images/lx/work/eagle-saddle-soap-kit-carousel.webp',
    meta: 'Shoe Care — Lifestyle carousel',
    title: 'Eagle Shoe Care — Saddle Soap Kit Carousel',
    desc: 'A three-piece saddle soap kit told as a five-slide vertical carousel on one work boot — the before-and-after, three steps and the clean pair.',
    tags: ['5-Slide Carousel', 'How-To Steps', 'Before / After'],
  },
  {
    slug: 'leather-hero-care-kit-carousel',
    category: 'carousels',
    href: '/portfolio/leather-hero-care-kit-carousel/',
    img: '/images/lx/work/leather-hero-care-kit-carousel.webp',
    meta: 'Leather Care — Lifestyle carousel',
    title: 'Leather Hero — Care Kit Carousel',
    desc: 'A cleaner and conditioner kit told as a seven-slide vertical carousel on one car seat — the promise, the kit, four steps and a split-seat before-and-after.',
    tags: ['7-Slide Carousel', 'How-To Steps', 'Before / After'],
  },
  {
    slug: 'eagle-shoe-care-shoe-cream',
    category: 'listings',
    href: '/portfolio/eagle-shoe-care-shoe-cream/',
    img: '/images/lx/work/eagle-shoe-care-shoe-cream.webp',
    meta: 'Shoe Care — Full listing',
    title: 'Eagle Shoe Care — Shoe Cream',
    desc: 'A ten-image set and A+ Content for a black shoe cream sold with its own brush and cloth — the bundle, a scuffed-boot before-and-after and a buff-to-shine routine.',
    tags: ['10-Image Set', 'A+ Content', 'Before / After'],
  },
  {
    slug: 'yara-lattafa-amazon-main-image',
    category: 'main-images',
    href: '/blackdsn-portfolio/yara-lattafa-amazon-main-image/',
    img: '/images/lx/work/yara.webp',
    imgStyle: { '--zoom': 1.3, '--zoom-at': '50% 44%' },
    meta: 'Amazon Main Image — Case study',
    title: 'Yara by Lattafa',
    desc: 'Raw casual shots of the Yara EDP redesigned into a scroll-stopping main image — shape clarity, lighting and CTR in an AI + Photoshop workflow.',
    tags: ['Main Image', 'Retouching', 'AI + Photoshop'],
  },
  {
    slug: 'margilla-website',
    category: 'websites',
    href: '/portfolio/margilla-website/',
    img: '/images/lx/work/margilla-website.webp',
    meta: 'Website — Design + development',
    title: 'Margilla — SaaS Website',
    desc: 'The website for a TikTok Shop profit analytics tool — real dashboard screens, price up front, a live demo and a free profit calculator.',
    tags: ['SaaS Website', 'React', 'Mobile-first'],
  },
  {
    slug: 'pak-tele-net-website',
    category: 'websites',
    href: '/portfolio/pak-tele-net-website/',
    img: '/images/lx/work/pak-tele-net-website.webp',
    meta: 'Website — Design + development',
    title: 'Pak Tele Net — Fiber Internet Website',
    desc: 'A bilingual English and Urdu website for a fiber internet provider — packages, coverage map, WhatsApp-first contact and phone bill payment.',
    tags: ['Custom Website', 'English + Urdu', 'Mobile-first'],
  },
  {
    slug: 'leather-hero-website',
    category: 'websites',
    href: '/portfolio/leather-hero-website/',
    img: '/images/lx/work/leather-hero-website.webp',
    meta: 'Website — Design + development',
    title: 'Leather Hero — Brand Website',
    desc: 'A fully custom 89-page Next.js site for a leather-care brand that sells on Amazon — every product ending in one tracked Buy at Amazon button.',
    tags: ['Custom Website', 'Next.js', 'Mobile-first'],
  },
  {
    slug: 'fiamme-brand-store',
    category: 'brand-store',
    href: '/portfolio/fiamme-brand-store/',
    img: '/images/lx/work/fiamme-brand-store.webp',
    meta: 'Amazon Brand Store — Case study',
    title: 'Fiamme — Brand Store',
    desc: 'A seven-module Amazon Brand Store for a luxury suede & nubuck kit: brand first, then the kit, the three-step routine and everything it is for.',
    tags: ['Brand Store', '7 Modules', 'Leather Care'],
  },
  {
    slug: 'leather-hero-restoration-kit',
    category: 'listings',
    href: '/portfolio/leather-hero-restoration-kit/',
    img: '/images/lx/work/leather-hero-restoration-kit.webp',
    meta: 'Leather Care — Repeat client',
    title: 'Leather Hero — Restoration Kit',
    desc: "The brand's fourth product: an eleven-image set for a six-piece black leather kit, built on bag and sofa before-and-afters and a three-step routine.",
    tags: ['11-Image Set', 'Infographics', 'Before / After'],
  },
  {
    slug: 'disposable-foot-socks',
    category: 'listings',
    href: '/portfolio/disposable-foot-socks/',
    img: '/images/lx/work/disposable-foot-socks.webp',
    meta: 'Footwear Accessories — Full listing',
    title: 'Disposable Foot Socks',
    desc: 'A 144-count box of try-on socks made to read as a considered product: a full ten-image set, from three main-image candidates to stretch, hygiene and value.',
    tags: ['10-Image Set', 'Main Image', 'Infographics'],
  },
  {
    slug: 'leather-hero-boot-stretcher',
    category: 'listings',
    href: '/portfolio/leather-hero-boot-stretcher/',
    img: '/images/lx/work/leather-hero-boot-stretcher.webp',
    meta: 'Footwear Care — Repeat client',
    title: 'Leather Hero — Boot Stretcher',
    desc: "The brand's third product and first tool: a nine-image infographic set for a calf & shaft stretcher, led by a tooled cowboy boot shown before and after.",
    tags: ['9-Image Set', 'Infographics', 'Before / After'],
  },
]

// Which featured case study each service page points to as proof.
export const SERVICE_PROOF = {
  'main-image-optimization': 'yara-lattafa-amazon-main-image',
  'product-infographics': 'leather-hero-furniture-salve',
  'a-plus-content': 'eagle-shoe-care-shoe-cream',
  'amazon-brand-story': 'leather-hero-purse-care-kit',
  'amazon-brand-store': 'fiamme-brand-store',
  'custom-website': 'leather-hero-website',
  'full-listing-design': 'leather-hero-furniture-salve',
}

// Full-bleed photo under a dark overlay: brand name in bold, one short line under it.
// The description stays in the data (search and JSON-LD use it) but is not shown on the card.
export function FeaturedCard({ project: p }) {
  const [name, ...rest] = p.title.split(' — ')
  return (
    <a className="pcard-link" href={p.href}>
      <article className="pcard">
        <div className="pcard__frame">
          <img className={`pcard__img ${p.imgClass || ''}`} src={p.img} alt="" loading="lazy" decoding="async" style={p.imgStyle} />
        </div>
        <div className="pcard__shade" />
        <div className="pcard__meta"><span>{p.meta}</span><span className="pcard__badge"><Icon name="arrow-ur" /></span></div>
        <div className="pcard__body">
          <h3>{name}{rest.length > 0 && <small>{rest.join(' — ')}</small>}</h3>
          <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
        </div>
      </article>
    </a>
  )
}

// `lead` makes the first card span the full row (used when the list is odd).
export function FeaturedCards({ exclude, projects = FEATURED, lead = false } = {}) {
  return (
    <ul className={`cards${exclude ? ' cards--3' : ''}${lead ? ' cards--lead' : ''}`}>
      {projects.filter(p => p.slug !== exclude).map((p, i) => (
        <li key={p.slug} className="rv" data-cat={p.category} style={{ '--rd': `${i * 90}ms` }}>
          <FeaturedCard project={p} />
        </li>
      ))}
    </ul>
  )
}

/* ---------- Services list ---------- */
const shortDesc = {
  'main-image-optimization': 'A crisp, confident first impression in search results.',
  'product-infographics': 'Show the benefits. Answer the buying questions.',
  'a-plus-content': 'Build a richer product story, one module at a time.',
  'amazon-brand-story': 'Connect your products with a memorable brand story.',
  'amazon-brand-store': 'Give your collection a considered home on Amazon.',
  'full-listing-design': 'One cohesive visual direction for your full listing.',
  'custom-website': 'A fast, mobile-first website coded from scratch — no templates.',
}

/* Price with the regular price struck through while a sale is on */
export function PriceText({ service: s }) {
  return <>{priceLabel(s)}{onSale(s) && <> <s className="was-inline">{regularLabel(s)}</s></>}</>
}

export function serviceName(s) {
  // data/services.js titles are upper-case for the old design; the presentation file has the display form.
  const t = servicePresentation[s.slug]?.title || s.title
  return t.replace(/^(\w)/, c => c.toUpperCase()).replace(/\b(image|optimization|infographics|listing|design)\b/g, w => w[0].toUpperCase() + w.slice(1))
}

export function ServiceRows({ hrefFor = s => `/services/${s.slug}/` }) {
  return (
    <ul className="srows">
      {services.map((s, i) => (
        <li key={s.slug} className="rv" style={{ '--rd': `${i * 80}ms` }}>
          <a className="srow-link" href={hrefFor(s)}>
            <div className="srow">
              <span className="srow__idx">{s.num}</span>
              <h3>{serviceName(s)}</h3>
              <p>{shortDesc[s.slug] || servicePresentation[s.slug]?.brief}</p>
              <span className="srow__price">
                {onSale(s) && <span className="was"><s>{regularLabel(s)}</s><em className="sale-chip">−{savingsPercent(s)}%</em></span>}
                {priceLabel(s)}<small>{s.unit}</small>
              </span>
              <span className="srow__badge"><Icon name="arrow-ur" /></span>
            </div>
          </a>
        </li>
      ))}
      {/* Shopify packages are quoted, not checked out, so they live on their own page */}
      <li className="rv" style={{ '--rd': `${services.length * 80}ms` }}>
        <a className="srow-link" href={`/services/${shopifyService.slug}/`}>
          <div className="srow">
            <span className="srow__idx">{shopifyService.num}</span>
            <h3>{shopifyService.title}</h3>
            <p>{shopifyService.brief}</p>
            <span className="srow__price">from ${shopifyService.fromUsd}<small>{shopifyService.unit}</small></span>
            <span className="srow__badge"><Icon name="arrow-ur" /></span>
          </div>
        </a>
      </li>
    </ul>
  )
}

/* ---------- One service in full: price, turnaround, fit, deliverables, order ---------- */
export function ServiceDetail({ service: s, feature = false, headingLevel: H = 'h3', showDetailsLink = true }) {
  const p = servicePresentation[s.slug] || {}
  return (
    <article className={`svc${feature ? ' svc--feature' : ''} rv`} id={s.slug}>
      <div className="svc__side">
        {feature && <span className="svc__flag">Everything, one direction</span>}
        <span className="svc__idx">{s.num}</span>
        <H className="svc__title">{serviceName(s)}</H>
        {onSale(s) && <span className="sale-flag">Sale · save {savingsPercent(s)}%</span>}
        <p className="svc__price"><strong>{priceLabel(s)}</strong>{onSale(s) && <s className="svc__was">{regularLabel(s)}</s>}<span>{s.unit}</span></p>
        <span className="svc__time">{s.turnaround}</span>
      </div>
      <div className="svc__body">
        {p.fit && <p className="svc__fit"><small>The right fit</small>{p.fit}</p>}
        <ul className="checks">
          {s.deliverables.map(d => <li key={d}><Icon name="check" />{d}</li>)}
        </ul>
        {s.fromPrice && <p className="svc__fine">The starting price covers the listed scope. Additional work is quoted separately before it begins.</p>}
        <div className="svc__order">
          <Pill variant={feature ? 'light' : 'dark'} arrow="up-right" href={`/order/${s.slug}/`}>Order · {priceLabel(s)}</Pill>
          {showDetailsLink && <a className="svc__ask" href={`/services/${s.slug}/`}>Details &amp; examples</a>}
          <button type="button" className="svc__ask" data-go="contact" data-service={serviceName(s)} style={{ background: 'none', border: 0, cursor: 'pointer' }}>Ask first</button>
        </div>
      </div>
    </article>
  )
}

/* ---------- FAQ ---------- */
export function Faq({ items = questions }) {
  return (
    <div className="faq rv" style={{ '--ry': '20px' }}>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}<Icon name="plus" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

/* ---------- Process ---------- */
export const STEPS = [
  ['Discover', 'We review your product, competitors and customer questions. Then agree on the scope and creative direction.'],
  ['Design & refine', 'I build the images and content as a coherent set. Your feedback shapes the agreed revision rounds.'],
  ['Deliver & launch', 'Receive your final assets sized for the agreed placements, ready for your listing or brand store.'],
]

// The same three steps for a website project.
export const WEBSITE_STEPS = [
  ['Discover', 'We go through your business, your customers and the sites you like, then agree the pages, features and direction.'],
  ['Design & build', 'I design the pages and code them from scratch. Your feedback shapes the agreed revision rounds.'],
  ['Launch', 'The site goes live on your domain — fast, mobile-ready and set up for Google.'],
]

export function Steps({ items = STEPS }) {
  return (
    <ol className="steps">
      {items.map(([title, text], i) => (
        <li key={title} className="rv" style={{ '--rd': `${i * 120}ms` }}>
          <div className="step"><span className="step__n">{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  )
}

/* ---------- Reviews ---------- */
export const REVIEWS = [
  { name: 'Neoray Azour', role: 'Upwork · Amazon Product', quote: 'He completed the work in a professional and quick manner! Thank you so much, I will be working with you on future projects.' },
  { name: 'Adrian Jallad', role: 'Upwork · Amazon Listing', quote: 'This is now my second time working with this guy. He went past my expectations and beyond!' },
  { name: 'Ciro Rossi', role: 'Fiverr · Design Quality', quote: 'Excellent job!!! Good communication. He was always willing to help me. He has good knowledge on Amazon. Super recommended!!!' },
  { name: 'John Bie', role: 'Upwork · Amazon Product', quote: 'Timely done! Clean execution, no back-and-forth needed. Will return for next batch.' },
]

export function Reviews() {
  return (
    <ul className="reviews">
      {REVIEWS.map((r, i) => (
        <li key={r.name} className="rv" style={{ '--rd': `${(i % 2) * 90}ms` }}>
          <figure className="review">
            <div>
              <div className="review__stars" aria-label="5 stars"><Stars /></div>
              <blockquote>“{r.quote}”</blockquote>
            </div>
            <figcaption className="review__who">
              <span className="review__av" aria-hidden="true">{r.name[0]}</span>
              <span className="review__meta"><strong>{r.name}</strong><span className="review__role">{r.role}</span></span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Page hero for inner pages ---------- */
// Pass `path` (the page's own URL path) to also emit BreadcrumbList structured data
// matching the visible breadcrumb.
export function PageHero({ watermark, crumb, lines, lead, aside, path, children }) {
  return (
    <section className="phero">
      {path && <JsonLd data={getBreadcrumbJsonLd([{ name: 'Home', path: '/' }, ...crumb.map(c => ({ name: c.label, path: c.href || path }))])} />}
      <HeroWater />
      <div className="phero__wm rv" data-gate="" aria-hidden="true">{watermark}</div>
      <div className="shell phero__in">
        <div className="phero__main">
          <nav className="phero__crumbs rv" data-gate="" style={{ '--ry': '10px', '--rd': '200ms' }} aria-label="Breadcrumb">
            <a href="/">Home</a>
            {crumb.map((c, i) => (
              <span key={c.label} style={{ display: 'contents' }}>
                <span aria-hidden="true">/</span>
                {c.href && i < crumb.length - 1 ? <a href={c.href}>{c.label}</a> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          <h1 className="phero__h1 lines" data-gate="" data-delay="250" data-stagger="120" data-lines={lines.join('|')}>
            {lines.map((l, i) => <span key={l}>{l}{i < lines.length - 1 && <br />}</span>)}
          </h1>
          {lead && <p className="phero__lead rv" data-gate="" style={{ '--ry': '12px', '--rd': '600ms' }}>{lead}</p>}
          {children}
        </div>
        {aside && <aside className="phero__aside rv" data-gate="" style={{ '--ry': '16px', '--rs': 0.96, '--rd': '450ms' }}>{aside}</aside>}
      </div>
    </section>
  )
}

export function Facts({ items }) {
  return (
    <ul className="facts">
      {items.map(([k, v]) => <li key={k}><span className="k">{k}</span><span className="v">{v}</span></li>)}
    </ul>
  )
}

export function SecHead({ eyebrow, title, lead, split = true, pill, children }) {
  return (
    <div className={`sec-head${split ? ' sec-head--split' : ''}`}>
      <div>
        <div className="rv" style={{ '--ry': '10px' }}><span className={`eyebrow${pill ? ' eyebrow--pill' : ''}`}>{eyebrow}</span></div>
        <h2 className="sec-h2 lines" data-delay="120" style={{ marginTop: '1.25rem' }}>{title}</h2>
      </div>
      {lead && <p className="sec-lead rv" style={{ '--ry': '12px', '--rd': '150ms' }}>{lead}</p>}
      {children}
    </div>
  )
}
