import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('amazon-before-after-images-compliance')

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

export default function AmazonBeforeAfterImagesCompliance() {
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
          In leather and shoe care, the before-and-after is the most persuasive image a listing can have. A scuffed, dull boot next to the same boot clean and shining says more than any bullet point. It is also the image sellers are most nervous about, because they have heard that Amazon does not allow before-and-after images, or that it gets listings suppressed. The truth is more specific than that. There is one place it is never allowed, a few categories where it is restricted, and a set of honesty rules that apply everywhere. This post explains all three, and how I design before-and-after images that are both compliant and believable.
        </p>

        <h2>The one place it is never allowed: the main image</h2>
        <p>
          Amazon’s main image rules are strict and enforced automatically. The main image has to show the product you are selling, on a pure white background, filling most of the frame, with no added text, graphics or inset images. A split before-and-after scene breaks those rules on several counts, so it cannot be the main image.
        </p>
        <p>
          That rule is about the first image only. It says nothing about the rest of the image set or A+ Content, which is where the before-and-after belongs anyway. The main image wins the click; the before-and-after closes the case once the buyer is on your page.
        </p>

        <h2>The categories where it is restricted</h2>
        <p>
          Some categories treat before-and-after imagery with extra caution. Weight loss, health products and some personal care products are the usual examples, because a before-and-after there implies a claim about the body. In those categories, images and claims can be restricted or reviewed more closely, and the rules change over time.
        </p>
        <p>
          If you sell in one of those categories, read the current category style guide and Amazon’s restricted product policies before designing anything. Leather and shoe care products are not in that group. Brands in this niche routinely use before-and-after images in secondary slots and A+ Content, and my own listings for leather care brands rely on them.
        </p>
        <PostFigure
          kind='grid'
          label='WHERE A BEFORE-AND-AFTER CAN GO'
          caption='The main image is off limits in every category. Secondary images and A+ Content are where proof belongs, subject to your category’s rules.'
          items={[{ label: 'MAIN IMAGE', note: 'Never. Product on white only' }, { label: 'SECONDARY IMAGES', note: 'Usually yes; early in the set', emphasis: true }, { label: 'A+ CONTENT', note: 'Yes, as a proof module' }, { label: 'RESTRICTED CATEGORIES', note: 'Check the current policy first' }]}
        />

        <h2>The honesty rule that applies everywhere</h2>
        <p>
          Even where before-and-after images are allowed, they are still advertising. In the US, advertising must be truthful and not misleading, and claims need support. A before-and-after is a claim in picture form: it says this product produces this result.
        </p>
        <p>
          In practice that means three things. The result must be real, produced by the product being sold. It should be representative of what a normal buyer can expect, not the single best result from many attempts. And the image must not be edited to show more change than actually happened.
        </p>
        <ul>
          <li><strong>Real:</strong> the after state was produced by this product, not a different one or a replacement item</li>
          <li><strong>Representative:</strong> a typical result on typical leather, not a hand-picked miracle</li>
          <li><strong>Unexaggerated:</strong> the same retouching on both halves, and none that adds to the result</li>
        </ul>

        <h2>What makes a before-and-after believable</h2>
        <p>
          Compliance is the floor. The reason to get the details right is that buyers have seen many fake before-and-afters, and they are good at spotting them. An image that looks too good does not just fail to persuade; it makes the buyer doubt the whole listing.
        </p>
        <p>
          The most important rule is sameness. The same item, under the same light, from the same angle, at the same distance. When the only thing that changes is the condition of the leather, the buyer reads it as proof. When the shoe also moves, the light gets warmer and the background changes, the buyer suspects a different shoe.
        </p>
        <PostFigure
          kind='compare'
          label='PROOF OR TRICK?'
          caption='Buyers judge a before-and-after by what else changes. If only the leather changes, it reads as proof.'
          items={[{ label: 'LOOKS STAGED', note: 'Different angle and light, a suspiciously brand-new after shoe, heavy glow added to the shine.' }, { label: 'LOOKS REAL', note: 'Same boot, same light, same angle. A clear, modest improvement in color, scuffs and shine.' }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='Before-and-after images from my Eagle Shoe Care and Leather Hero listings.'
          items={[{ src: '/case-studies/eagle-shoe-care-shoe-cream/03-before-after-640.webp', alt: 'Two black leather boots side by side, the left scuffed and dull, the right polished, under a Before and After headline', href: '/portfolio/eagle-shoe-care-shoe-cream/', title: 'Eagle Shoe Care shoe cream: Before and after' }, { src: '/case-studies/leather-hero-purse/04-before-after-640.webp', alt: 'Brown leather bag split down the middle, worn and faded on the left and restored on the right', href: '/portfolio/leather-hero-purse-care-kit/', title: 'Leather Hero purse care kit: Before and after' }]}
        />

        <h2>How I plan a before-and-after for leather care</h2>
        <p>
          Start with a real item in genuinely worn condition: scuffed toes, dry or faded leather, visible salt marks. Photograph it on a tripod with fixed lighting before anything is applied. Then treat it with the product exactly as the instructions describe, without moving the camera or the light, and photograph it again.
        </p>
        <p>
          If the result is strong, a clean side-by-side or a split down the middle of one item works best. If the result is subtle, a close-up of the treated area tells the story better than a wide shot. A short label naming what changed, such as scuff coverage or color restored, helps the buyer read it in a second.
        </p>
        <PostFigure
          kind='sequence'
          label='SHOOTING A BELIEVABLE BEFORE-AND-AFTER'
          caption='The camera and light never move. The only variable is the product being applied, which is exactly what the buyer needs to see.'
          items={[{ label: 'REAL WORN ITEM', note: 'Genuine scuffs, dryness or fading' }, { label: 'LOCK THE SETUP', note: 'Tripod, fixed light, fixed angle' }, { label: 'APPLY AS DIRECTED', note: 'Follow the product instructions' }, { label: 'SHOOT THE AFTER', note: 'Same frame, same light', emphasis: true }]}
        />
        <WorkThumbs
          label='FROM MY WORK'
          caption='The same approach on a leather sofa and a wooden table, both for Leather Hero.'
          items={[{ src: '/case-studies/leather-hero-restoration-kit/03-sofa-before-after-640.webp', alt: 'Black leather sofa, cracked and faded on the left, restored to deep black on the right', href: '/portfolio/leather-hero-restoration-kit/', title: 'Leather Hero restoration kit: Sofa before and after' }, { src: '/case-studies/leather-hero-furniture-salve/05-wood-table-640.webp', alt: 'Wooden table top split between a scratched before side and a restored after side', href: '/portfolio/leather-hero-furniture-salve/', title: 'Leather Hero furniture salve: Table before and after' }]}
        />

        <h2>Where to place it in the image set</h2>
        <p>
          For a demonstration product like shoe cream, conditioner or cleaner, the before-and-after should come early, usually second or third after the what’s-in-the-box image. Many buyers do not swipe far, and the proof is the reason they will buy.
        </p>
        <p>
          Repeat it in A+ Content as a dedicated proof module, ideally on a different item, such as a bag or a sofa if the product works on those too. A second, different example tells the buyer the first one was not a one-off.
        </p>

        <h2>Conditions belong beside the claim</h2>
        <p>
          If the result depends on the leather, say so next to the image, not in a footnote. Phrases such as on smooth leather, after two applications or test on a hidden area first are honest and reassuring. Buyers with expensive leather want to know the limits before they buy, and stating them reduces both returns and negative reviews.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/why-amazon-rejects-product-images/">Why Amazon Rejects Product Images: Common Compliance Mistakes and How to Fix Them</a></li>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/amazon-image-requirements-2026/">Amazon Image Requirements 2026: The Complete Technical Specs Guide</a></li>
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
          Before-and-after images are not banned on Amazon. They are banned from the main image, restricted in a few sensitive categories, and held to the same honesty standard as every other claim. For leather and shoe care they are the most persuasive image you can have, provided the result is real, representative and shot so that only the leather changes. Get that right and the image does the selling the bullet points cannot.
        </p>
      </BlogLayout>
    </>
  )
}
