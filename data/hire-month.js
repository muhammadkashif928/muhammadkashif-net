/**
 * "Hire me for a month" — the flat monthly offer shown in the header, on the homepage,
 * on /services/ and in full on /hire-me/. Change the price here and it updates everywhere
 * except public/llms.txt.
 *
 * Like the Shopify packages this is an enquiry, not a Stripe checkout item: the start date
 * and the month's scope are agreed first, then invoiced.
 */
const priceUsd = 3500

export const hireMonth = {
  path: '/hire-me/',
  priceUsd,
  price: `$${priceUsd.toLocaleString('en-US')}`,
  enquiry: `Hire for one month ($${priceUsd.toLocaleString('en-US')} USD)`,
  whatsapp: `https://wa.me/60179152084?text=${encodeURIComponent(`Hi Kashif, I'd like to hire you for one month ($${priceUsd.toLocaleString('en-US')} USD).`)}`,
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

export const monthSteps = [
  ['Tell me what you need', 'Send your products, your goals and the design work that is waiting. A rough list is enough.'],
  ['Agree the month', 'We put the work in priority order, agree what fits in one month and set a start date. You see the plan before you pay.'],
  ['Get it designed', 'I work through the list with you, starting with the most important piece. You give feedback to me directly.'],
]

export const monthFaqs = [
  ['What does the monthly price include?', `My design work for one month at a flat ${hireMonth.price} USD, across the services listed on this page. We agree the list of work and the priorities before the month starts, so you know what to expect.`],
  ['How much can we get done in a month?', 'It depends on the work. A full listing takes longer than a single main image, and a website takes longer than a carousel. Send me your list and I will tell you honestly what fits in one month.'],
  ['Does it renew automatically?', 'No. You are hiring me for one month. If you want another one, we agree it together.'],
  ['Should I hire you for a month or order one service?', 'If you need one defined piece, such as a main image or an A+ page, order that service at its listed price. A month makes more sense when you have several products or different kinds of design work waiting.'],
  ['Will I work directly with you?', 'Yes. You work directly with me on the brief, the design, the feedback and the final files.'],
  ['How do I start?', 'Send a short message or a WhatsApp, or book a 10-minute call. I will confirm the scope and the start date before you pay anything.'],
]
