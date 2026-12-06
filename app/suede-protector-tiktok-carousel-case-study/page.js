import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('suede-protector-tiktok-carousel-case-study')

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

export default function SuedeProtectorTiktokCarouselCaseStudy() {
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
          Suede protector is a hard product to sell with a picture. What it does is invisible: a treated boot looks the same as an untreated one until it meets water, slush or a spilled drink. When Leather Hero asked me for a TikTok photo carousel for their Suede Protector spray, the job was to make that invisible protection something a viewer could see in a few swipes. This post walks through the five vertical slides I designed, why each one is there, and what other shoe care and leather care brands can borrow from the structure. The full carousel is on the Leather Hero suede protector portfolio page.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero Suede Protector carousel'}
          href={'/portfolio/leather-hero-suede-protector-carousel/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The client was Leather Hero, and the product was their Suede Protector spray, labeled as safe on suede, nubuck and sheepskin. The deliverable was a TikTok photo carousel: five slides in a 9:16 vertical format, built to be swiped through in the feed rather than viewed as a single ad.
        </p>
        <p>
          A carousel suits a protector spray better than a single image because the product&rsquo;s story has a sequence. There is a problem, a short routine, and a result you can only show after the routine. Each swipe moves the viewer one step along that sequence.
        </p>
        <ul>
          <li><strong>Client:</strong> Leather Hero</li>
          <li><strong>Product:</strong> Suede Protector spray for suede, nubuck and sheepskin</li>
          <li><strong>Format:</strong> TikTok photo carousel, five vertical 9:16 slides</li>
          <li><strong>Setting:</strong> one pair of tan sheepskin boots on wet stone in winter</li>
        </ul>

        <h2>The hook: show the difference before the bottle</h2>
        <p>
          On TikTok, the first slide decides whether anyone swipes. I opened on a comparison rather than a product shot. Two tan sheepskin boots stand in the snow. The left one is labeled Unprotected and has dark water stains spreading up the shaft. The right one is labeled Protected and has water sitting on the surface in beads. The bottle stands between them, so the viewer connects the difference to the product without being told.
        </p>
        <p>
          The headline is short and plain: Protect Your Suede, with the brand and product name in a small gold pill above it. Anyone who owns suede boots has seen that dark water stain on their own pair, so the slide asks a question the viewer already cares about before it asks them to read anything.
        </p>
        <PostFigure
          kind='compare'
          label='SLIDE ONE'
          caption='The hook puts the problem and the outcome in one frame, with the product placed between them as the cause.'
          items={[{ label: 'UNPROTECTED', note: 'Dark water stains soaked into the suede' }, { label: 'PROTECTED', note: 'Water beading on the surface instead', emphasis: true }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='The opening slide and the first step. Same boots, same wet stone, same winter light.'
          items={[{ src: '/case-studies/leather-hero-suede-protector-carousel/01-cover-720.webp', alt: 'Protect your suede cover slide with an unprotected water-stained sheepskin boot and a protected boot with water beading, the Leather Hero Suede Protector bottle between them', href: '/portfolio/leather-hero-suede-protector-carousel/', title: 'Leather Hero — The hook' }, { src: '/case-studies/leather-hero-suede-protector-carousel/02-step-spray-720.webp', alt: 'Step 1, spray it evenly: a hand misting the Leather Hero Suede Protector over a tan sheepskin boot outdoors in the snow', href: '/portfolio/leather-hero-suede-protector-carousel/', title: 'Leather Hero — Step 1, spray' }]}
        />

        <h2>Two steps, two slides</h2>
        <p>
          The routine for a protector spray is short, and I wanted the carousel to feel short too. Step 1 shows a hand spraying the boot, with the mist visible against the dark background. The headline is Spray It Evenly, and one line of supporting copy covers the instruction people most often get wrong: coat the whole boot in a light, even mist.
        </p>
        <p>
          Step 2 is the quietest slide in the set. It is just the boot, standing on wet stone, with the headline Let It Dry and the line Leave it to dry fully before wearing. Drying is the step buyers skip, and it is hard to make interesting, so I did not try. A calm slide with nothing to do but wait matches the instruction.
        </p>
        <p>
          Both step slides carry a small two-dot tracker next to the step badge. On step 1 the first dot is filled; on step 2 both are. It tells the viewer how long the routine is at a glance, and that by the second slide it is already finished. For a product people think of as a chore, showing how little effort it takes matters.
        </p>
        <PostFigure
          kind='sequence'
          label='FIVE SLIDES, FIVE JOBS'
          caption='The carousel in swipe order. Each slide does one job, and the proof only arrives after the viewer has seen the routine.'
          items={[{ label: 'HOOK', note: 'Unprotected vs protected' }, { label: 'STEP 1', note: 'Spray it evenly' }, { label: 'STEP 2', note: 'Let it dry' }, { label: 'PROOF', note: 'Water rolls right off', emphasis: true }, { label: 'RESULT', note: 'Ready for winter' }]}
        />

        <h2>The proof slide: let the water make the claim</h2>
        <p>
          Slide four is the one the carousel is built around. A hand pours a glass of water straight onto the toe of the treated boot, and the water runs off in streams and beads. The headline is Water Rolls Right Off, and there is no badge, icon or extra copy. The picture is the claim.
        </p>
        <p>
          I placed the proof after the steps on purpose. If the water test came first, it would read as a standalone ad. Coming after spray and dry, it reads as the outcome of the routine the viewer just swiped through. The bottle stands beside the boot again, so the product is in frame at the moment of proof.
        </p>
        <WorkThumbs
          label='FROM MY WORK'
          caption='The quiet drying step, the water test and the closing slide out in the slush.'
          items={[{ src: '/case-studies/leather-hero-suede-protector-carousel/03-step-dry-720.webp', alt: 'Step 2, let it dry: a single tan sheepskin boot standing on wet stone in front of snowy shrubs, drying before it is worn', href: '/portfolio/leather-hero-suede-protector-carousel/', title: 'Leather Hero — Step 2, dry' }, { src: '/case-studies/leather-hero-suede-protector-carousel/04-water-test-720.webp', alt: 'Water rolls right off: a hand pouring a glass of water over the toe of a protected tan sheepskin boot, the water running off beside the suede protector bottle', href: '/portfolio/leather-hero-suede-protector-carousel/', title: 'Leather Hero — The water test' }, { src: '/case-studies/leather-hero-suede-protector-carousel/05-result-720.webp', alt: 'Ready for winter: a person in black jeans stepping through a puddle in tan sheepskin boots, with the suede protector bottle on the wet stone beside them', href: '/portfolio/leather-hero-suede-protector-carousel/', title: 'Leather Hero — The result' }]}
        />

        <h2>The result: real use, and the line buyers check</h2>
        <p>
          The last slide moves from demonstration to everyday life. A person in black jeans steps through a puddle in the same tan sheepskin boots, with splashes around the toe and snow behind them. The headline is Ready for Winter, and the supporting line is the one every suede owner looks for before buying a protector: safe on suede, nubuck and sheepskin.
        </p>
        <p>
          Ending on that compatibility line was a deliberate choice. Someone who has watched four slides and is now interested has a practical question left, which is whether it will work on what they own. The final slide answers it while the bottle is still in view.
        </p>

        <h2>Why one boot, one place, one season</h2>
        <p>
          Every slide uses the same pair of tan sheepskin boots on the same wet stone, with the same snowy shrubs and the same cold, overcast light. That consistency does more work than it seems. When the setting never changes, the only thing that changes from slide to slide is what is happening to the boot, and that makes the story easy to follow at swiping speed.
        </p>
        <p>
          It also helps the proof. A water test on a different shoe in a studio would look like a separate claim. On the same boot the viewer just watched being sprayed and left to dry, it looks like what happens next. The type system stays the same too: a gold pill for the slide label, a heavy white headline, a short gold rule and one line of supporting copy.
        </p>
        <ul>
          <li><strong>Same subject:</strong> one pair of boots from the hook to the result</li>
          <li><strong>Same setting:</strong> wet stone, snowy shrubs and winter light on every slide</li>
          <li><strong>Same type system:</strong> gold label, white headline, one supporting line</li>
          <li><strong>Product in frame:</strong> the bottle appears on every slide except the drying step</li>
        </ul>

        <h2>What shoe care brands can take from this</h2>
        <p>
          Most of what made this carousel work applies to any care product whose benefit is invisible: protectors, waterproofing sprays, stain repellents and conditioners. Show the problem the product prevents before you show the product. Keep the routine as short on screen as it is in real life. Put the proof after the steps, on the same item, so it reads as a result rather than a separate ad. And end by answering the practical question a buyer still has.
        </p>
        <p>
          The same proof-first thinking drives my Amazon work for shoe care brands, where the order of images matters just as much as on TikTok. The format changes, but the buyer&rsquo;s questions arrive in roughly the same order.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">Amazon Listing Design for Shoe Care Brands: The Complete Guide</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/amazon-listing-design-cost/">How Much Does Amazon Listing Design Cost? Real Prices for 2027</a></li>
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
          The Leather Hero suede protector carousel is five slides with five jobs: show the difference, show the two steps, prove it with water, and end on real use with the compatibility line buyers check. None of it relies on clever copy. It relies on deciding what the viewer needs to see, and in what order, before any slide is designed. If you sell a suede, leather or shoe care product and want a carousel or listing planned the same way, you can see the full set on the portfolio page and get in touch from there.
        </p>
      </BlogLayout>
    </>
  )
}
