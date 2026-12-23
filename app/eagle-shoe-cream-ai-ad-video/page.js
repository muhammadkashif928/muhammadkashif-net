import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { AdVideo } from '@/components/lx/AdVideos'
import { adVideos } from '@/data/ad-videos'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('eagle-shoe-cream-ai-ad-video')
const video = adVideos.find((v) => v.slug === 'eagle-shoe-cream-kit')
const PAGE = '/ai-ad-videos/'
const TITLE = 'Eagle Shoe Care — Shoe Cream Kit ad'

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

export default function EagleShoeCreamAiAdVideo() {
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
          I had already designed the Amazon listing for the Eagle Shoe Care Shoe Cream: the main image, the gallery and the A+ Content. The next piece was a short ad video for the three-piece Shoe Cream Kit, the cream, a horsehair brush and a buffing cloth. I made it with AI video tools, and the brief was simple to say and hard to do: show a real product, with a real label, doing what it actually does. This post walks through how I planned the ad, why the scenes are in the order they are, and what I checked in every shot, so you can judge whether an AI ad video would work for your shoe care or leather care product.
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
          It runs 55 seconds in 16:9, with short captions on every scene so it works with the sound off. Press play to watch it before reading how it was put together.
        </p>
        {video && <AdVideo video={video} />}

        <h2>The project at a glance</h2>
        <ul>
          <li><strong>Client:</strong> Eagle Shoe Care</li>
          <li><strong>Product:</strong> Shoe Cream Kit, black, with applicator brush and buffing cloth</li>
          <li><strong>Deliverable:</strong> a 55-second product ad video in 1080p, 16:9</li>
          <li><strong>Made with:</strong> AI image and video tools, then edited and captioned by me</li>
        </ul>

        <h2>Planning the ad in the order a shopper thinks</h2>
        <p>
          Before generating a single clip I wrote the ad as a list of questions a shopper has. My shoes look tired, will this help? What do I get? Is it hard to use? Does it actually work? What else can I use it on? Each question became one scene, and the scenes run in that order.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THE STORY, SCENE BY SCENE'}
          caption={'Every scene answers one question, in the order a buyer asks them.'}
          items={[
            { label: 'THE PROBLEM', note: 'Dull, dry leather' },
            { label: 'THE KIT', note: 'Cream, brush and cloth' },
            { label: 'THREE STEPS', note: 'Load, work in, buff' },
            { label: 'THE RESULT', note: 'Before and after', emphasis: true },
            { label: 'MORE USES', note: 'Boots, bags and belts' },
          ]}
        />

        <h2>Opening on the problem, then the kit</h2>
        <p>
          The ad starts on the kit laid out with a pair of shined oxfords, then cuts to a single shoe that clearly needs help: grey, dusty and dry, with the line Dull, Dry Leather? Anyone who owns leather shoes recognizes that shoe. Then the answer: the kit as a flat lay, with Cream, Brush, Cloth written underneath, so nobody has to guess what is in the box.
        </p>
        <p>
          The background stays the same warm stone surface for the whole ad. That keeps the black shoes and the gold labels as the brightest, sharpest things on screen, and it makes 55 seconds of separate clips feel like one shoot.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The problem shot and the kit shot, from the first ten seconds of the ad.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-ad-video/01-dull-leather-640.webp', alt: 'A dull, dusty black cap-toe oxford on a stone surface with the caption Dull, Dry Leather?', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-ad-video/02-whats-inside-640.webp', alt: 'Flat lay of the Eagle Shoe Cream Kit box, an open jar of black cream, the gold lid, a horsehair brush and a white buffing cloth, captioned Cream, Brush, Cloth', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Three steps, each with one short caption</h2>
        <p>
          The how-to is the part a buyer needs most and the part AI video finds hardest, because it needs hands holding a brush and a cloth properly. I kept it to three steps, each a single clear action with a numbered label: Step 01, Load the Brush. Step 02, Work It In. Step 03, Buff to a Shine.
        </p>
        <p>
          Hands were the thing I watched most closely. A brush held at the wrong angle or a finger that bends the wrong way breaks the spell at once, so only takes where it looks like a real person shining a real shoe made it into the edit. The captions are short and in the same bold type throughout, so they can be read in the second or two each one is on screen.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'Steps 01 to 03: load the brush, work the cream in, buff to a shine.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-ad-video/03-load-the-brush-640.webp', alt: 'A hand dipping a horsehair brush into the open jar of Eagle black shoe cream, captioned Step 01, Load the Brush', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-ad-video/04-work-it-in-640.webp', alt: 'A hand working shoe cream into a black oxford with the small brush, captioned Step 02, Work It In', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-ad-video/05-buff-to-a-shine-640.webp', alt: 'Two hands pulling a white cloth across the toe of a black oxford, captioned Step 03, Buff to a Shine', href: PAGE, title: TITLE },
          ]}
        />

        <h2>Keeping the label right in every shot</h2>
        <p>
          With a real product, the label is not decoration. It is the brand. The jar lid reads Premium Shoe Cream, Eagle, Shoe Cream, Black and Protect, Restore, Condition, and the box carries the Eagle logo and Preserve What Matters. AI video tends to soften or scramble small text, and a buyer who later sees the real jar on Amazon will notice if it does not match.
        </p>
        <p>
          So I checked each clip for three things before it went into the edit: the wordmark reads correctly, the gold and black match the real packaging, and the jar, lid and box are the same shape from scene to scene. A clip that failed any of those did not go in the ad.
        </p>
        <PostFigure
          kind={'grid'}
          label={'CHECKED ON EVERY CLIP'}
          caption={'A clip had to pass all four to make the final edit.'}
          items={[
            { label: 'WORDMARK', note: 'Eagle and Shoe Cream spelled and shaped correctly' },
            { label: 'COLOR', note: 'Gold and black matching the real packaging' },
            { label: 'SHAPE', note: 'Same jar, lid and box from scene to scene' },
            { label: 'HANDS', note: 'Natural grip on the brush and cloth' },
          ]}
        />

        <h2>The before and after, then everything else it works on</h2>
        <p>
          The proof is a top-down before and after: the dull shoe on the left, the shined one on the right, side by side so the difference needs no explanation. After that the ad widens the use. A chukka boot, a black handbag, a belt and more black leather sit around the jar under the line Boots, Bags and Belts, which tells a buyer the kit is not only for one pair of dress shoes.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The before and after, and the scene that shows the cream on other leather goods.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-ad-video/06-before-after-640.webp', alt: 'Top-down view of two black oxfords, the left one dull labelled Before and the right one shined labelled After', href: PAGE, title: TITLE },
            { src: '/case-studies/eagle-shoe-cream-ad-video/07-boots-bags-belts-640.webp', alt: 'A black chukka boot, handbag, belt and other leather goods around the open jar of Eagle shoe cream, captioned Boots, Bags and Belts', href: PAGE, title: TITLE },
          ]}
        />

        <h2>An end card that works on Amazon</h2>
        <p>
          The ad closes on the full kit beside the shined oxfords, with the Eagle logo, Shoe Cream Kit and Preserve What Matters. There is no price, offer or web address on it on purpose. Amazon does not allow those in listing videos, and keeping them off means the same file can go on the listing without a re-edit. For Meta or TikTok, a call to action can be added to a separate cut.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The end card: brand, product name and tagline, with nothing Amazon would reject.'}
          items={[
            { src: '/case-studies/eagle-shoe-cream-ad-video/08-end-card-640.webp', alt: 'Eagle Shoe Cream Kit end card with the logo and Preserve What Matters beside the kit box, the open jar, the brush, the cloth and a pair of shined oxfords', href: PAGE, title: TITLE },
          ]}
        />

        <h2>What I would cut next</h2>
        <p>
          A listing video and a social ad do different jobs. For paid social I would make a 9:16 vertical version, open on the dull shoe in the first second instead of the kit, and trim it to around 15 to 20 seconds with a call to action at the end. The footage already exists, so those versions are an edit, not a new shoot.
        </p>
        <p>
          If you sell shoe care or leather care and want an ad like this for your own product, you can see all my AI ad videos on the <a href={PAGE}>AI ad videos page</a>, or <a href="/contact-me/">get in touch</a>.
        </p>

        <h2>Related Reading</h2>
        <ul>
          <li><a href="/eagle-shoe-care-shoe-cream-listing-case-study/">How I Created the Full Amazon Listing for Eagle Shoe Care Shoe Cream</a></li>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/amazon-product-video-guide/">Amazon Product Video Guide: Requirements and Conversion</a></li>
        </ul>
      </BlogLayout>
    </>
  )
}
