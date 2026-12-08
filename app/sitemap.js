import { blogPosts } from '@/data/blog'
import { services, monthlyHire } from '@/data/services'
import { FEATURED, PORTFOLIO_ONLY } from '@/components/lx/Sections'

const baseUrl = 'https://muhammadkashif.net'
const siteUpdated = '2026-12-09T02:30:00+08:00'

function route(path, changeFrequency, priority, lastModified = siteUpdated) {
  return {
    url: `${baseUrl}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }
}

export default function sitemap() {
  const blogUpdated = blogPosts.reduce((latest, post) => post.updatedAt > latest ? post.updatedAt : latest, siteUpdated)
  const coreRoutes = [
    route('/', 'monthly', 1),
    route('/about/', 'monthly', 0.9),
    route('/services/', 'monthly', 0.95),
    route('/international-amazon-design-services/', 'monthly', 0.9),
    route('/services/shopify-store-design/', 'monthly', 0.9, '2026-10-11'),
    route('/my-portfolio/', 'monthly', 0.9),
    route('/blog/', 'daily', 0.9, blogUpdated),
    route('/resume/', 'monthly', 0.75),
    route('/hire-me/', 'monthly', 0.9),
    route('/contact-me/', 'yearly', 0.85),
  ]

  const portfolioRoutes = [
    route('/ai-ad-videos/', 'monthly', 0.9, '2026-11-24'),
    route('/portfolio/ventara-one-website/', 'monthly', 0.9, '2026-11-24'),
    route('/portfolio/designer-trends-inc-website/', 'monthly', 0.9, '2026-11-24'),
    route('/portfolio/eagle-shoe-polish-carousel/', 'monthly', 0.9, '2026-12-09'),
    route('/portfolio/leather-hero-suede-protector-carousel/', 'monthly', 0.9, '2026-11-29'),
    route('/portfolio/eagle-leather-care-kit-carousel/', 'monthly', 0.9, '2026-11-25'),
    route('/portfolio/eagle-saddle-soap-kit-carousel/', 'monthly', 0.9, '2026-11-25'),
    route('/portfolio/leather-hero-care-kit-carousel/', 'monthly', 0.9, '2026-11-23'),
    route('/portfolio/eagle-shoe-care-shoe-cream/', 'monthly', 0.9, '2026-11-22'),
    route('/portfolio/eagle-shoe-care-website/', 'monthly', 0.9, '2026-11-20'),
    route('/portfolio/margilla-website/', 'monthly', 0.9, '2026-11-09'),
    route('/portfolio/pak-tele-net-website/', 'monthly', 0.9, '2026-11-09'),
    route('/portfolio/leather-hero-website/', 'monthly', 0.9, '2026-11-09'),
    route('/portfolio/fiamme-brand-store/', 'monthly', 0.9, '2026-11-01'),
    route('/portfolio/leather-hero-restoration-kit/', 'monthly', 0.9, '2026-10-29'),
    route('/portfolio/disposable-foot-socks/', 'monthly', 0.9, '2026-10-29'),
    route('/portfolio/leather-hero-boot-stretcher/', 'monthly', 0.9, '2026-10-29'),
    route('/portfolio/leather-hero-purse-care-kit/', 'monthly', 0.9, '2026-08-09'),
    route('/portfolio/leather-hero-furniture-salve/', 'monthly', 0.9, '2026-07-24'),
    route('/blackdsn-portfolio/jason-markk-lifestyle-composite/', 'monthly', 0.8),
    route('/blackdsn-portfolio/yara-lattafa-amazon-main-image/', 'monthly', 0.8),
  ]

  // Attach each case study's cover so it is eligible for Google Images.
  const covers = Object.fromEntries([...FEATURED, ...PORTFOLIO_ONLY].filter(p => p.img).map(p => [`${baseUrl}${p.href}`, `${baseUrl}${p.img}`]))
  portfolioRoutes.forEach(r => { if (covers[r.url]) r.images = [covers[r.url]] })

  const blogRoutes = blogPosts.map((post) =>
    ({ ...route(
      `/${post.slug}/`,
      post.publishedAt?.startsWith('2026') ? 'monthly' : 'yearly',
      post.publishedAt?.startsWith('2026') ? 0.8 : 0.7,
      post.updatedAt || post.publishedAt || siteUpdated
    ), images: [`${baseUrl}${post.image}`] })
  )

  // One buyable page per catalog service.
  const orderRoutes = [...services, monthlyHire].map((s) => route(`/order/${s.slug}/`, 'monthly', 0.85))

  const legalRoutes = [
    route('/privacy-policy/', 'yearly', 0.35),
    route('/terms/', 'yearly', 0.35),
    route('/disclaimer/', 'yearly', 0.35),
  ]

  return [...coreRoutes, ...services.map(s => route(`/services/${s.slug}/`, 'monthly', 0.9)), ...orderRoutes, ...portfolioRoutes, ...blogRoutes, ...legalRoutes]
}
