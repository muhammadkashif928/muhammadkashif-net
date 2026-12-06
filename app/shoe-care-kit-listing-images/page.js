import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('shoe-care-kit-listing-images')

export const metadata = createMetadata({
  title: `${post.title} | Muhammad Kashif`,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  imageAlt: post.imageAlt,
  keywords: post.tags,
  type: 'article',
  publishedTime: post.publishedAt,
  modifiedTime: post.updatedAt,
})

export default function ShoeCareKitListingImages() {
  return (
    <>
      <BlogStructuredData post={post} />
      <BlogLayout
        title={post.title}
        category={post.category}
        date={post.date}
        image={post.image}
        imageAlt={post.imageAlt}
        imageCaption={post.imageCaption}
        service={post.service}
        tags={post.tags}
        slug={post.slug}
      >
        <p>
          A shoe care kit is bought by counting. A buyer looking at two leather care kits on Amazon will compare them piece by piece: does this one have a horsehair brush, does that one include a conditioner, is the cloth microfiber or cotton? If your images make that comparison hard, the buyer picks the kit whose contents they can understand fastest, even if yours is better value. This post covers how I design Amazon listings for shoe and leather care kits, from the main image to the A+ Content, using the same approach as the kit carousels and listings in my portfolio for Eagle Shoe Care and Leather Hero.
        </p>

        <h2>Why kits are judged differently from single products</h2>
        <p>
          A single tin of cream is judged on one question: will it work on my shoes? A kit is judged on three. What exactly is in it, what does each piece do, and is it worth more than buying the pieces I actually need separately?
        </p>
        <p>
          Most kit listings answer only the first question, usually with a crowded flat lay where everything is visible and nothing is explained. The buyer can see a brush, a tin, a bottle and a cloth, but not which brush, which product, or why they come together. That leaves the buyer doing the work, and buyers on Amazon rarely do the work.
        </p>
        <ul>
          <li><strong>Contents:</strong> a clear count and a name for every piece</li>
          <li><strong>Purpose:</strong> what each piece does and which material it is for</li>
          <li><strong>Value:</strong> why the pieces belong together as one routine</li>
        </ul>

        <h2>The main image: a tidy bundle, not a pile</h2>
        <p>
          The main image has to follow Amazon’s rules: a pure white background, only the items that come in the box, and no added text. Within those rules, arrangement is everything. A kit spread randomly across the frame looks cheap and makes each piece small. A tidy, overlapping arrangement with the hero product at the front looks considered and keeps each piece readable at thumbnail size.
        </p>
        <p>
          Put the main product, usually the cleaner, conditioner or cream, in front and largest. Arrange tools around it in a way that suggests the order they are used. If the kit comes in a box or bag that buyers value, show it behind the contents rather than hiding the contents inside it.
        </p>
        <p>
          Then check the image at the size it appears in search results on a phone. If you cannot count the pieces at that size, simplify the arrangement.
        </p>
        <WorkThumbs
          label='FROM MY WORK'
          caption='Two kit main images I designed: every included piece is visible and nothing hides behind the packaging.'
          items={[{ src: '/case-studies/eagle-shoe-care-shoe-cream/01-main-640.webp', alt: 'Open jar of black Eagle shoe cream with its gold lid, an applicator brush and a folded buffing cloth on white', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Main image' }, { src: '/case-studies/leather-hero-restoration-kit/01-main-640.webp', alt: 'Leather Hero restoration kit box with cleaner, color restorer, mink oil, sponges, cloth, brush and gloves on white', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: Main image' }]}
        />

        <h2>The what’s-in-the-box image does the counting for the buyer</h2>
        <p>
          This is the most important image in a kit listing and it should come straight after the main image. Lay out every piece with space around it, and label each one with its real name and a short phrase about what it does. Use the same names as the title and bullets, so the buyer can match them without thinking.
        </p>
        <p>
          A dark surface such as wood or slate often works well here, because it separates this image visually from the white main image and makes metal tins, wooden brushes and light cloths stand out. Keep labels short enough to read on a phone. A label that needs zooming is a label nobody reads.
        </p>
        <PostFigure
          kind='compare'
          label='SAME KIT, TWO LAYOUTS'
          caption='Buyers compare kits piece by piece. A labeled layout lets them count and understand the contents in one glance instead of guessing from a pile.'
          items={[{ label: 'FLAT PILE', note: 'Everything visible, nothing named. The buyer cannot tell the conditioner from the cleaner or the brush type.' }, { label: 'LABELED LAYOUT', note: 'Each piece spaced, named and given a one-line job, using the same names as the title and bullets.' }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='What’s-in-the-box images for Eagle Shoe Care and Leather Hero, with every piece named.'
          items={[{ src: '/case-studies/eagle-shoe-care-shoe-cream/02-whats-in-the-box-640.webp', alt: 'Infographic naming the black shoe cream, precision applicator and buffing cloth with arrows on dark wood', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: What’s in the box' }, { src: '/case-studies/leather-hero-restoration-kit/10-whats-included-640.webp', alt: 'Color restorer, foam cleaner, mink oil, cloth, gloves, brush and sponges, each labeled with its size or count', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: What’s included' }]}
        />

        <h2>Turn the pieces into a routine</h2>
        <p>
          Once the buyer knows what is in the box, show how the pieces work together. A short step sequence, usually clean, condition, polish or protect, then buff, turns a collection of products into a routine the buyer can picture doing on a Sunday afternoon.
        </p>
        <p>
          Each step should show the actual piece in use on real leather, with a short headline. Keep the number of steps honest. If the kit genuinely has four steps, show four; inventing extra steps to look thorough makes the routine feel like a chore. On social carousels the same sequence works well as vertical slides, which is how the Eagle boot care kit carousel in my portfolio is built.
        </p>
        <PostFigure
          kind='sequence'
          label='A TYPICAL LEATHER CARE KIT ROUTINE'
          caption='Each step shows one piece doing one job. The sequence is what makes a kit feel like a complete solution instead of a bag of accessories.'
          items={[{ label: 'CLEAN', note: 'Saddle soap or cleaner with the applicator' }, { label: 'CONDITION', note: 'Oil or conditioner worked into the leather' }, { label: 'BRUSH', note: 'Horsehair brush to even the finish', emphasis: true }, { label: 'BUFF', note: 'Cloth for the final shine' }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='Three steps from the Eagle saddle soap kit carousel, one action per slide.'
          items={[{ src: '/case-studies/eagle-saddle-soap-kit-carousel/02-step-brush-720.webp', alt: 'Saddle soap carousel slide showing the brushing step on a leather boot', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle saddle soap kit: Brush' }, { src: '/case-studies/eagle-saddle-soap-kit-carousel/03-step-scrub-720.webp', alt: 'Saddle soap carousel slide showing the scrubbing step on a leather boot', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle saddle soap kit: Scrub' }, { src: '/case-studies/eagle-saddle-soap-kit-carousel/04-step-wipe-720.webp', alt: 'Saddle soap carousel slide showing the wiping step on a leather boot', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle saddle soap kit: Wipe' }]}
        />

        <h2>Give the tools their own moment</h2>
        <p>
          Buyers tend to see the liquids and creams as the real product and the tools as free extras. That undervalues the kit. A genuine horsehair brush, a quality applicator or a lint-free microfiber cloth are reasons to choose your kit, so give at least one of them a dedicated image.
        </p>
        <p>
          Show the tool close up, with the details that matter: the bristles, the wooden handle, the texture of the cloth. Add a few short benefit labels such as soft, lint free or reusable, but only those the brand can stand behind. If a piece is in the box, the buyer should understand why.
        </p>
        <WorkThumbs
          label='FROM MY WORK'
          caption='Tools given their own image in the Leather Hero and Eagle listings.'
          items={[{ src: '/case-studies/leather-hero-restoration-kit/09-tools-640.webp', alt: 'Three applicator pads, a microfiber cloth, a detail brush and a pair of gloves, each labeled', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: Application tools' }, { src: '/case-studies/eagle-shoe-care-shoe-cream/08-buffing-cloth-640.webp', alt: 'Hands pulling a white cloth across a black dress shoe, with icons for super soft, lint free and reusable', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Buffing cloth' }]}
        />

        <h2>Be clear about materials</h2>
        <p>
          Kits often mix products for different materials, such as a suede eraser in a general leather kit, or include products that are not suitable for some leathers. Buyers who own expensive boots or bags worry about damage, and that worry stops sales.
        </p>
        <p>
          Use one image to show which pieces are for which materials, with real leather, suede and nubuck swatches or photos. Say clearly what the kit is not for if that applies. Honesty here prevents returns and the kind of review that says the product ruined my shoes.
        </p>

        <h2>A+ Content and comparison charts for kit ranges</h2>
        <p>
          If the brand sells more than one kit, a comparison chart in A+ Content is one of the most useful things you can build. Many buyers are not sure whether they need a basic shine kit, a full conditioning kit or a suede kit. A chart that compares contents, materials and tasks keeps them inside your range while they decide.
        </p>
        <p>
          Above the chart, use modules that repeat the story in more depth: what the kit does, every piece and its job, the formula, and a believable before-and-after on a real item. Build a separate mobile layout, since that is the version most shoppers see.
        </p>
        <PostFigure
          kind='stack'
          label='A+ MODULES FOR A CARE KIT'
          caption='The comparison chart at the end helps buyers choose the right kit from your range instead of leaving to compare elsewhere.'
          items={[{ label: 'THE PROMISE', note: 'What the kit restores or protects' }, { label: 'EVERY PIECE', note: 'Each item mapped to its job' }, { label: 'THE PROOF', note: 'Before-and-after on a real item' }, { label: 'THE ROUTINE', note: 'Steps in order' }, { label: 'COMPARE KITS', note: 'Contents and materials side by side' }]}
        />


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/amazon-infographic-design-best-practices/">Amazon Infographic Design: 7 Best Practices for Side Images That Convert</a></li>
        </ul>


        <h2>Frequently Asked Questions</h2>
        {post.faqs.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}

        <h2>Conclusion</h2>
        <p>
          A kit listing succeeds when the buyer can count the pieces, understand each one and picture using them together, all within a few swipes. Arrange the main image so the bundle reads at thumbnail size, let a labeled what’s-in-the-box image do the counting, show the routine step by step, and give the tools enough attention that they feel like value rather than filler. Do that and your kit stops competing on piece count alone.
        </p>
      </BlogLayout>
    </>
  )
}
