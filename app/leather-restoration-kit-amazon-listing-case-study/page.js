import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('leather-restoration-kit-amazon-listing-case-study')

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

export default function LeatherRestorationKitAmazonListingCaseStudy() {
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
          A kit is harder to sell in one frame than a single product. The buyer needs to see the whole system, and every extra piece competes for space at thumbnail size. Leather Hero&rsquo;s Leather Restoration Complete Kit for black leather has six pieces: a foam cleaner, a color restorer, a mink oil conditioner and a set of application tools. I designed the full Amazon US listing, eleven images including two main image candidates. This post walks through the set and the reasoning behind each slot.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero Restoration Kit listing'}
          href={'/portfolio/leather-hero-restoration-kit/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          This was the fourth Leather Hero product I worked on, after a furniture salve, a purse care kit and a boot stretcher. Like the first two, it is a care product, so the set leans on proof. Unlike them, it is a three-step system, so the set also has to teach the order of use.
        </p>
        <ul>
          <li><strong>Client:</strong> Leather Hero</li>
          <li><strong>Product:</strong> Leather Restoration Complete Kit, black, six pieces</li>
          <li><strong>Marketplace:</strong> Amazon US</li>
          <li><strong>Scope:</strong> a full listing set of eleven images, including two main image candidates</li>
        </ul>

        <h2>The main image: make the kit countable</h2>
        <p>
          I designed two main images. The first spreads every piece out on white with room around it: the box, the foam cleaner, the black color restorer, the mink oil tin, three sponges, a cloth, a brush and gloves. The second groups the same pieces tightly in front of the box, so the bottles and the tin read bigger.
        </p>
        <p>
          I recommended leading with the spread. In a kit, the count is the value. A buyer who can see the cleaner, the restorer, the mink oil and the tools separately understands what they are paying for before they click. The tighter version has more presence on a search page but lets pieces overlap, so it stayed as the A/B challenger.
        </p>
        <PostFigure
          kind={'compare'}
          label={'TWO MAIN IMAGE CANDIDATES'}
          caption={'Both are on white and both show the full kit. The spread wins because a shopper can count the pieces at thumbnail size.'}
          items={[{ label: 'SPREAD LAYOUT', note: 'Every piece separate and countable; the contents carry the value.', emphasis: true }, { label: 'TIGHT GROUPING', note: 'Bigger labels and more presence, but pieces overlap.' }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'The chosen spread layout and the tighter alternate kept for testing.'}
          items={[{ src: '/case-studies/leather-hero-restoration-kit/01-main-640.webp', alt: 'Leather Hero restoration kit laid out on white: box, foam cleaner, black color restorer, mink oil tin, sponges, cloth, brush and gloves', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Main image' }, { src: '/case-studies/leather-hero-restoration-kit/01-main-alt-640.webp', alt: 'The same six-piece leather restoration kit grouped tightly in front of its box on a white background', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Alternate main' }]}
        />

        <h2>Proof first: a bag, then a sofa</h2>
        <p>
          The two before and after images come straight after the main image, because proof is the strongest argument a restoration product has. The first shows one black tote bag split down the middle, scuffed and greyed on the left, deep black on the right. Restoring color becomes something the buyer sees, not reads.
        </p>
        <p>
          The second makes the same point at furniture scale. A cracked, faded black sofa is shown restored to deep black on the other half of the frame. It tells the buyer the kit is not only for small accessories. It handles the big job most of these buyers actually have.
        </p>
        <p>
          Next comes a grid of six close-ups: surface scuffs, deep scratches, UV fading, cracking and dryness, bolster wear and pigment loss. Whatever is wrong with the buyer&rsquo;s leather, it is on the list, so they can find their own problem before reading any copy.
        </p>
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'The two proof images and the grid of everyday wear the kit addresses.'}
          items={[{ src: '/case-studies/leather-hero-restoration-kit/02-bag-before-after-640.webp', alt: 'A black leather tote bag split down the middle, scuffed and faded on the left, restored deep black on the right', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Bag before and after' }, { src: '/case-studies/leather-hero-restoration-kit/03-sofa-before-after-640.webp', alt: 'A black leather sofa, cracked and faded on the left half and restored to deep black on the right half', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Sofa before and after' }, { src: '/case-studies/leather-hero-restoration-kit/04-everyday-wear-640.webp', alt: 'Fixes everyday leather wear: six close-up panels of scuffs, scratches, UV fading, cracking, bolster wear and pigment loss', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Everyday wear' }]}
        />

        <h2>Teaching the routine in three images</h2>
        <p>
          A three-step kit fails if the buyer does not understand why there are three steps. I gave each step its own image, in order, with a hand doing the work.
        </p>
        <p>
          Step one is cleaning. A hand pumps foam cleaner onto a worn black armrest. It shows the cleaner is a real prep step, not filler in the box, and why the restorer works better after it. Step two is restoring. A sponge leaves a deep black patch on faded leather while the other hand holds up the color restorer jar, so the buyer sees a live before and after inside one frame and knows which piece does it. Step three is conditioning. An open mink oil tin sits beside a hand buffing the leather to a satin sheen, which answers the worry with any color product: will it feel stiff or painted?
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THE THREE-STEP ROUTINE'}
          caption={'Each step gets its own image, in the order the buyer will use the kit.'}
          items={[{ label: '1. CLEAN', note: 'Foam cleaner lifts grime and preps the surface' }, { label: '2. RESTORE', note: 'Color restorer brings back deep black', emphasis: true }, { label: '3. CONDITION', note: 'Mink oil softens and adds a satin finish' }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'Clean, restore and condition, one image per step.'}
          items={[{ src: '/case-studies/leather-hero-restoration-kit/05-clean-640.webp', alt: 'Deep cleaning foam action: a hand pumping foam cleaner onto a worn black leather armrest', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Step 1, clean' }, { src: '/case-studies/leather-hero-restoration-kit/06-restore-640.webp', alt: 'A hand applying black color restorer with a sponge, leaving a deep black patch on faded leather, with the jar held up', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Step 2, restore' }, { src: '/case-studies/leather-hero-restoration-kit/07-condition-640.webp', alt: 'An open mink oil tin beside a hand buffing black leather with a sponge to a satin finish', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero — Step 3, condition' }]}
        />

        <h2>Closing the set: furniture, tools and contents</h2>
        <p>
          The last three images widen the use case and remove the final doubts. The furniture image shows four numbered panels: a black leather sofa, a recliner, a dining chair and an ottoman. One kit covers the whole room, not just the piece that sent the buyer searching.
        </p>
        <p>
          The tools image removes the question of what else to buy. Applicator pads, a microfiber cloth, a detail brush and a pair of gloves are each labeled with a count. Everything needed to start the job comes in the box.
        </p>
        <p>
          The set ends on a what&rsquo;s included checklist on black, with every item labeled with its size or count. A buyer comparing kits can line this one up against the others in one glance.
        </p>
        <WorkThumbs
          label={'FROM THE LEATHER HERO SET'}
          caption={'The closing images: furniture, the application tools and everything in the box.'}
          items={[{ src: '/case-studies/leather-hero-restoration-kit/08-furniture-640.webp', alt: 'Four numbered panels of a black leather sofa, recliner, dining chair and ottoman', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: Furniture' }, { src: '/case-studies/leather-hero-restoration-kit/09-tools-640.webp', alt: 'Three applicator pads, a microfiber cloth, a detail brush and a pair of gloves, each labeled', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: Application tools' }, { src: '/case-studies/leather-hero-restoration-kit/10-whats-included-640.webp', alt: 'Color restorer, foam cleaner, mink oil, cloth, gloves, brush and sponges, each labeled with its size or count', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: What’s included' }]}
        />

        <h2>What leather care brands can take from this</h2>
        <p>
          Kits need more planning than single products, because the set has to show contents, proof and order of use without crowding any one image.
        </p>
        <ul>
          <li><strong>Make the main image countable:</strong> space between pieces lets a shopper see the value</li>
          <li><strong>Put proof right after the main image:</strong> a believable before and after is the strongest image a restorer has</li>
          <li><strong>Show proof at the scale of the real job:</strong> a sofa says more than a wallet for a furniture product</li>
          <li><strong>One image per step:</strong> a routine is easier to trust when each step is shown</li>
          <li><strong>End on a checklist:</strong> comparison shoppers want sizes and counts in one place</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/leather-product-main-image-mistakes/">How I Fix Leather Product Main Images That Fail on Amazon</a></li>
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
          The Leather Hero restoration kit set runs in a clear order: a countable main image, proof on a bag and then a sofa, a grid of the problems it fixes, three images for the three steps, and a close on furniture, tools and contents. Each image does one job for a buyer deciding whether a kit can fix their leather. The full eleven-image set, with both main image candidates, is on the Leather Hero restoration kit portfolio page. If you sell a leather care kit and want a set planned the same way, the listing design service page explains what is included.
        </p>
      </BlogLayout>
    </>
  )
}
