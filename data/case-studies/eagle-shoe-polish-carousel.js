// ═══════════════════════════════════════════════════════════════════
// ── RESULTS ── Edit here when Eagle Shoe Care sends performance data.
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
  client: 'Eagle Shoe Care',
  product: 'Premium Wax Shoe Polish — Black',
  category: 'Shoe Care — Shoe Polish',
  format: '9:16 vertical, 5 slides',
  scope: 'Lifestyle Carousel — 5 Slides',
  published: 'Dec 9, 2026',
  publishedISO: '2026-12-09',
  slug: 'eagle-shoe-polish-carousel',
  path: '/portfolio/eagle-shoe-polish-carousel/',
}

const DIR = '/case-studies/eagle-shoe-polish-carousel'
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
  alt: 'Two black leather boots on a white marble counter — a boot with a scuffed, faded toe labelled before beside a polished boot labelled after',
}

// The carousel, in swipe order. `slot` = the slide's job.
export const slides = [
  {
    ...slide('01-cover'),
    slot: '01 — THE HOOK',
    alt: 'Bring back the shine — a scuffed black boot labelled before beside a polished one labelled after, with a hand holding up the Eagle Premium Wax Shoe Polish tin and another holding a yellow cloth',
    caption:
      'Opens on the result. The scuffed toe and the polished toe sit side by side, and the tin is held up to the camera so the label reads in the first frame.',
  },
  {
    ...slide('02-step-apply'),
    slot: '02 — STEP 1, APPLY',
    alt: 'Step 1, apply the polish — a hand rubbing black wax polish into the scuffed toe of a boot with a yellow cloth, with the open Eagle polish tin in front',
    caption:
      'The product at work. The open tin shows the black wax, the cloth carries it to the leather, and the scuffs are still visible where it has not reached yet.',
  },
  {
    ...slide('03-step-dry'),
    slot: '03 — STEP 2, DRY',
    alt: 'Step 2, let it dry — the boot standing on the marble counter with a soft, matte toe while the polish sets, next to the open Eagle polish tin',
    caption:
      'The wait gets its own slide. The scuffs have faded but the toe is still matte, so the buyer can see that the shine comes from the next step.',
  },
  {
    ...slide('04-step-buff'),
    slot: '04 — STEP 3, BUFF',
    alt: 'Step 3, buff to a shine — two hands pulling a clean cream cloth across the toe of the black boot, which now has a bright shine',
    caption:
      'The shine arrives. Same boot, same angle as the slide before, and a clean cream cloth in place of the yellow one, so the change on the toe is easy to spot.',
  },
  {
    ...slide('05-result'),
    slot: '05 — THE RESULT',
    alt: 'Shine restored — hands tying the laces of a polished black boot on a wooden step stool, with the Eagle Premium Wax Shoe Polish tin beside it',
    caption:
      'Ends with the boots back on. The scene leaves the counter for a wooden step and a concrete floor, with two words of copy and the closed tin in the frame.',
  },
]

export const introParagraphs = [
  'Shoe polish is a familiar product, and that is the difficulty. Most tins look alike on a white background, and the thing the buyer wants, the shine, is not in the tin at all. It only appears on the leather, after the last step.',
  'The carousel shows that happening in five vertical slides: the before-and-after with the tin in hand, one slide each for apply, dry and buff, and the finished boots being laced up.',
  'The three steps stay on one marble counter in the same light, with the tin in the same spot. What changes is the toe of the boot: scuffed, then matte, then shining. The last slide moves to a new setting because the job is done and the boots are ready to wear.',
]
