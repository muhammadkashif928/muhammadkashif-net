// ═══════════════════════════════════════════════════════════════════
// ── RESULTS ── Edit here when Leather Hero sends performance data.
// `null` renders nothing at all (default, recommended).
// ═══════════════════════════════════════════════════════════════════
export const results = null

// Set to true to show the "Performance data pending" placeholder instead of
// rendering nothing. Only has an effect while `results` above is null.
export const showPendingState = false

// ═══════════════════════════════════════════════════════════════════
// Case study content below — no need to touch for a metrics update.
// ═══════════════════════════════════════════════════════════════════

export const meta = {
  client: 'Leather Hero',
  product: 'Suede Protector Spray — safe on suede, nubuck and sheepskin',
  category: 'Shoe Care — Suede Protector',
  format: '9:16 vertical, 5 slides',
  scope: 'TikTok Photo Carousel — 5 Slides',
  published: 'Nov 29, 2026',
  publishedISO: '2026-11-29',
  slug: 'leather-hero-suede-protector-carousel',
  path: '/portfolio/leather-hero-suede-protector-carousel/',
}

const DIR = '/case-studies/leather-hero-suede-protector-carousel'
const slide = (name) => ({
  src: `${DIR}/${name}.jpg`,
  thumb: `${DIR}/${name}-720.webp`,
  width: 1080,
  height: 1920,
})

export const shareImage = {
  src: `${DIR}/share.jpg`,
  width: 1200,
  height: 800,
  alt: 'Two tan sheepskin boots on wet stone with the Leather Hero Suede Protector bottle between them — the left boot darkened by water stains, the right one with water beading on the surface',
}

// The carousel, in swipe order. `slot` = the slide's job.
export const slides = [
  {
    ...slide('01-cover'),
    slot: '01 — THE HOOK',
    alt: 'Protect your suede — two tan sheepskin boots in the snow, one labelled unprotected with dark water stains and one labelled protected with water beading on top, with the Leather Hero Suede Protector bottle between them',
    caption:
      'Opens on the comparison. The same boot twice, one soaked and stained, one with water sitting on the surface, and the bottle standing between them so the buyer knows what made the difference.',
  },
  {
    ...slide('02-step-spray'),
    slot: '02 — STEP 1, SPRAY',
    alt: 'Step 1, spray it evenly — a hand misting the Leather Hero Suede Protector over a tan sheepskin boot outdoors in winter',
    caption:
      'The product in the hand. The mist is visible against the dark background, and one line of copy covers the instruction people get wrong: a light, even coat over the whole boot.',
  },
  {
    ...slide('03-step-dry'),
    slot: '03 — STEP 2, DRY',
    alt: 'Step 2, let it dry — a single tan sheepskin boot standing on wet stone, drying before it is worn',
    caption:
      'The step that gets skipped. A quiet slide with nothing but the boot, because the instruction is to wait. The two-dot tracker tells the buyer the routine is already over.',
  },
  {
    ...slide('04-water-test'),
    slot: '04 — THE PROOF',
    alt: 'Water rolls right off — a hand pouring a glass of water over the toe of a protected tan sheepskin boot, the water running off in streams beside the suede protector bottle',
    caption:
      'The demonstration. Water poured straight onto the toe and running off, the moment people stop scrolling for. No badge or label needed, the picture is the claim.',
  },
  {
    ...slide('05-result'),
    slot: '05 — THE RESULT',
    alt: 'The result, ready for winter — a person in black jeans stepping through a puddle in tan sheepskin boots, with the suede protector bottle beside them and copy reading safe on suede, nubuck and sheepskin',
    caption:
      'Ends on real use. A step through a puddle in the snow, the bottle in the corner and the one line every suede buyer checks: which materials it is safe on.',
  },
]

export const introParagraphs = [
  'Suede protector is a product people only think about after the damage. A spray bottle on a white background does not show what it does, because what it does is invisible until water hits the boot.',
  'The carousel was built for TikTok, where the feed is vertical and a product has about one swipe to earn attention. It opens on the comparison, walks through the two steps (spray, then let it dry), proves the claim with a glass of water poured over the toe, and ends with the boots out in the slush.',
  'Everything happens on the same pair of tan sheepskin boots, on the same wet stone, in the same winter light. Keeping one boot, one place and one season through all five slides makes the water test read as the outcome of the routine the viewer just swiped through, not a separate advert.',
]
