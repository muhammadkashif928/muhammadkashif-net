import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import { getBlogPost } from '@/data/blog'
import { services, getService, priceLabel, regularLabel } from '@/data/services'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('amazon-listing-design-cost')

// Prices are read from data/services.js, the same file Stripe charges from,
// so this page can never quote a price the checkout does not.
const amazonServices = services.filter((s) => s.slug !== 'custom-website')
const name = (slug) => {
  const t = getService(slug).title.toLowerCase()
  return t.replace(/\b\w/g, (c) => c.toUpperCase())
}
const price = (slug) => priceLabel(getService(slug))

export const metadata = createMetadata({
  title: `${post.title} | Muhammad Kashif`,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  imageAlt: post.imageAlt,
  keywords: [...post.tags, 'Amazon listing design cost', 'A+ Content design price', 'Amazon product image design price', 'Amazon infographic design cost'],
  type: 'article',
  publishedTime: post.publishedAt,
  modifiedTime: post.updatedAt,
})

export default function AmazonListingDesignCost() {
  return (
    <>
      <BlogStructuredData post={post} />
      <BlogLayout
        title={post.title}
        category={post.category}
        date={post.date}
        image={post.image}
        imageAlt={post.imageAlt}
        tags={post.tags}
        slug={post.slug}
      >
        <p>
          Ask most Amazon designers or agencies what a listing costs and the answer is “it depends, book a call.” That is partly honest, because scope really does vary. But it leaves brand owners unable to budget, unable to compare offers, and suspicious that the price depends on how big their company looks.
        </p>
        <p>
          So here are my actual prices, the same ones you pay at checkout on this site, followed by what pushes any designer’s quote up or down and how to compare offers fairly. The table below is pulled directly from my live service catalog, so it is always current.
        </p>

        <h2>My published prices</h2>
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>What you get</th>
              <th>Price</th>
              <th>Turnaround</th>
            </tr>
          </thead>
          <tbody>
            {amazonServices.map((s) => (
              <tr key={s.slug}>
                <td><a href={`/order/${s.slug}/`}>{name(s.slug)}</a></td>
                <td>{s.unit}</td>
                <td>
                  {priceLabel(s)}
                  {regularLabel(s) && <> <s>{regularLabel(s)}</s></>}
                </td>
                <td>{s.turnaround}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Where a price is shown struck through, that is the regular price and the service is currently discounted. “From” means the price covers the base scope described on the service page; anything beyond it, such as extra variations or additional products, is quoted after the brief is confirmed. Every service includes two revision rounds.
        </p>

        <h2>What each part of a listing actually is</h2>
        <p>
          The services above match the parts of an Amazon product page. Knowing what each one does makes it easier to decide what you need first.
        </p>
        <PostFigure
          kind='stack'
          label='THE PARTS OF AN AMAZON LISTING'
          caption='From the top of the page down. Most brands start with the main image and the image set, add A+ Content once Brand Registry is in place, and build the Brand Store when the catalog grows.'
          items={[
            { label: 'MAIN IMAGE', note: 'Wins the click in search results' },
            { label: 'IMAGE SET', note: 'Answers the buyer’s questions, one per image' },
            { label: 'BRAND STORY', note: 'Cross-sell carousel that keeps buyers in your brand' },
            { label: 'A+ CONTENT', note: 'Settles the last doubts below the fold' },
            { label: 'BRAND STORE', note: 'Your catalog, organized, and a destination for ads' },
          ]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='Pieces of real listings at these prices: a main image, a what’s-in-the-box image, an infographic and a before-and-after.'
          items={[
            { src: '/case-studies/eagle-shoe-care-shoe-cream/01-main-480.webp', alt: 'Eagle shoe cream main image: open jar of black cream with the lid leaning against it, brush and cloth, on white', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Main image' },
            { src: '/case-studies/eagle-shoe-care-shoe-cream/02-whats-in-the-box-480.webp', alt: 'Eagle Shoe Care what’s in the box image: shoe cream, applicator brush and buffing cloth, each labeled', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'What’s in the box' },
            { src: '/case-studies/leather-hero-boot-stretcher/02-calf-shaft-480.webp', alt: 'Leather Hero boot stretcher infographic: the stretcher inside a tooled cowboy boot with arrows showing the shaft widening', href: '/portfolio/leather-hero-boot-stretcher/', title: 'Infographic' },
            { src: '/case-studies/leather-hero-restoration-kit/03-sofa-before-after-480.webp', alt: 'Before and after of a black leather sofa, cracked and faded on the left, restored to deep black on the right', href: '/portfolio/leather-hero-restoration-kit/', title: 'Before and after' },
          ]}
        />
        <ul>
          <li><strong>{name('main-image-optimization')} ({price('main-image-optimization')}).</strong> The image that appears in search results. It has to follow Amazon’s strictest rules and still stand out at thumbnail size, which is why it is priced on its own.</li>
          <li><strong>{name('product-infographics')} ({price('product-infographics')}).</strong> The secondary images. Planned as one sequence, each answering a buying question: what is in the box, how it works, how big it is, how it compares.</li>
          <li><strong>A+ Content ({price('a-plus-content')}).</strong> The modules below the bullet points. Available to brand-registered sellers; my <a href="/amazon-premium-a-plus-content-vs-standard/">comparison of Standard and Premium A+</a> explains the difference.</li>
          <li><strong>{name('amazon-brand-story')} ({price('amazon-brand-story')}).</strong> The swipeable carousel above A+ Content that links to your other products.</li>
          <li><strong>{name('amazon-brand-store')} ({price('amazon-brand-store')}).</strong> A multi-page storefront for your whole catalog.</li>
          <li><strong>{name('full-listing-design')} ({price('full-listing-design')}).</strong> All of the above for one product, plus five lifestyle images, designed together by one person so it reads as one brand.</li>
        </ul>

        <h2>What pushes a quote up or down</h2>
        <p>
          These factors apply to any designer or agency you talk to, not just me. If two quotes differ a lot, the difference is usually somewhere on this list.
        </p>
        <ul>
          <li><strong>The state of your product photos.</strong> Clean, well-lit photos of every angle make everything faster. Phone photos on a kitchen counter mean retouching, 3D work or AI-built scenes before design can start.</li>
          <li><strong>Who plans the set.</strong> Adding text to images you have already planned is quick. Researching competitors, choosing what each image should say and writing the copy direction is the real work, and the part that most affects results.</li>
          <li><strong>Variations.</strong> A product in several colors or sizes needs consistent swatches and sometimes separate images per child listing.</li>
          <li><strong>Category complexity.</strong> Products with claims, sizing or compatibility questions, such as footwear, supplements or electronics, need more careful information design.</li>
          <li><strong>Mobile layouts.</strong> A+ Content shows a different layout on phones. Designing it properly rather than letting it shrink is extra work that many cheap offers skip.</li>
          <li><strong>Revisions and timelines.</strong> Rush delivery and open-ended revisions cost more everywhere.</li>
        </ul>

        <h2>How to compare offers fairly</h2>
        <p>
          The cheapest offers on freelance marketplaces and the most expensive agency retainers often describe the same deliverable in the same words. To compare them, ask each provider the same questions:
        </p>
        <PostFigure
          kind='compare'
          label='SAME HEADLINE, DIFFERENT JOB'
          caption='Both offers might say “7-image Amazon listing set.” What is behind the words is what you are paying for.'
          items={[
            { label: 'TEMPLATE SET', note: 'Your photos, a template layout, text you supply. Fast and cheap, but the thinking is left to you.' },
            { label: 'PLANNED SET', note: 'Competitor review, a reason for every slot, copy direction, mobile checks and compliant main image.' },
          ]}
        />
        <ul>
          <li>Who decides what each image says: you or them?</li>
          <li>Is the main image checked against Amazon’s current rules?</li>
          <li>Are images checked at phone size before delivery?</li>
          <li>How many revision rounds, and what counts as a revision?</li>
          <li>Do you get layered source files, or only final exports?</li>
          <li>Can they show finished work in your category?</li>
        </ul>
        <p>
          My guide on <a href="/how-to-hire-amazon-listing-designer/">how to hire an Amazon listing designer</a> goes further into freelancer, agency and in-house options.
        </p>

        <h2>Where to start on a limited budget</h2>
        <p>
          If you cannot do everything at once, spend in the order buyers see your listing. Fix the main image first, because nothing else matters if nobody clicks. Then the image set, because most buyers decide from the images alone. Add A+ Content once you have Brand Registry, and a Brand Store once you have enough products to fill one. Before spending anything, an <a href="/amazon-listing-audit-checklist/">honest listing audit</a> will tell you which part is actually holding you back.
        </p>

        <h2>Examples of finished work</h2>
        <p>
          Most of my clients sell shoe care, leather care and footwear on Amazon US. If you want to see what a full listing looks like at these prices, the <a href="/eagle-shoe-care-shoe-cream-listing-case-study/">Eagle shoe cream case study</a> walks through a complete set, and my <a href="/amazon-listing-design-shoe-care-brands/">shoe care listing guide</a> explains the approach behind it. Everything else is in the <a href="/my-portfolio/">portfolio</a>.
        </p>

        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-a-plus-content-strategy/">Amazon A+ Content Strategy</a></li>
          <li><a href="/amazon-storefront-design-guide/">Amazon Storefront Design Guide</a></li>
          <li><a href="/amazon-image-requirements-2026/">Amazon Image Requirements: The Complete Technical Specs Guide</a></li>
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
          Amazon listing design is not expensive because of the pixels. It is worth paying for when someone plans what every image has to say, in what order, for the buyer you are trying to win, and checks it on the screen that buyer actually uses. Whatever you budget, compare offers on that, not on the number of images, and spend in the order your buyers see the page.
        </p>
      </BlogLayout>
    </>
  )
}
