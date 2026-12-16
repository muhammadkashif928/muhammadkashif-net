import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('purse-cleaner-conditioner-amazon-listing-case-study')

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

export default function PurseCleanerConditionerAmazonListingCaseStudy() {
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
          Leather Hero came back to me with its second product after I designed the listing for its furniture salve. This one was a purse cleaner and conditioner kit: two bottles of four fluid ounces each, plus a microfiber cloth and a buffing pad. I designed the eight-image set for Amazon US. It was the second Leather Hero product I designed a set for, so the two listings share one visual language. This post walks through the set, with most of the time spent where it matters most: the main image.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero Purse Care Kit listing'}
          href={'/portfolio/leather-hero-purse-care-kit/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The furniture salve set was built around proving that a restoration product actually restores. The purse kit applied the same proof-first approach to a narrower buyer: someone with a leather handbag they care about and a worry about putting the wrong product on it. Same brand, one consistent visual language across both listings, and a wider range of leather.
        </p>
        <ul>
          <li><strong>Client:</strong> Leather Hero</li>
          <li><strong>Product:</strong> Purse Cleaner and Conditioner Kit, four fluid ounces each, with a microfiber cloth and pad</li>
          <li><strong>Marketplace:</strong> Amazon US</li>
          <li><strong>Scope:</strong> an eight-image listing set, including two main image candidates</li>
        </ul>

        <h2>The main image: lead with the bag</h2>
        <p>
          A main image has one job: win the click from a page of competitors. Everything else in the listing only gets seen if this frame earns the tap. Here it came down to two versions of the same kit.
        </p>
        <p>
          The first places a finished tan leather handbag behind the products. It costs a little room the bottles could have filled, but it buys the one thing a cold shopper needs first. At thumbnail size, before a word is read, the bag says this is for a purse like yours. All four pieces still read.
        </p>
        <p>
          The second removes the bag and enlarges the kit on plain white: two bottles, a pad, a rolled cloth and nothing competing. It is the more literal frame and answers exactly what ships.
        </p>
        <p>
          I recommended leading with the bag. In a purse care category the buyer is scanning for their problem, not counting bottles, and the frame that names the problem fastest wins the click. The product-only version became the second slot and a clean A/B challenger if the data ever says the context is costing more than it earns.
        </p>
        <PostFigure
          kind={'compare'}
          label={'TWO MAIN IMAGE CANDIDATES'}
          caption={'Both are on pure white. One names the use at a glance; the other shows the contents at their largest.'}
          items={[{ label: 'WITH A HANDBAG', note: 'Says purse care before a word is read; the kit still reads.', emphasis: true }, { label: 'PRODUCT ONLY', note: 'Largest view of what ships; kept as slot two and the test challenger.' }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'The chosen main image with a handbag, and the product-only alternate.'}
          items={[{ src: '/case-studies/leather-hero-purse/01-main-640.webp', alt: 'Leather Hero purse cleaner and conditioner bottles, microfiber pad and cloth in front of a tan leather handbag on white', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Main image' }, { src: '/case-studies/leather-hero-purse/01-main-alt-640.webp', alt: 'Leather Hero purse conditioner and cleaner bottles beside a microfiber pad and rolled cloth on a white background', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Alternate main' }]}
        />

        <h2>Cleaning and conditioning, one image each</h2>
        <p>
          The kit has two formulas, so each gets its own image and its own objection. The cleaning image catches the cleaner mid-spray, with foam lifting off a brown leather handbag. It answers &quot;will it actually lift grime?&quot; by showing the product working instead of stating deep cleaning as a claim.
        </p>
        <p>
          The conditioning image answers the next worry: after cleaning, will the leather dry out? The conditioner is worked into a brown leather bag with the microfiber pad, cream visible on the surface, under the promise that it restores and softens leather and helps prevent drying and cracking.
        </p>
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'The two formulas at work, followed by the before and after that proves the result.'}
          items={[{ src: '/case-studies/leather-hero-purse/02-cleaner-640.webp', alt: 'Deep cleaning formula: the purse cleaner sprayed onto a brown leather handbag with foam lifting grime', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Deep cleaning' }, { src: '/case-studies/leather-hero-purse/03-conditioner-640.webp', alt: 'Deep conditioning: the purse conditioner worked into a brown leather bag with a microfiber pad', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Deep conditioning' }, { src: '/case-studies/leather-hero-purse/04-before-after-640.webp', alt: 'An aged leather crossbody bag split down the middle, cracked and faded on the left, deep and supple on the right', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Before and after' }]}
        />

        <h2>The before and after: one bag, one frame</h2>
        <p>
          The centerpiece of the set is a single split frame of one aged leather crossbody. On the left, the bag as it came in: color gone flat, grain dried, surface cracking. On the right, the same bag after the kit: color back and grain supple. The metal clasp is the only thing unchanged.
        </p>
        <p>
          That unchanged clasp does quiet work. It shows the viewer it is the same bag, in the same light, from the same angle, so the leather is clearly what changed. This is the frame that turns &quot;restores and extends leather life&quot; from a line of copy into something the buyer can check. Where the furniture salve set proved the idea on wood, this one proves it on leather.
        </p>

        <h2>Accessories, formula and range</h2>
        <p>
          The last three images remove smaller doubts. The accessories image shows the grey waffle-weave microfiber cloth and the round buffing pad up close, presented as included, premium items. It ends the &quot;do I need to buy applicators too?&quot; hesitation.
        </p>
        <p>
          The natural formula image is for the buyer wary of what they put on an expensive bag. Coconut, palm leaves and beeswax frame the two bottles under the line naturally safe, fast and non-greasy, an ingredient answer to a safety question.
        </p>
        <p>
          The set closes on range. A spread of leather bags, including totes, crossbodies, a red clutch and a patterned satchel, says one kit covers the whole collection, so the buyer with more than one bag sees more than one reason to buy.
        </p>
        <PostFigure
          kind={'grid'}
          label={'ONE JOB PER SLOT'}
          caption={'The secondary images in buyer reading order, each answering one question a handbag owner asks.'}
          items={[{ label: 'DEEP CLEANING', note: 'Will it lift grime?' }, { label: 'DEEP CONDITIONING', note: 'Will it dry the leather out?' }, { label: 'BEFORE / AFTER', note: 'Does it actually restore?', emphasis: true }, { label: 'ACCESSORIES', note: 'Do I need to buy applicators?' }, { label: 'NATURAL FORMULA', note: 'Is it safe on an expensive bag?' }, { label: 'VERSATILE USES', note: 'Will it work on my other bags?' }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO LISTING'}
          caption={'The included accessories, the formula and the range of bags that close the set.'}
          items={[{ src: '/case-studies/leather-hero-purse/05-accessories-640.webp', alt: 'Premium microfiber accessories: a grey waffle-weave cloth and a round buffing pad included in the purse kit', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Accessories' }, { src: '/case-studies/leather-hero-purse/06-natural-640.webp', alt: 'Natural formula: the purse cleaner and conditioner bottles framed by coconut, palm leaves and beeswax', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Natural formula' }, { src: '/case-studies/leather-hero-purse/07-versatile-640.webp', alt: 'Versatility meets luxury care: a spread of leather bags including totes, crossbodies, a red clutch and a patterned satchel', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero — Versatile uses' }]}
        />

        <h2>What leather care brands can take from this</h2>
        <p>
          A purse care kit is sold to someone protecting an item they value. The set has to show the use, prove the result and settle safety worries.
        </p>
        <ul>
          <li><strong>Name the use in the main image:</strong> a bag behind the kit says purse care before any text is read</li>
          <li><strong>One image per formula:</strong> cleaner and conditioner each answer a different objection</li>
          <li><strong>Keep the before and after to one item:</strong> a split frame with unchanged hardware is easy to trust</li>
          <li><strong>Show what is included:</strong> cloths and pads in the box deserve their own slot</li>
          <li><strong>Close on range:</strong> many bags means many reasons to buy one kit</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/leather-product-main-image-mistakes/">How I Fix Leather Product Main Images That Fail on Amazon</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/how-to-hire-amazon-listing-designer/">How to Hire an Amazon Listing Designer: Freelancer vs Agency vs In-House</a></li>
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
          The Leather Hero purse care set rests on two decisions: a main image that says purse care at a glance, and a single split-frame before and after that lets the buyer check the result for themselves. The rest of the set answers one objection per image, from grime and dryness to applicators, ingredients and range. The full eight-image set, with both main image candidates, is on the Leather Hero purse care kit portfolio page. If you sell handbag or leather care products and want a set planned the same way, the listing design service page explains what is included.
        </p>
      </BlogLayout>
    </>
  )
}
