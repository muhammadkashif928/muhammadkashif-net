import LeatherHeroSuedeProtectorCarouselCaseStudy from '@/components/LeatherHeroSuedeProtectorCarouselCaseStudy'
import JsonLd from '@/components/JsonLd'
import { createMetadata, absoluteUrl, siteConfig, getBreadcrumbJsonLd } from '@/lib/seo'
import { meta, slides, shareImage } from '@/data/case-studies/leather-hero-suede-protector-carousel'

const title =
  'Leather Hero Suede Protector — TikTok Carousel Case Study'

const description =
  'TikTok carousel case study: Leather Hero Suede Protector — a five-slide 9:16 carousel on one pair of sheepskin boots, from the protected-versus-unprotected comparison through two steps and a water test to winter wear.'

export const metadata = createMetadata({
  title,
  description,
  path: meta.path,
  image: shareImage.src,
  imageAlt: shareImage.alt,
  type: 'article',
  publishedTime: meta.publishedISO,
  modifiedTime: meta.publishedISO,
  keywords: [
    'TikTok photo carousel design',
    'product carousel design',
    'suede protector product images',
    'how-to steps product images',
    'suede boot water test images',
    'shoe care product image designer',
    'Leather Hero suede protector case study',
  ],
})

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Leather Hero Suede Protector — TikTok Carousel Case Study',
  description,
  image: [shareImage, ...slides.slice(0, 3)].map((img) => absoluteUrl(img.src)),
  datePublished: meta.publishedISO,
  dateModified: meta.publishedISO,
  author: {
    '@type': 'Person',
    '@id': `${siteConfig.url}/#person`,
    name: siteConfig.author,
  },
  publisher: {
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#service`,
    name: siteConfig.name,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/images/brand/mk-symbol-v2.svg'),
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': absoluteUrl(meta.path),
  },
  about: {
    '@type': 'Product',
    name: meta.product,
    category: meta.category,
    brand: { '@type': 'Brand', name: meta.client },
  },
  articleSection: 'TikTok Carousel Design',
  keywords:
    'TikTok photo carousel, suede protector, sheepskin boots, how-to step images, water test',
}

const breadcrumbJsonLd = getBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: '/my-portfolio/' },
  { name: 'Leather Hero — Suede Protector Carousel', path: meta.path },
])

export default function LeatherHeroSuedeProtectorCarouselPage() {
  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <LeatherHeroSuedeProtectorCarouselCaseStudy />
    </>
  )
}
