import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('leather-cleaner-conditioner-carousel-case-study')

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

export default function LeatherCleanerConditionerCarouselCaseStudy() {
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
          A cleaner and a conditioner sold together are easy to undersell. Shown side by side on white, they look like two bottles, and the buyer has to work out alone that one comes before the other and why they need both. When Leather Hero asked me to design a vertical carousel for their Premium Leather Care Kit, I treated it as a routine to teach rather than a product to display. This post walks through the seven slides, why each one sits where it does, and what other leather care brands selling a two-step kit can borrow from the approach.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero Care Kit carousel'}
          href={'/portfolio/leather-hero-care-kit-carousel/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The client was Leather Hero. The product was their Premium Leather Care Kit: a Leather Cleaner spray, a Leather Conditioner, an applicator pad and a microfiber towel, packed in a black box. The deliverable was a lifestyle carousel of seven slides in a 9:16 vertical format.
        </p>
        <p>
          The bottle labels name furniture, car seats, purses and shoes as uses. I picked one of those, a beige leather car seat, and used it as the subject on every slide. Light leather shows dirt clearly, which matters when the whole story is about getting it clean.
        </p>
        <ul>
          <li><strong>Client:</strong> Leather Hero</li>
          <li><strong>Product:</strong> Premium Leather Care Kit with cleaner, conditioner, applicator pad and towel</li>
          <li><strong>Format:</strong> lifestyle carousel, seven vertical 9:16 slides</li>
          <li><strong>Setting:</strong> one beige leather car seat, from dirty to clean</li>
        </ul>

        <h2>The promise and the box</h2>
        <p>
          The cover names the promise in three words: Clean and Condition, under a gold pill that reads 2-Step Leather Care, with the line Restore the look and feel of your leather. Both bottles lie on the beige seat with the grey towel and the round applicator pad. At the bottom, a row of pills under Safe for All Leather lists furniture, car seats, purses and shoes, so the buyer&rsquo;s first question, will it work on mine, is answered before they swipe.
        </p>
        <p>
          The second slide turns the kit into a checklist. The headline is Everything You Need, with the box, both bottles, the pad and the folded towel in one frame. Underneath, four gold ticks list the contents: Leather Cleaner, Leather Conditioner, Applicator Pad, Microfiber Towel. Nothing reads as an extra purchase.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The cover, the what\'s-inside checklist and the first step on the dirty seat.'}
          items={[{ src: '/case-studies/leather-hero-care-kit-carousel/01-cover-720.webp', alt: 'Clean and condition cover slide: Leather Hero cleaner and conditioner bottles on a beige leather car seat with a grey towel and pad, and pills for furniture, car seats, purses and shoes', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — The promise' }, { src: '/case-studies/leather-hero-care-kit-carousel/02-whats-inside-720.webp', alt: 'Everything you need slide: the Leather Hero Premium Leather Care Kit box with both bottles, an applicator pad and a towel, above a four-item checklist', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — What\'s inside' }, { src: '/case-studies/leather-hero-care-kit-carousel/03-step-spray-720.webp', alt: 'Step 1, spray it on: a hand spraying Leather Hero Leather Cleaner onto a visibly dirty beige leather car seat', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — Step 1, spray' }]}
        />

        <h2>Four steps in the order you use them</h2>
        <p>
          Step 1 is Spray It On. A hand sprays the Leather Cleaner onto a seat that is visibly grubby, with grey marks across the cushion. The instruction is direct: spray Leather Cleaner directly onto the dirty leather surface.
        </p>
        <p>
          Step 2 is Wipe It Clean, and it is the first visible result. A hand wipes the seat with the grey towel, and a white arrow follows the clean stripe the towel leaves behind. The cleaner earns its place here, before the conditioner even appears.
        </p>
        <p>
          Step 3 is Apply Conditioner. The second bottle is tipped over the applicator pad, and a small pool of cream sits in the middle of the pad. The supporting line says to pour a small amount onto the pad, which answers the question of how much to use before anyone asks it.
        </p>
        <p>
          Step 4 is Massage It In. A hand works the pad over the seat, a circular arrow shows the motion, and a faint cream trail on the leather shows where the conditioner has gone.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'TWO BOTTLES, ONE ROUTINE'}
          caption={'The cleaner gets two steps and the conditioner gets two. The buyer sees the clean result before the second bottle appears.'}
          items={[{ label: 'SPRAY', note: 'Leather Cleaner onto the dirty seat' }, { label: 'WIPE', note: 'Microfiber towel lifts the dirt', emphasis: true }, { label: 'APPLY', note: 'Conditioner onto the pad' }, { label: 'MASSAGE', note: 'Gentle circles into the leather' }]}
        />

        <h2>Text at the bottom, action at the top</h2>
        <p>
          On the cover and the what&rsquo;s-inside slide, the headline sits at the top, above the products. On the four step slides I moved everything to the bottom: the step badge, a four-dot tracker, the headline and one line of instruction. In those shots the hands, bottle and seat fill the upper part of the frame, and putting text over them would hide the action the slide exists to show.
        </p>
        <p>
          The tracker fills one dot per step, so the buyer always knows where they are and how much is left. The arrows are used sparingly: a straight one on the wipe to point at the clean stripe, a circular one on the massage to show the motion. Each one shows something a still photo cannot.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The wipe that reveals clean leather, the conditioner on the pad, and the circular massage step.'}
          items={[{ src: '/case-studies/leather-hero-care-kit-carousel/04-step-wipe-720.webp', alt: 'Step 2, wipe it clean: a hand wiping a dirty beige car seat with a grey microfiber towel, a white arrow following the clean stripe', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — Step 2, wipe' }, { src: '/case-studies/leather-hero-care-kit-carousel/05-step-condition-720.webp', alt: 'Step 3, apply conditioner: Leather Hero Leather Conditioner poured onto a grey applicator pad held over a clean beige seat', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — Step 3, condition' }, { src: '/case-studies/leather-hero-care-kit-carousel/06-step-massage-720.webp', alt: 'Step 4, massage it in: a hand working a grey applicator pad over a beige leather seat in circles, with a circular white arrow', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero — Step 4, massage' }]}
        />

        <h2>Ending on the split seat</h2>
        <p>
          The final slide is the proof. One beige car seat is split down the middle: stained and dull on the left, labeled Before, and clean and even on the right, labeled After. There is no other copy, no logo and no bottle.
        </p>
        <p>
          I kept it bare on purpose. By this point the buyer has seen the kit, the contents and all four steps. What they need now is a single picture that sums up the outcome, the kind of slide someone screenshots and sends to a friend. Because it is the same seat they have been watching, it reads as the result of the routine rather than a stock comparison.
        </p>
        <PostFigure
          kind={'compare'}
          label={'THE LAST SLIDE'}
          caption={'One seat, split down the middle. The same seat used through the whole carousel, so the comparison reads as the routine\'s outcome.'}
          items={[{ label: 'BEFORE', note: 'Stained, patchy and dull' }, { label: 'AFTER', note: 'Clean, even beige leather', emphasis: true }]}
        />
        <WorkThumbs
          label={'FROM THE LEATHER HERO SET'}
          caption={'The closing slide: one seat, before and after.'}
          items={[{ src: '/case-studies/leather-hero-care-kit-carousel/07-before-after-720.webp', alt: 'Final carousel slide showing one leather car seat split between a dirty side and a cleaned side', href: '/portfolio/leather-hero-care-kit-carousel/', title: 'Leather Hero care kit carousel: Before and after' }]}
        />

        <h2>What leather care brands can take from this</h2>
        <p>
          If you sell two products meant to be used together, show them as a sequence, not a pair. Let the first product prove itself before the second appears. Pick one real item your buyer owns, ideally one named on your label, and keep it in every slide. Give the kit contents their own slide so nothing feels like an add-on. Move text out of the way of the action. And save the before-and-after for the end, where it lands as the payoff of everything the buyer just saw.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/leather-product-photography-optimization/">Leather Product Photography Optimization: Before &amp; After Guide for E-commerce</a></li>
          <li><a href="/amazon-listing-design-cost/">How I Price Amazon Listing Design: Real Costs for 2027</a></li>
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
          The Leather Hero care kit carousel turns two bottles into a routine: the promise, what is in the box, four numbered steps on one car seat, and a split-seat before-and-after to finish. Every slide has one job, and the order of the slides teaches the order of use. If you sell a leather cleaner, conditioner or care kit and want a carousel or Amazon image set planned the same way, the full set is on the portfolio page, and you can start a project from there.
        </p>
      </BlogLayout>
    </>
  )
}
