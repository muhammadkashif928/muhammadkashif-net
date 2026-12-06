import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('saddle-soap-kit-carousel-case-study')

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

export default function SaddleSoapKitCarouselCaseStudy() {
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
          Saddle soap is a product many people have heard of and never used. They know it has something to do with cleaning leather, but a closed tin on a white background does not tell them what it does, how to use it, or why this kit comes with a brush and a cloth as well. When Eagle Shoe Care asked me to design a vertical carousel for their 3-Piece Saddle Soap Kit, the aim was to answer all three questions in five swipes. This post walks through each slide, the decision behind it, and what other leather care brands can reuse from the structure.
        </p>

        <ProjectLinks
          brand={'Eagle Shoe Care'}
          name={'Eagle Saddle Soap Kit carousel'}
          href={'/portfolio/eagle-saddle-soap-kit-carousel/'}
          site={'https://www.eagleshoecare.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The client was Eagle Shoe Care, and the product was a three-piece kit: their Premium Saddle Soap, a horsehair brush and a grey microfiber cloth. The deliverable was a lifestyle carousel of five slides in a 9:16 vertical format, the shape that fills a phone screen in social feeds.
        </p>
        <p>
          The idea that shaped the whole set came straight from the kit. It has three pieces, and the cleaning routine has three steps. So the carousel gives each piece its own step: brush, soap, cloth. Nothing in the box goes unexplained.
        </p>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> 3-Piece Saddle Soap Kit with soap, horsehair brush and microfiber cloth</li>
          <li><strong>Format:</strong> lifestyle carousel, five vertical 9:16 slides</li>
          <li><strong>Setting:</strong> one tan moc-toe work boot on a wooden workbench</li>
        </ul>

        <h2>Slide one: the result and the whole kit, together</h2>
        <p>
          The cover opens on the outcome. Two tan leather work boots stand on a wooden bench. The left one is labeled Before and is dusty, scuffed and dull at the toe. The right one is labeled After and is clean, with an even, rich color and bright laces. The headline reads Deep Clean Your Boots, under a gold pill that names the product: 3-Piece Saddle Soap Kit.
        </p>
        <p>
          Below the boots I laid out the entire kit: the rolled grey cloth, the horsehair brush and the open tin of saddle soap beside its lid. A buyer who sees only this slide still learns what the product does and exactly what comes in the box. For a kit, that second point matters as much as the first, because the extra pieces are part of what the buyer is paying for.
        </p>
        <PostFigure
          kind='compare'
          label='THE COVER'
          caption='The same style of boot in the same light, before and after. The difference is the message, so the copy can stay short.'
          items={[{ label: 'BEFORE', note: 'Dusty, scuffed and dull at the toe' }, { label: 'AFTER', note: 'Clean, even color, bright laces', emphasis: true }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='The cover slide and the first step: the result first, then the routine starts with the brush.'
          items={[{ src: '/case-studies/eagle-saddle-soap-kit-carousel/01-cover-720.webp', alt: 'Deep clean your boots cover slide: a dusty boot labeled before beside a clean boot labeled after, with the Eagle saddle soap tin, horsehair brush and grey cloth in front', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle Shoe Care — The hook' }, { src: '/case-studies/eagle-saddle-soap-kit-carousel/02-step-brush-720.webp', alt: 'Step 1, brush off the dirt: a hand sweeping dust off the toe of a dirty tan work boot with a horsehair brush', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle Shoe Care — Step 1, brush' }]}
        />

        <h2>Three tools, three steps</h2>
        <p>
          Step 1 is Brush Off the Dirt, with the line Sweep away loose dust and dirt. A hand sweeps the toe of the dirty boot with the horsehair brush, and you can see dust falling onto the bench. Starting dry shows why the brush is in the kit and sets up the cleaning that follows.
        </p>
        <p>
          Step 2 is Scrub With Saddle Soap. The brush works a thick white lather into the toe, and the open tin sits on the cloth in the background so the product is in frame while it works. The supporting line covers the detail people tend to miss: work it into a rich lather with a damp brush.
        </p>
        <p>
          Step 3 is Wipe It Clean. A hand wipes the foam away with the grey microfiber cloth, and for the first time the viewer sees clean tan leather appearing under the suds. That moment is why the cloth gets its own slide. It is the third piece of the kit, and it is the one that reveals the result.
        </p>
        <PostFigure
          kind='sequence'
          label='ONE TOOL PER STEP'
          caption='Each piece of the kit gets one step, so the buyer sees everything in the box being used.'
          items={[{ label: 'HORSEHAIR BRUSH', note: 'Step 1: brush off the dirt' }, { label: 'SADDLE SOAP', note: 'Step 2: scrub to a lather', emphasis: true }, { label: 'MICROFIBER CLOTH', note: 'Step 3: wipe it clean' }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='The soap and the cloth at work, then the finished pair on the bench.'
          items={[{ src: '/case-studies/eagle-saddle-soap-kit-carousel/03-step-scrub-720.webp', alt: 'Step 2, scrub with saddle soap: a brush working white lather into the toe of a tan boot, the open Eagle saddle soap tin on a grey cloth behind it', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle Shoe Care — Step 2, scrub' }, { src: '/case-studies/eagle-saddle-soap-kit-carousel/04-step-wipe-720.webp', alt: 'Step 3, wipe it clean: a hand wiping foam off a tan work boot with a grey microfiber cloth, clean leather showing underneath', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle Shoe Care — Step 3, wipe' }, { src: '/case-studies/eagle-saddle-soap-kit-carousel/05-result-720.webp', alt: 'Clean and conditioned result slide: a pair of clean tan moc-toe boots on a wooden bench with a foamy horsehair brush lying in front', href: '/portfolio/eagle-saddle-soap-kit-carousel/', title: 'Eagle Shoe Care — The result' }]}
        />

        <h2>The tracker that makes the routine feel short</h2>
        <p>
          Each step slide has a gold step badge with a small three-dot tracker beside it. On step 1 the first dot is filled, on step 2 the first two, and on step 3 all three. It is a tiny detail, but it answers a question a viewer has before they commit to swiping: how long is this? Three dots says the routine is short, and it shows progress as they go.
        </p>
        <p>
          The rest of the type system stays the same on every slide: a gold pill for the label, a heavy white headline, a short gold rule and one line of supporting copy. When the layout never changes, the eye goes straight to what is new, which is the state of the boot.
        </p>

        <h2>Ending on the pair</h2>
        <p>
          The last slide, Clean and Conditioned, shows both boots clean, side by side on the bench, with the used brush lying in front of them still covered in foam. There is no supporting line and no badge, just the result and the tool that got it there.
        </p>
        <p>
          Leaving the foamy brush in the shot was a deliberate choice. It keeps the slide connected to the routine the viewer just watched, so the clean pair reads as the outcome of those three steps rather than a separate product photo. It is also the slide someone is most likely to save, so it needed to stand on its own.
        </p>

        <h2>Why the whole story uses one boot</h2>
        <p>
          Every slide uses the same style of tan moc-toe work boot on the same wooden workbench, in the same warm light. The dirt, the lather and the clean leather are shown on one boot at each stage. That continuity is what makes a how-to carousel believable: when the setting never changes, the only change is what the product did.
        </p>
        <p>
          It also helps the before-and-after on the cover. A viewer who swipes through the steps sees how the boot got from one side of that first slide to the other. Other leather care and shoe care brands can use the same approach for cleaners, conditioners and polish: lead with the result, give each tool its own step, and keep everything else still.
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
          The Eagle saddle soap kit carousel works on a simple rule: three pieces, three steps, one boot. The cover shows the result and the whole kit, the middle slides give every tool a job, and the final slide shows the clean pair with the brush that did the work. If you sell a leather care or shoe care kit and want a carousel or Amazon image set planned the same way, the full set is on the portfolio page, and you can start a project from there.
        </p>
      </BlogLayout>
    </>
  )
}
