import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { AdVideo } from '@/components/lx/AdVideos'
import { adVideos } from '@/data/ad-videos'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('eagle-shoe-cream-colours-ai-ad-video')
const video = adVideos.find((v) => v.slug === 'eagle-shoe-cream-kit-colours')
const PAGE = '/ai-ad-videos/'
const TITLE = 'Eagle Shoe Care — Shoe Cream Kit colours ad'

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

export default function EagleShoeCreamColoursAiAdVideo() {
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
          My first ad for the Eagle Shoe Care Shoe Cream Kit sold the black cream on a pair of dress oxfords. This second ad had a different job. Eagle sells the same cream in five colours, Neutral, Brown, Dark Brown, Navy Blue and Black, and a buyer with brown boots or a navy bag needs to know their colour exists before they will click. So this ad shows the whole range, then proves the cream on a faded brown Chelsea boot. I made it with AI video tools. Here is how I planned it and why each scene is there.
        </p>

        <ProjectLinks
          brand={'Eagle Shoe Care'}
          name={'All my AI ad videos'}
          href={PAGE}
          site={'https://www.eagleshoecare.com/'}
          service={post.service}
        />

        <h2>The finished ad</h2>
        <p>
          It runs 57 seconds in 16:9, with short captions so it works with the sound off. Watch it first, then read how it was put together.
        </p>
        {video && <AdVideo video={video} />}

        <h2>The project at a glance</h2>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> Shoe Cream Kit, cream, horsehair brush and cloth, in five colours</li>
          <li><strong>Deliverable:</strong> a 57-second product ad video in 1080p, 16:9</li>
          <li><strong>Made with:</strong> AI image and video tools, then edited and captioned by me</li>
        </ul>

        <h2>A different look from the first ad</h2>
        <p>
          The black cream ad was a warm, styled set on a stone surface. For this one I wanted it to feel like someone at home caring for their own shoes: a plain, pale background, close hand-held framing, and a real hand holding the jar. That look suits a range ad, because the colours of the cream and the leather become the only strong colours on screen.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THE STORY, SCENE BY SCENE'}
          caption={'The range comes early, so every buyer knows their colour is there before the demonstration starts.'}
          items={[
            { label: 'THE PROBLEM', note: 'Faded, dull leather' },
            { label: 'THE KIT', note: 'Cream, brush and cloth' },
            { label: 'FIVE COLOURS', note: 'One jar after another', emphasis: true },
            { label: 'THREE STEPS', note: 'Work in, wipe, buff' },
            { label: 'MORE USES', note: 'Belts, bags and loafers' },
          ]}
        />

        <h2>Opening on a boot that needs help</h2>
        <p>
          The first shot is a close-up of a brown Chelsea boot with a pale, patchy, sun-faded toe, and the line Faded, Dull Leather? Brown does this job well. On black leather the change from dull to cared-for is subtle. On faded brown it is obvious, because the colour itself comes back.
        </p>
        <p>
          Then the answer: a hand holds up the Dark Brown jar next to the brush, with the captions 3-Piece Kit and Cream, Brush, Cloth. The lid comes off so the buyer sees the cream itself, not just the tin.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The faded boot that opens the ad, and the kit in hand.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/01-faded-leather-640.webp', alt: 'Close-up of a brown leather Chelsea boot with a pale, patchy faded toe, captioned Faded, Dull Leather?', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/02-the-kit-640.webp', alt: 'A hand holding the Eagle Premium Shoe Cream jar in Dark Brown beside a horsehair brush, captioned 3-Piece Kit, Cream, Brush, Cloth', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Five colours in about five seconds</h2>
        <p>
          This is the scene the ad exists for. The same hand, the same brush, the same background and the same angle, while the jar changes: Dark Brown, Black, Neutral, Navy Blue, Brown. Each colour name appears in a handwritten script beside the jar, so it reads like a label and not like a sales line.
        </p>
        <p>
          Keeping everything else fixed is what makes it fast. The eye only has to notice one thing changing, so a buyer takes in the whole range without the ad slowing down. It also means the label has to stay right every time. The lid reads Premium Shoe Cream, Eagle, Shoe Cream, Carnauba Wax and the colour name, and each jar had to show the right colour name on a cream that matches it.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'Four of the five colours. Only the jar changes from shot to shot.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/03-black-640.webp', alt: 'A hand holding the Eagle Shoe Cream jar in Black beside the brush, with Black written in script', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/04-neutral-640.webp', alt: 'A hand holding the Eagle Shoe Cream jar in Neutral, the white cream visible through the glass, with Neutral written in script', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/05-navy-blue-640.webp', alt: 'A hand holding the Eagle Shoe Cream jar in Navy Blue beside the brush, with Navy Blue written in script', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/05-brown-640.webp', alt: 'A hand holding the Eagle Shoe Cream jar in Brown beside the brush, with Brown written in script', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Three steps on the boot</h2>
        <p>
          After the brush is loaded from the Dark Brown jar, the ad goes back to the boot from the opening shot, so the buyer watches the same faded leather get fixed. Step 1, Work the Cream In: the brush moves over the toe and the patchy area turns an even brown as you watch. Step 2, Wipe Away the Extra, with the cloth at the heel. Then Buff to a Shine, the cloth pulled across the toe.
        </p>
        <p>
          The payoff is Like New Again: the same boot, now a deep, even brown with a soft shine. Because it is the same boot from the first shot, the viewer makes the before and after comparison in their own head.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'Work the cream in, wipe away the extra, buff, and the finished boot.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/06-work-it-in-640.webp', alt: 'A hand brushing brown cream into the faded toe of the Chelsea boot, captioned Step 1, Work the Cream In', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/07-wipe-away-640.webp', alt: 'A hand wiping the heel of the brown Chelsea boot with a white cloth, captioned Step 2, Wipe Away the Extra', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/08-buff-640.webp', alt: 'Two hands pulling a white cloth across the toe of the brown boot, captioned Buff to a Shine', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/09-like-new-640.webp', alt: 'The brown Chelsea boot after treatment, even in colour with a soft shine, captioned Like New Again', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Belts, bags and loafers, each in its own colour</h2>
        <p>
          The last part shows the range at work on other leather. The brush goes over a black belt, a navy handbag and a tan penny loafer, each with a small label: Belts, Bags, Loafers. Black, Navy Blue and Brown are all in the range, so the scene quietly repeats it.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The same brush on a black belt, a navy bag and a tan loafer.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/10-belts-640.webp', alt: 'A hand brushing cream onto a black leather belt, labelled Belts', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/11-bags-640.webp', alt: 'A hand brushing cream onto a navy leather handbag, labelled Bags', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/12-loafers-640.webp', alt: 'A hand brushing cream onto a tan leather penny loafer, labelled Loafers', href: PAGE, title: TITLE },
          ]}
        />

        <h2>An end card that shows the whole range</h2>
        <p>
          The ad closes on white, with the Eagle logo, Protect, Restore, Condition in script, and all five kits in a row: Neutral, Brown, Dark Brown, Navy Blue and Black, each with its jar, brush and cloth. A buyer who stopped watching after the boot still leaves with the full range in mind. There is no price, offer or link, so the same file fits an Amazon listing.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The end card: brand, tagline and all five colours of the kit.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-colours-ad-video/13-end-card-640.webp', alt: 'Eagle end card with the logo, Protect, Restore, Condition, and the Shoe Cream Kit in Neutral, Brown, Dark Brown, Navy Blue and Black in a row', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Two ads, two jobs</h2>
        <p>
          Side by side, the two Eagle ads split the work. The black cream ad sells one colour on dress shoes, in a styled studio look. This one sells the range on everyday leather, in a home-care look. A brand can run both: the first for buyers searching for black shoe cream, the second for anyone who needs to see their colour before buying.
        </p>
        <p>
          If you sell shoe care or leather care in several colours or sizes and want an ad like this, see all my work on the <a href={PAGE}>AI ad videos page</a>, or <a href="/contact-me/">get in touch</a>.
        </p>

        <h2>Related Reading</h2>
        <ul>
          <li><a href="/eagle-shoe-cream-ai-ad-video/">How I Made an AI Product Ad Video for the Eagle Shoe Care Shoe Cream Kit</a></li>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/amazon-product-video-guide/">Amazon Product Video Guide: Requirements and Conversion</a></li>
        </ul>
      </BlogLayout>
    </>
  )
}
