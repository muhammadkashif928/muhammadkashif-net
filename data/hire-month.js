/**
 * "Hire me for a month" — copy for the offer shown in the header, on the homepage,
 * on /services/ and in full on /hire-me/. The price, scope and order form live in
 * data/services.js (monthlyHire), which is what Stripe charges. public/llms.txt
 * repeats the price and has to be edited by hand.
 */
import { monthlyHire, priceAmount } from './services'

export const hireMonth = {
  path: monthlyHire.page,
  order: `/order/${monthlyHire.slug}/`,
  priceUsd: monthlyHire.priceUsd,
  price: priceAmount(monthlyHire),
  enquiry: `Hire for one month (${priceAmount(monthlyHire)} USD)`,
}

// [icon, title, description, link to examples]
export const monthWork = [
  ['frame', 'Amazon listing images', 'Main images, infographics and lifestyle scenes, planned as one set.', '/services/product-infographics/'],
  ['store', 'A+ Content & Brand Stores', 'A+ modules, Brand Story and storefront pages for your catalog.', '/services/a-plus-content/'],
  ['slides', 'Social carousels', 'Swipeable how-to slides that take a buyer from problem to result.', '/portfolio/eagle-shoe-polish-carousel/'],
  ['play', 'AI product ad videos', 'Short product ads for social media and your store.', '/ai-ad-videos/'],
  ['globe', 'Shopify & websites', 'Store pages, landing pages and custom-coded sections.', '/services/shopify-store-design/'],
  ['grid', 'Retouching & composites', 'Clean product shots and lifestyle composites from the photos you have.', '/blackdsn-portfolio/jason-markk-lifestyle-composite/'],
]

// Real projects shown as tiles in the offer panel: [title, image, alt, link]
export const monthExamples = [
  ['Amazon listing images', 'listing-images', 'Leather Hero Furniture Salve main image with an open tin and brush', '/portfolio/leather-hero-furniture-salve/'],
  ['A+ Content & Brand Stores', 'brand-store', 'Fiamme Suede and Nubuck Kit in the Fiamme Amazon Brand Store', '/portfolio/fiamme-brand-store/'],
  ['Social carousels', 'carousel', 'Before and after boots from the Eagle saddle soap carousel', '/portfolio/eagle-saddle-soap-kit-carousel/'],
  ['AI product ad videos', 'ad-video', 'Still from the Leather Hero Suede Protector ad video', '/ai-ad-videos/'],
  ['Shopify & websites', 'website', 'Eagle Shoe Care website on desktop and phone', '/portfolio/eagle-shoe-care-website/'],
  ['Retouching & composites', 'composite', 'Jason Markk Repel spray beside a sneaker in a composite scene', '/blackdsn-portfolio/jason-markk-lifestyle-composite/'],
]

export const monthSteps = [
  ['Book your month', 'Tell me what you need designed and pay securely by card. A rough list is enough. Prefer to talk first? Message me before you book.'],
  ['Agree the plan', 'We put the work in priority order, agree what fits in one month and set a start date. Your month begins on that date, not on the day you pay.'],
  ['Get it designed', 'I work through the list with you, starting with the most important piece. You give feedback to me directly.'],
]

export const monthFaqs = [
  ['What does the monthly price include?', `My design work for one month at a flat ${hireMonth.price} USD, across the services listed on this page. We agree the list of work and the priorities before the month starts, so you know what to expect.`],
  ['How much can we get done in a month?', 'It depends on the work. A full listing takes longer than a single main image, and a website takes longer than a carousel. Send me your list before you book and I will tell you honestly what fits in one month.'],
  ['Does it renew automatically?', 'No. It is one payment for one month, not a subscription. If you want another month, you book it again.'],
  ['Should I hire you for a month or order one service?', 'If you need one defined piece, such as a main image or an A+ page, order that service at its listed price. A month makes more sense when you have several products or different kinds of design work waiting.'],
  ['Will I work directly with you?', 'Yes. You work directly with me on the brief, the design, the feedback and the final files.'],
  ['What happens after I pay?', 'You get a confirmation by email, and I follow up within one business day to agree the priorities and the start date.'],
  ['Can we talk before I pay?', 'Yes. Send a message or a WhatsApp, or book a 10-minute call, and we can go through the scope and the start date first.'],
]
