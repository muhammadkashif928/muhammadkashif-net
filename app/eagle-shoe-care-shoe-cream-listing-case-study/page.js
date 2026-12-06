import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('eagle-shoe-care-shoe-cream-listing-case-study')
const DIR = '/case-studies/eagle-shoe-care-shoe-cream'

export const metadata = createMetadata({
  title: `${post.title} | Muhammad Kashif`,
  description: post.excerpt,
  path: `/${post.slug}/`,
  image: post.image,
  imageAlt: post.imageAlt,
  keywords: [...post.tags, 'Eagle Shoe Care', 'shoe cream Amazon listing', 'Amazon listing case study'],
  type: 'article',
  publishedTime: post.publishedAt,
  modifiedTime: post.updatedAt,
})

export default function EagleShoeCreamListingCaseStudy() {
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
        tags={post.tags}
        slug={post.slug}
      >
        <p>
          Shoe cream is a commodity on Amazon. Search for it and you get a grid of closed tins on white backgrounds, and a buyer has almost nothing to tell one from the next except price and star rating. When Eagle Shoe Care asked me to design the full listing for their black Premium Shoe Cream, the brief was simple to state and hard to do: make this jar the obvious choice in a row of jars that all look the same.
        </p>
        <p>
          This post walks through the finished set, slot by slot, and explains the decision behind each image. The full gallery, both main image candidates and the A+ Content in desktop and mobile frames are on the <a href="/portfolio/eagle-shoe-care-shoe-cream/">Eagle shoe cream portfolio page</a>.
        </p>

        <ProjectLinks brand='Eagle Shoe Care' name='Eagle Shoe Cream listing' href='/portfolio/eagle-shoe-care-shoe-cream/' site='https://www.eagleshoecare.com/' service='full-listing-design' />

        <h2>The project at a glance</h2>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> Premium Shoe Cream in black, with an applicator brush and buffing cloth</li>
          <li><strong>Marketplace:</strong> Amazon US</li>
          <li><strong>Scope:</strong> two main image candidates, eight secondary images, and A+ Content with separate desktop and mobile layouts</li>
        </ul>

        <h2>Finding the reason to choose this jar</h2>
        <p>
          Before designing anything, I look for the one thing a listing can show that its competitors do not. Here it was in the box. Most shoe creams are sold as a tin on its own. This one came with a wooden applicator brush and a buffing cloth: everything a buyer needs to do the job, with nothing else to order.
        </p>
        <p>
          That made the whole set’s strategy clear. The bundle is the reason to buy, so the bundle has to be visible from the very first image, at thumbnail size, before the buyer reads a word.
        </p>

        <h2>The main image: open the jar, show the bundle</h2>
        <p>
          Both main image candidates show the jar open, so the buyer sees the cream itself rather than a lid. The brush and cloth sit beside it. Everything stays within Amazon’s main image rules: pure white background, only included items, no text or badges.
        </p>
        <p>
          The primary version leans the lid against the jar and spreads the cloth behind. The alternate stands the lid face-on, so the words Shoe Cream and Black read larger at thumbnail size. I recommended leading with the primary, because it shows all three pieces most clearly, and keeping the alternate as the challenger in an Amazon <a href="/amazon-image-split-testing-guide/">Manage Your Experiments test</a>. Testing is how you settle a main image question with evidence instead of opinion.
        </p>

        <WorkThumbs
          label='FROM THE EAGLE SHOE CREAM LISTING'
          caption='The primary main image and the alternate kept for testing.'
          items={[
            { src: '/case-studies/eagle-shoe-care-shoe-cream/01-main-640.webp', alt: 'Open jar of black Eagle shoe cream with its gold lid, an applicator brush and a folded buffing cloth on white', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Main image' },
            { src: '/case-studies/eagle-shoe-care-shoe-cream/01-main-alt-640.webp', alt: 'Eagle shoe cream jar with the gold lid facing the camera, plus the applicator brush and buffing cloth on white', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Alternate main' },
          ]}
        />

        <h2>The secondary images, in the order buyers read them</h2>
        <p>
          The set follows the proof-first sequence I use for shoe care, described in my <a href="/amazon-listing-design-shoe-care-brands/">guide to listing design for shoe care brands</a>. Each image has one job.
        </p>
        <figure>
          <img src={`${DIR}/02-whats-in-the-box-1000.jpg`} alt="What’s in the box: black shoe cream, a precision applicator brush and a buffing cloth on a dark wooden surface, each labeled with an arrow" width="1000" height="1000" loading="lazy" />
          <figcaption className="pf-caption">What’s in the box: three arrows, three names, so the buyer knows nothing else is needed.</figcaption>
        </figure>
        <PostFigure
          kind='grid'
          label='ONE JOB PER SLOT'
          caption='The eight secondary images in buyer reading order. The proof arrives early; the extras and the lifestyle scene close the set for buyers who keep swiping.'
          items={[
            { label: 'WHAT’S IN THE BOX', note: 'Turns the bundle into a list' },
            { label: 'BEFORE / AFTER', note: 'The result, shown not claimed', emphasis: true },
            { label: 'CONDITIONS LEATHER', note: 'Answers “is it just color?”' },
            { label: 'BENEFITS', note: 'Four reasons in one scan' },
            { label: 'BUFF TO SHINE', note: 'The last step and the finish' },
            { label: 'VERSATILE USE', note: 'Bags, jackets, belts, wallets' },
          ]}
        />
        <p>
          <strong>What’s in the box.</strong> Dark wood, three arrows, three names. It turns the bundle into a list so the buyer knows the brush and cloth are included.
        </p>
        <p>
          <strong>Before and after.</strong> This is the proof slot, and it comes second on purpose. One pair of black cap-toe boots, the same light and the same angle: scratched and dull on the left, covered and shining on the right. The result is shown, not claimed, and because both sides are clearly the same boots, it reads as believable.
        </p>
        <p>
          <strong>Conditions the leather.</strong> Buyers often wonder whether a cream is just color sitting on top of the leather. A hand working the cream in with the brush, plus a close-up circle of the grain, answers that.
        </p>
        <figure>
          <img src={`${DIR}/05-benefits-1000.jpg`} alt="Shoe cream benefits: color restoration, high gloss, scuff coverage and long-lasting care, each with an icon, beside a boot being polished" width="1000" height="1000" loading="lazy" />
          <figcaption className="pf-caption">Four benefits, four icons, readable by a buyer skimming on a phone.</figcaption>
        </figure>
        <p>
          <strong>Benefits.</strong> Color, gloss, scuff coverage and long-lasting care. Each gets an icon so a buyer skimming on a phone gets the point without reading the copy.
        </p>
        <p>
          <strong>Buff to shine.</strong> A hand buffing a boot with the included cloth shows the final step and the finish the buyer is paying for.
        </p>
        <p>
          <strong>Versatile use.</strong> A tote, a messenger bag, a jacket, a belt and a wallet next to the boots. One jar covers more than one pair of shoes, which makes the price easier to justify.
        </p>
        <p>
          <strong>The buffing cloth.</strong> The cloth gets its own slot, soft, lint free and reusable, so it reads as a real tool rather than a throw-in. If something is in the box, it should earn its place in the price.
        </p>
        <p>
          <strong>Lifestyle.</strong> The set closes on a hand-shine in progress on a wooden shoeshine box, with no text. It is the image a buyer remembers when they compare listings.
        </p>

        <WorkThumbs
          label='FROM THE EAGLE SHOE CREAM LISTING'
          caption='Proof, versatility, the cloth and the lifestyle image from the same set.'
          items={[
            { src: '/case-studies/eagle-shoe-care-shoe-cream/03-before-after-640.webp', alt: 'Two black leather boots side by side, the left scuffed and dull, the right polished, under a Before and After headline', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Before and after' },
            { src: '/case-studies/eagle-shoe-care-shoe-cream/07-versatile-use-640.webp', alt: 'Black leather bag, jacket, belt, wallet and boots grouped under a Versatile Use headline', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Versatile use' },
            { src: '/case-studies/eagle-shoe-care-shoe-cream/08-buffing-cloth-640.webp', alt: 'Hands pulling a white cloth across a black dress shoe, with icons for super soft, lint free and reusable', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Buffing cloth' },
            { src: '/case-studies/eagle-shoe-care-shoe-cream/09-lifestyle-640.webp', alt: 'Hands buffing a black dress shoe on a wooden shoe box with the open cream jar behind it', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Lifestyle' },
          ]}
        />

        <h2>The A+ Content: the same story, for the last doubts</h2>
        <p>
          The images win the click; A+ Content helps settle the decision. It sits below the fold, where a buyer who is nearly convinced scrolls to check one last thing. I built five modules in the order those doubts arrive:
        </p>
        <PostFigure
          kind='stack'
          label='FIVE A+ MODULES'
          caption='Each module answers one question. The mobile version uses the same five modules, rebuilt rather than shrunk.'
          items={[
            { label: 'WHAT IT DOES', note: 'Restore rich black color and shine' },
            { label: 'WHAT’S IN THE BOX', note: 'Cream, brush and cloth' },
            { label: 'WHAT IT’S MADE OF', note: 'Natural carnauba wax formula' },
            { label: 'DOES IT WORK', note: 'A dull boot next to the same boot restored' },
            { label: 'OVER TIME', note: 'Color, softness, shine and protection' },
          ]}
        />
        <p>
          Amazon shows a different A+ layout on phones, so the mobile version was rebuilt rather than scaled down. Headlines moved into gold bars, the problem list moved under the boots instead of beside them, and the four benefit tiles became a two-by-two grid that still reads at phone width. Most shoppers will see that version, so it gets the same care as the desktop. More on that in <a href="/mobile-first-amazon-listing-design/">mobile-first Amazon listing design</a>.
        </p>

        <WorkThumbs
          label='FROM THE EAGLE SHOE CREAM LISTING'
          caption='The top of the A+ Content.'
          items={[
            { src: '/case-studies/eagle-shoe-care-shoe-cream/aplus-desktop-top.webp', alt: 'Top of the Eagle shoe cream A+ Content page as seen on desktop', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: A+ Content' },
          ]}
        />

        <h2>What other shoe care brands can take from this</h2>
        <ul>
          <li><strong>Find the one visible difference and lead with it.</strong> Here it was the bundle. For another product it might be the color range, the applicator or the size.</li>
          <li><strong>Put proof second, not seventh.</strong> A believable before-and-after is the strongest image in this category. Do not bury it.</li>
          <li><strong>Give included tools a slot.</strong> A brush or cloth that is never shown is a cost the buyer cannot see.</li>
          <li><strong>Design two main images and test them.</strong> It is the cheapest way to replace opinion with evidence.</li>
          <li><strong>Build A+ for mobile separately.</strong> The phone layout is the one most buyers see.</li>
        </ul>
        <p>
          If you sell a shoe care or leather care product and want a set planned the same way, you can see what each part costs in my <a href="/amazon-listing-design-cost/">Amazon listing design pricing guide</a>, or look at the other leather work in my <a href="/my-portfolio/">portfolio</a>.
        </p>

        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/leather-product-main-image-mistakes/">How I Fix Leather Product Main Images That Fail on Amazon</a></li>
          <li><a href="/amazon-a-plus-content-strategy/">Amazon A+ Content Strategy</a></li>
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
          The Eagle shoe cream set works because every image has one job and the jobs come in the order a buyer’s questions do. Show the bundle, prove the result, explain what it does to the leather, and then let the extras and the lifestyle scene finish the story. None of it depends on a big photo shoot. It depends on deciding, before any design starts, what the buyer needs to see to pick this jar over the one next to it.
        </p>
      </BlogLayout>
    </>
  )
}
