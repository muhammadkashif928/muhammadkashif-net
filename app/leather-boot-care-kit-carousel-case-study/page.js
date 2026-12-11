import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('leather-boot-care-kit-carousel-case-study')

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

export default function LeatherBootCareKitCarouselCaseStudy() {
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
          A five-piece kit is hard to sell in one picture. Laid out flat, it is a box, two tins, a brush, a pad and a cloth, and the buyer has to guess which piece does what and in what order. When Eagle Shoe Care asked me to design a vertical carousel for their Complete 5-Piece Leather Care Kit, the goal was to remove that guesswork: show the result, then walk the buyer through the routine so every piece is seen doing its job. This post goes through the six slides I designed, the reasoning behind each one, and what other leather care and boot care brands can take from it.
        </p>

        <ProjectLinks
          brand={'Eagle Shoe Care'}
          name={'Eagle Leather Care Kit carousel'}
          href={'/portfolio/eagle-leather-care-kit-carousel/'}
          site={'https://www.eagleshoecare.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The client was Eagle Shoe Care. The product was a complete leather care kit with five pieces: saddle soap, mink oil, a horsehair brush, an applicator pad and a microfiber cloth, packed in a black and gold box. The deliverable was a lifestyle carousel of six slides in a 9:16 vertical format.
        </p>
        <p>
          Five pieces turned into four steps. Brush off the dirt, lather with saddle soap, wipe it clean with the cloth, then apply mink oil with the pad. Add a cover and a result slide and you have six slides, each with one job.
        </p>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> Complete 5-Piece Leather Care Kit</li>
          <li><strong>Format:</strong> lifestyle carousel, six vertical 9:16 slides</li>
          <li><strong>Setting:</strong> one black western boot on a wooden workbench</li>
        </ul>

        <h2>The cover: the gap between two boots</h2>
        <p>
          The first slide opens on the difference the kit makes. Two western boots stand on a wooden bench. The one labeled Before is faded to a dusty grey, with scuffs across the toe. The one labeled After is deep black with a soft shine. The headline reads Revive Your Boots, with a gold pill underneath naming the product: Complete 5-Piece Leather Care Kit.
        </p>
        <p>
          In front of the boots I placed the kit box, the open mink oil tin, the brush and the folded cloth. The cause of the difference sits in the same frame as the difference itself. A buyer who never swipes past this slide still knows what the kit does and that it comes as a set.
        </p>
        <PostFigure
          kind={'compare'}
          label={'THE COVER'}
          caption={'The before-and-after carries the message on its own, so the headline only needs three words.'}
          items={[{ label: 'BEFORE', note: 'Faded, dusty grey with scuffs at the toe' }, { label: 'AFTER', note: 'Deep black with a soft shine', emphasis: true }]}
        />
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The cover and the first two steps, all on the same western boot and bench.'}
          items={[{ src: '/case-studies/eagle-leather-care-kit-carousel/01-cover-720.webp', alt: 'Revive your boots cover slide: a faded grey western boot labeled before beside a deep black boot labeled after, with the Eagle Leather Care Kit box, mink oil, brush and cloth in front', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — The hook' }, { src: '/case-studies/eagle-leather-care-kit-carousel/02-step-brush-720.webp', alt: 'Step 1, brush off dirt: a hand sweeping dust off the toe of a dusty black western boot with a horsehair brush', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — Step 1, brush' }, { src: '/case-studies/eagle-leather-care-kit-carousel/03-step-lather-720.webp', alt: 'Step 2, lather it up: a brush working saddle soap into thick white foam on the toe of a western boot, the open Eagle saddle soap tin on a grey cloth behind', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — Step 2, lather' }]}
        />

        <h2>Four numbered steps on one boot</h2>
        <p>
          Step 1, Brush Off Dirt, starts with the boot at its worst. A hand sweeps dust off the toe with the horsehair brush, and the supporting line says exactly that: sweep away loose dust and dirt with the brush.
        </p>
        <p>
          Step 2, Lather It Up, brings in the first product. The brush works saddle soap into a thick white lather over the toe, and the open saddle soap tin sits on the cloth behind the boot so the buyer links the tin to the cleaning step.
        </p>
        <p>
          Step 3, Wipe Clean, is the turn in the story. The shaft is already black again, and the grey microfiber cloth is clearing the last of the foam from the toe. The change from grey to black happens in front of the viewer, which is far more convincing than a claim.
        </p>
        <p>
          Step 4, Apply Mink Oil, introduces the second product and the reason this is a kit rather than a single soap. A hand rubs mink oil into the side of the boot with the round applicator pad, a curved white arrow shows the motion, and the open tin sits in the foreground.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'FIVE PIECES, FOUR STEPS'}
          caption={'Every piece of the kit appears in use. Saddle soap cleans in the middle of the routine; mink oil conditions at the end.'}
          items={[{ label: 'BRUSH', note: 'Step 1: brush off dirt' }, { label: 'SADDLE SOAP', note: 'Step 2: lather it up' }, { label: 'CLOTH', note: 'Step 3: wipe clean' }, { label: 'MINK OIL + PAD', note: 'Step 4: rub in to condition', emphasis: true }]}
        />

        <h2>Layout choices for a tall boot</h2>
        <p>
          A western boot is tall, and in a 9:16 frame it wants all the height it can get. On the cover and the result slide, where the pair stands side by side, the headline sits centered at the top. On the four step slides I moved the headline and copy to the left, stacked in two short lines, so the boot shaft could run to the top of the frame on the right.
        </p>
        <p>
          Each step slide carries a gold step badge and a four-dot tracker. The dots fill one at a time as the viewer swipes, so they always know where they are in the routine and how much is left. The rest of the type system, a heavy white headline, a short gold rule and one supporting line, stays identical on every slide.
        </p>
        <ul>
          <li><strong>Centered headline:</strong> on the cover and result, where two boots share the frame</li>
          <li><strong>Left-aligned headline:</strong> on the steps, so one tall boot can fill the height</li>
          <li><strong>Four-dot tracker:</strong> shows progress through the routine at a glance</li>
          <li><strong>Motion arrow:</strong> used once, on the mink oil step, where the action matters</li>
        </ul>

        <h2>Ending on the pair and the box</h2>
        <p>
          The final slide, Back to Life, shows both boots deep black on the bench, with the kit box standing in front. The gold pill underneath sums up the routine in three words: Cleaned, Conditioned, Protected.
        </p>
        <p>
          I ended on the box rather than a loose product for a reason. After four steps with individual tools, the buyer needs to be reminded that all of it comes together in one package. The box is the last thing they see before they decide.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The wipe that reveals black leather, the mink oil step, and the finished pair with the kit box.'}
          items={[{ src: '/case-studies/eagle-leather-care-kit-carousel/04-step-wipe-720.webp', alt: 'Step 3, wipe clean: a hand wiping saddle soap lather off a black western boot with a grey microfiber cloth, black leather showing underneath', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — Step 3, wipe' }, { src: '/case-studies/eagle-leather-care-kit-carousel/05-step-mink-oil-720.webp', alt: 'Step 4, apply mink oil: a hand rubbing mink oil into a black western boot with a round applicator pad, a curved arrow showing the motion and the open tin in front', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — Step 4, mink oil' }, { src: '/case-studies/eagle-leather-care-kit-carousel/06-result-720.webp', alt: 'Back to life result slide: a pair of deep black western boots on a wooden bench with the Eagle Leather Care Kit box standing in front', href: '/portfolio/eagle-leather-care-kit-carousel/', title: 'Eagle Shoe Care — The result' }]}
        />

        <h2>What leather care brands can take from this</h2>
        <p>
          If your product is a kit, the buyer is paying for every piece, so every piece needs to be seen doing something. Lead with the result and the whole kit in one frame. Give each action its own numbered slide, on the same item in the same setting, so the change reads as cause and effect. When two products in the kit look alike, as two round tins do, show them at different points in the routine so their jobs are obviously different. And finish with the package, because that is what the buyer is about to order.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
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
          The Eagle leather care kit carousel turns a box of five pieces into a routine anyone can follow: a before-and-after with the full kit, four numbered steps on one western boot, and a finished pair with the box in front. The boot does the convincing, going from dusty grey to deep black in front of the viewer. If you sell a leather care or boot care kit and want a carousel or Amazon image set built the same way, the full set is on the portfolio page, and you can start a project from there.
        </p>
      </BlogLayout>
    </>
  )
}
