/**
 * Service catalog — the single source of truth for what can be bought.
 *
 * `priceUsd` is what Stripe charges, in whole US dollars. The payment API
 * converts it to cents itself and never reads an amount off the request
 * body, so editing a number here is the only way to change what a customer
 * actually pays. Anything the browser sends about price is ignored.
 *
 * `fromPrice` only changes the label ("from $800" vs "$125"). Both charge
 * the listed amount up front; anything beyond base scope is invoiced after
 * the discovery call.
 *
 * `regularUsd` (optional) is the usual price. When it is higher than
 * `priceUsd` the service is on sale: pages show it struck through next to
 * the sale price. It is display only — Stripe always charges `priceUsd`.
 * Remove it (or set it equal) to end the sale.
 */

// Questions every order asks, whatever the service.
export const baseFields = [
  { name: 'brand',       label: 'Brand name',            type: 'text',   required: true,  placeholder: 'Your brand name' },
  { name: 'marketplace', label: 'Marketplace',           type: 'select', required: true,  options: ['Amazon US', 'Amazon UK', 'Amazon CA', 'Amazon EU', 'Amazon AU', 'Shopify', 'Walmart', 'Other'] },
  { name: 'category',    label: 'Product category',      type: 'select', required: true,  options: ['Beauty / personal care', 'Home / kitchen', 'Electronics / accessories', 'Fashion / footwear', 'Health / wellness', 'Sports / outdoors', 'Pet supplies', 'Food / beverages', 'Toys / baby', 'Automotive / tools', 'Other'] },
  { name: 'listingUrl',  label: 'ASIN or listing URL',   type: 'text',   required: false, placeholder: 'B0XXXXXXXX or https://amazon.com/dp/...', help: 'Leave blank if the product has not launched yet.' },
  { name: 'deadline',    label: 'Target delivery date',  type: 'date',   required: false },
  { name: 'assetsUrl',   label: 'Link to your photos / brand assets', type: 'text', required: false, placeholder: 'Google Drive, Dropbox or WeTransfer link' },
  { name: 'notes',       label: 'Anything else I should know', type: 'textarea', required: false, placeholder: 'Competitors you want to beat, features to highlight, brand guidelines...' },
]

// Website orders ask about the business, not a marketplace listing.
export const websiteBaseFields = [
  { name: 'brand',      label: 'Business or brand name', type: 'text', required: true, placeholder: 'Your business name' },
  { name: 'currentUrl', label: 'Current website (if any)', type: 'text', required: false, placeholder: 'https://...', help: 'Leave blank if this is your first website.' },
  { name: 'examples',   label: 'Websites you like', type: 'textarea', required: false, placeholder: 'Links to 1–3 sites whose look or feel you like, and what you like about them.' },
  { name: 'deadline',   label: 'Target launch date', type: 'date', required: false },
  { name: 'assetsUrl',  label: 'Link to your logo, photos and text', type: 'text', required: false, placeholder: 'Google Drive, Dropbox or WeTransfer link' },
  { name: 'notes',      label: 'Anything else I should know', type: 'textarea', required: false, placeholder: 'Your customers, competitors, must-have features...' },
]

export const services = [
  {
    slug: 'main-image-optimization',
    num: '01',
    title: 'MAIN IMAGE OPTIMIZATION',
    priceUsd: 125,
    regularUsd: 350,
    fromPrice: false,
    unit: 'per product',
    desc: 'Your most important asset. I design and optimize Amazon main images with clean, compliant white backgrounds that maximize click-through rate from search results.',
    turnaround: '2–3 business days',
    deliverables: [
      'One Amazon-compliant main image (pure white RGB 255/255/255)',
      '2000×2000px minimum, ready to upload to Seller Central',
      'Background removal, retouching and lighting correction',
      'Two revision rounds',
    ],
    fields: [
      { name: 'productCount', label: 'How many products?',      type: 'select', required: true, options: ['1', '2', '3', '4', '5+'], help: 'Checkout covers the first product. Additional products are invoiced at the same rate after we confirm scope.' },
      { name: 'hasPhotos',    label: 'Do you have product photos?', type: 'select', required: true, options: ['Yes — studio quality', 'Yes — but they need work', 'No — I need photography guidance'] },
    ],
  },
  {
    slug: 'product-infographics',
    num: '02',
    title: 'PRODUCT INFOGRAPHICS',
    priceUsd: 800,
    regularUsd: 1200,
    fromPrice: true,
    unit: '7–9 image set',
    desc: 'Benefit-led side images that communicate features, scale, and value at a glance. Each infographic answers a buying question and handles an objection before it costs you the sale.',
    turnaround: '5–7 business days',
    deliverables: [
      'A 7–9 image set designed as one narrative sequence',
      'Benefit-led copy direction for every panel',
      'Scale, usage and comparison visuals',
      'Mobile-legibility checked at Amazon thumbnail size',
      'Two revision rounds',
    ],
    fields: [
      { name: 'imageCount', label: 'How many images do you need?', type: 'select', required: true, options: ['7', '8', '9', 'Not sure — advise me'] },
      { name: 'features',   label: 'Top features to highlight',    type: 'textarea', required: true, placeholder: 'List the 3–5 selling points that matter most to your buyer.' },
    ],
  },
  {
    slug: 'a-plus-content',
    num: '03',
    title: 'A+ CONTENT',
    priceUsd: 299,
    regularUsd: 950,
    fromPrice: true,
    unit: '5–7 modules',
    desc: 'Immersive A+ Content (Enhanced Brand Content) that tells your brand story, explains value, and handles objections visually to lift conversion and reduce returns.',
    turnaround: '5–7 business days',
    deliverables: [
      '5–7 A+ modules laid out to Amazon spec',
      'Comparison chart and feature modules',
      'All assets sized per module type, upload-ready',
      'Alt text written for every image',
      'Two revision rounds',
    ],
    fields: [
      { name: 'tier',          label: 'Standard or Premium A+?', type: 'select', required: true, options: ['Standard A+', 'Premium A+ (brand registered)', 'Not sure — advise me'] },
      { name: 'brandRegistry', label: 'Are you Brand Registered?', type: 'select', required: true, options: ['Yes', 'No', 'In progress'] },
    ],
  },
  {
    slug: 'amazon-brand-story',
    num: '04',
    title: 'AMAZON BRAND STORY',
    priceUsd: 450,
    fromPrice: false,
    unit: 'cross-sell carousel',
    desc: 'The cross-sell carousel above your A+ Content. I design a Brand Story that builds trust, links your catalog, and keeps shoppers inside your brand instead of clicking to competitors.',
    turnaround: '3–4 business days',
    deliverables: [
      'Full Brand Story carousel (all card types)',
      'Brand logo and background treatment',
      'Cross-sell cards linked to your other ASINs',
      'Two revision rounds',
    ],
    fields: [
      { name: 'asinCount', label: 'How many ASINs to cross-link?', type: 'select', required: true, options: ['1–3', '4–6', '7–10', '10+'] },
    ],
  },
  {
    slug: 'amazon-brand-store',
    num: '05',
    title: 'AMAZON BRAND STORE',
    priceUsd: 999,
    regularUsd: 1400,
    fromPrice: true,
    unit: 'multi-page',
    desc: 'A custom multi-page Amazon Brand Store (Storefront) that showcases your full catalog, strengthens brand identity, and gives your ads and shoppers a premium destination.',
    turnaround: '7–10 business days',
    deliverables: [
      'Multi-page Storefront design (home + category pages)',
      'Navigation structure and shoppable tiles',
      'Hero banners sized for desktop and mobile',
      'All assets exported to Amazon Store Builder spec',
      'Two revision rounds',
    ],
    fields: [
      { name: 'pageCount',   label: 'How many pages?',        type: 'select', required: true, options: ['2–3', '4–5', '6+', 'Not sure — advise me'] },
      { name: 'productLines', label: 'Product lines to feature', type: 'textarea', required: true, placeholder: 'e.g. Cleaners, Conditioners, Polishes, Accessories' },
    ],
  },
  {
    slug: 'full-listing-design',
    num: '06',
    title: 'FULL LISTING DESIGN',
    priceUsd: 1999,
    regularUsd: 2800,
    fromPrice: true,
    unit: 'everything above + 5 lifestyles',
    desc: 'The complete package — main images, infographics, A+ Content, Brand Story, Brand Store and five lifestyle images, designed as one cohesive, high-converting system from a single designer.',
    turnaround: '10–14 business days',
    deliverables: [
      'Main image + full 7–9 image gallery set',
      '5–7 module A+ Content',
      'Brand Story cross-sell carousel',
      'Multi-page Brand Store',
      'Five lifestyle images',
      'Competitor analysis before design starts',
      'Three revision rounds across the whole system',
    ],
    fields: [
      { name: 'asinCount', label: 'How many ASINs in this launch?', type: 'select', required: true, options: ['1', '2–3', '4–6', '7+'] },
      { name: 'features',  label: 'What is the product and who buys it?', type: 'textarea', required: true, placeholder: 'Product, buyer, and the competitor you most want to beat.' },
    ],
  },
  {
    slug: 'custom-website',
    num: '07',
    title: 'CUSTOM WEBSITE',
    priceUsd: 499,
    fromPrice: true,
    unit: 'up to 5 pages',
    desc: 'A fully custom website designed and coded from scratch — no template, no page builder. Fast, mobile-first and built around how your customers buy, then set up and live on your own domain.',
    turnaround: '10–14 business days',
    deliverables: [
      'Custom design — no template or page builder',
      'Up to 5 pages, hand-coded in HTML, CSS and JavaScript (React)',
      'Mobile-first layout, checked on phone, tablet and desktop',
      'Contact form plus WhatsApp, call or booking buttons',
      'SEO setup — page titles, descriptions, sitemap and structured data',
      'Speed-optimised and launched on your domain',
      'Two revision rounds',
    ],
    baseFields: websiteBaseFields,
    fields: [
      { name: 'siteType',  label: 'What kind of website?', type: 'select', required: true, options: ['Business / service website', 'Brand / product website', 'SaaS / app website', 'Online store', 'Portfolio', 'Other'] },
      { name: 'pageCount', label: 'How many pages?', type: 'select', required: true, options: ['1 (landing page)', '2–3', '4–5', '6+'], help: 'Checkout covers up to 5 pages. More pages are quoted separately after we confirm scope.' },
      { name: 'domain',    label: 'Do you have a domain?', type: 'select', required: true, options: ['Yes — I have a domain', 'No — help me choose one', 'Yes — replacing an existing site'] },
      { name: 'features',  label: 'What should the website do?', type: 'textarea', required: true, placeholder: 'e.g. show services and prices, take enquiries on WhatsApp, collect bookings, explain the product...' },
    ],
  },
]

/**
 * "Hire me for one month" — bought through the same checkout, but kept out of `services`
 * because it has its own page (/hire-me/, copy in data/hire-month.js) instead of a
 * /services/ page. One payment for one month: it is not a subscription.
 */
export const monthlyHire = {
  slug: 'monthly-hire',
  num: '09',
  title: 'MONTHLY HIRE',
  page: '/hire-me/',
  priceUsd: 3500,
  fromPrice: false,
  unit: 'for one month',
  desc: 'Hire Muhammad Kashif for one month of e-commerce design across Amazon listings, A+ Content, carousels, ad videos, Shopify and websites.',
  turnaroundLabel: 'Duration',
  turnaround: 'One month from the agreed start date',
  deliverables: [
    'One month of design work at a flat price',
    'Any mix of listing images, A+ Content, carousels, ad videos, Shopify, websites and retouching',
    'Priorities and start date agreed with you before the month begins',
    'You work directly with me',
    'One payment — it does not renew automatically',
  ],
  baseFields: [
    { name: 'brand',     label: 'Brand or company name', type: 'text', required: true, placeholder: 'Your brand name' },
    { name: 'links',     label: 'Links to your products, store or website', type: 'textarea', required: false, placeholder: 'Amazon listings, ASINs, Shopify store, website...' },
    { name: 'startDate', label: 'Preferred start date', type: 'date', required: false, help: 'I will confirm the start date with you after you book.' },
    { name: 'assetsUrl', label: 'Link to your photos / brand assets', type: 'text', required: false, placeholder: 'Google Drive, Dropbox or WeTransfer link' },
    { name: 'notes',     label: 'Anything else I should know', type: 'textarea', required: false, placeholder: 'Launch dates, competitors, brand guidelines...' },
  ],
  fields: [
    { name: 'mainWork', label: 'What do you need most?', type: 'select', required: true, options: ['Amazon listing images', 'A+ Content / Brand Store', 'Social carousels', 'AI product ad videos', 'Shopify / website', 'Retouching / composites', 'A mix of these'] },
    { name: 'workList', label: 'What should we work on this month?', type: 'textarea', required: true, placeholder: 'List the products or projects, most important first. A rough list is fine.' },
  ],
}

export function getService(slug) {
  return [...services, monthlyHire].find((s) => s.slug === slug) || null
}

/** Display helper — "$350" or "from $1,200", matching the published wording. */
export function priceLabel(service) {
  const amount = `$${service.priceUsd.toLocaleString('en-US')}`
  return service.fromPrice ? `from ${amount}` : amount
}

/** True while the service is discounted from its regular price. */
export function onSale(service) {
  return Boolean(service.regularUsd && service.regularUsd > service.priceUsd)
}

/** The regular (struck-through) price, e.g. "$350"; null when not on sale. */
export function regularLabel(service) {
  return onSale(service) ? `$${service.regularUsd.toLocaleString('en-US')}` : null
}

/** Percentage saved, rounded, e.g. 64; 0 when not on sale. */
export function savingsPercent(service) {
  return onSale(service) ? Math.round((1 - service.priceUsd / service.regularUsd) * 100) : 0
}

/** Just the number, for buttons that already say what the action is. */
export function priceAmount(service) {
  return `$${service.priceUsd.toLocaleString('en-US')}`
}

/** Every field an order for this service should collect, in render order. */
export function orderFields(service) {
  if (service.baseFields) return [service.baseFields[0], ...(service.fields || []), ...service.baseFields.slice(1)]
  return [...baseFields.slice(0, 3), ...(service.fields || []), ...baseFields.slice(3)]
}
