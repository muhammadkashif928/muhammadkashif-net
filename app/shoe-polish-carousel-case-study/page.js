import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('shoe-polish-carousel-case-study')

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

export default function ShoePolishCarouselCaseStudy() {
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
          Shoe polish is one of the most familiar products in shoe care, and that makes it harder to sell with a picture. Most tins look alike, and what the buyer actually wants is not in the tin. The shine only appears on the leather, after the last step. For the Eagle Shoe Care Premium Wax Shoe Polish in black, I designed a vertical carousel that shows the shine being made. This post walks through the five slides, the job each one does, and the choices that other shoe care brands can borrow.
        </p>

        <ProjectLinks
          brand={'Eagle Shoe Care'}
          name={'Eagle Shoe Polish carousel'}
          href={'/portfolio/eagle-shoe-polish-carousel/'}
          site={'https://www.eagleshoecare.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The product is a single tin of black wax polish, with Shine, Restore, Protect printed on the lid. The deliverable was a lifestyle carousel of five slides in a 9:16 vertical format, the shape that fills a phone screen in social feeds.
        </p>
        <p>
          A kit gives a designer several pieces to show. A single tin does not, so the boot has to carry the story. I planned the set around the toe of the boot, because that is where scuffs show first and where a shine is easiest to see.
        </p>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> Premium Wax Shoe Polish in black</li>
          <li><strong>Format:</strong> lifestyle carousel, five vertical 9:16 slides</li>
          <li><strong>Setting:</strong> black lace-up leather boots on a white marble counter, then a wooden step stool for the result</li>
        </ul>

        <h2>Slide one: the result, with the tin in hand</h2>
        <p>
          The cover puts two black boots side by side on the counter. The left one is labeled Before, and its toe is scratched, faded and patchy. The right one is labeled After, and its toe is deep black with a soft highlight across it. The headline is Bring Back the Shine.
        </p>
        <p>
          The tin is not standing on the counter next to the boots. It is held up toward the camera, so it is large in the frame and the label is easy to read on a phone. The other hand holds a yellow cloth. Between the boots, the tin and the cloth, the first slide already says what the product is, what it does and how it is used.
        </p>
        <PostFigure
          kind={'compare'}
          label={'THE COVER'}
          caption={'The same style of boot in the same light. The only difference is the toe, so the headline can stay short.'}
          items={[{ label: 'BEFORE', note: 'Scratched, faded and patchy at the toe' }, { label: 'AFTER', note: 'Deep, even black with a soft highlight', emphasis: true }]}
        />
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The cover and the first step: the result first, then the polish going on.'}
          items={[{ src: '/case-studies/eagle-shoe-polish-carousel/01-cover-720.webp', alt: 'Bring back the shine cover slide: a scuffed black boot labeled before beside a polished boot labeled after, with a hand holding up the Eagle shoe polish tin', href: '/portfolio/eagle-shoe-polish-carousel/', title: 'Eagle Shoe Care — The hook' }, { src: '/case-studies/eagle-shoe-polish-carousel/02-step-apply-720.webp', alt: 'Step 1, apply the polish: a hand rubbing black wax polish into the scuffed toe of a boot with a yellow cloth, the open Eagle tin in front', href: '/portfolio/eagle-shoe-polish-carousel/', title: 'Eagle Shoe Care — Step 1, apply' }]}
        />

        <h2>Three steps, and three states of the same toe</h2>
        <p>
          Step 1 is Apply the Polish, with the line Rub the wax polish into the leather. A hand works the toe with the yellow cloth, and there is black wax on the cloth where it meets the boot. The scuffs are still visible on the part it has not reached. The tin sits open in front, so the viewer sees the wax itself and not only the lid.
        </p>
        <p>
          Step 2 is Let It Dry, with the line Give the polish a few minutes to set. The cloth is gone and the boot is left to set. The scuffs have faded, but the toe is matte. It looks better than before and clearly not finished.
        </p>
        <p>
          Step 3 is Buff to a Shine, with the line Buff briskly with a clean, soft cloth. Two hands pull a cloth across the boot, and the toe now has a bright highlight. This is the moment the cover promised, and it comes at the end of the routine, as it does in real life.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'WHAT CHANGES ON THE TOE'}
          caption={'The viewer can follow the routine by looking at the leather alone.'}
          items={[{ label: 'APPLY', note: 'Scuffs still showing' }, { label: 'DRY', note: 'Scuffs faded, toe still matte' }, { label: 'BUFF', note: 'Bright, even shine', emphasis: true }]}
        />
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'Drying and buffing from the same angle, so the difference between matte and shine is easy to compare.'}
          items={[{ src: '/case-studies/eagle-shoe-polish-carousel/03-step-dry-720.webp', alt: 'Step 2, let it dry: a black boot with a matte toe standing on a marble counter while the polish sets, next to the open Eagle shoe polish tin', href: '/portfolio/eagle-shoe-polish-carousel/', title: 'Eagle Shoe Care — Step 2, dry' }, { src: '/case-studies/eagle-shoe-polish-carousel/04-step-buff-720.webp', alt: 'Step 3, buff to a shine: two hands pulling a clean cream cloth across the toe of a black boot that now has a bright shine', href: '/portfolio/eagle-shoe-polish-carousel/', title: 'Eagle Shoe Care — Step 3, buff' }]}
        />

        <h2>Why drying gets a whole slide</h2>
        <p>
          It would have been easy to drop the drying step and go straight from polish to shine. Nothing happens in it. But it is part of the routine, and a buyer who skips it may not get the result on the cover, so leaving it out would make the instructions less useful.
        </p>
        <p>
          It also makes the next slide stronger. Steps 2 and 3 show the boot from the same angle, in the same place on the counter. Swipe from one to the other and the boot stays still while the shine appears. Without the matte stage there would be nothing to compare it with.
        </p>

        <h2>Small details that keep it clear</h2>
        <p>
          The cloth changes color between steps. The polish goes on with a yellow cloth and is buffed with a cream one. The copy on step 3 asks for a clean cloth, and the picture shows it, so the instruction comes across even if the line goes unread.
        </p>
        <p>
          Every step slide uses the same layout: a gold step badge, a three-dot tracker, a heavy white headline, a short gold rule and one line of copy. The tracker fills one dot at a time, so the viewer knows from the first step that the routine is short. The gold matches the label on the tin, which ties the text to the product.
        </p>
        <ul>
          <li><strong>Two cloths:</strong> one color to apply, another to buff</li>
          <li><strong>One tin position:</strong> open, in the same corner, on all three steps</li>
          <li><strong>One line of copy:</strong> each step has a headline and a single instruction</li>
          <li><strong>Brand color:</strong> gold badges that match the tin</li>
        </ul>

        <h2>The last slide leaves the counter</h2>
        <p>
          For the result, the setting changes. The boots are on someone’s feet, one of them resting on a wooden step stool while they tie the laces, above a bare concrete floor. The headline is Shine Restored, and there is no supporting line. The closed tin sits on the stool beside the boot.
        </p>
        <p>
          Keeping the steps in one place and then moving makes the ending feel like an ending. The counter is where the work happens, and the stool is where the boots go back into use. The shine on the toe carries over, so the new scene still reads as the outcome of the routine.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The closing slide: boots back on, shine on the toe, tin in the frame.'}
          items={[{ src: '/case-studies/eagle-shoe-polish-carousel/05-result-720.webp', alt: 'Shine restored result slide: hands tying the laces of a polished black boot on a wooden step stool with the Eagle shoe polish tin beside it', href: '/portfolio/eagle-shoe-polish-carousel/', title: 'Eagle Shoe Care — The result' }]}
        />

        <h2>What shoe care brands can take from this</h2>
        <p>
          If you sell a polish, cream or conditioner, plan the images around the leather and let the packaging support it. Decide which part of the shoe will show the change, then keep that part visible on every step. Include the dull stages as well as the good ones, because they are what make the result believable. And show the product clearly on the first slide, since many people will not see the second.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/saddle-soap-kit-carousel-case-study/">How I Created the Full Carousel for Eagle Shoe Care Saddle Soap Kit</a></li>
          <li><a href="/shoe-polish-cream-product-photography/">How I Create Shoe Polish and Cream Product Images for Eagle Shoe Care</a></li>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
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
          The Eagle shoe polish carousel follows one toe from scuffed to matte to shining. The cover shows the result with the tin in hand, the three steps show how it happens, and the last slide puts the boots back on. If you sell shoe care or leather care and want a carousel or an Amazon image set planned the same way, the full set is on the portfolio page, and you can get in touch from there.
        </p>
      </BlogLayout>
    </>
  )
}
