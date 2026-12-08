import EagleShoePolishCarouselCaseStudy from '@/components/EagleShoePolishCarouselCaseStudy'
import JsonLd from '@/components/JsonLd'
import { createMetadata, absoluteUrl, siteConfig, getBreadcrumbJsonLd } from '@/lib/seo'
import { meta, slides, shareImage } from '@/data/case-studies/eagle-shoe-polish-carousel'

const title =
  'Eagle Shoe Polish — Lifestyle Carousel Case Study'

const description =
  'Lifestyle carousel case study: Eagle Shoe Care Premium Wax Shoe Polish — a five-slide 9:16 carousel on black leather boots, from the before-and-after through apply, dry and buff to the shine.'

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
    'shoe care lifestyle carousel',
    'product carousel design',
    'shoe polish product images',
    'how-to steps product images',
    'boot polish before and after images',
    'shoe care product image designer',
    'Eagle Shoe Care shoe polish case study',
  ],
})

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Eagle Shoe Polish — Lifestyle Carousel Case Study',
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
  articleSection: 'Lifestyle Carousel Design',
  keywords:
    'shoe care lifestyle carousel, product carousel, shoe polish, how-to step images, before and after',
}

const breadcrumbJsonLd = getBreadcrumbJsonLd([
  { name: 'Home', path: '/' },
  { name: 'Portfolio', path: '/my-portfolio/' },
  { name: 'Eagle Shoe Care — Shoe Polish Carousel', path: meta.path },
])

export default function EagleShoePolishCarouselPage() {
  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <EagleShoePolishCarouselCaseStudy />
    </>
  )
}
