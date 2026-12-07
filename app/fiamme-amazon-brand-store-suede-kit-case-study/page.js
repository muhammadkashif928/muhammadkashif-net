import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('fiamme-amazon-brand-store-suede-kit-case-study')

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

export default function FiammeAmazonBrandStoreSuedeKitCaseStudy() {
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
          Fiamme sells a three-piece suede and nubuck kit on Amazon US: a nylon brush, a brass brush and a suede eraser on one card. I designed the brand&rsquo;s Amazon Brand Store, a single page of seven modules built around that one product. This post walks through the page from the banner to the last module and explains the decision behind each one. If you sell suede or leather care and are planning a store, it shows how I think about a store page that has to sell one small accessory under a luxury brand name.
        </p>

        <ProjectLinks
          brand={'Fiamme'}
          name={'Fiamme Amazon Brand Store'}
          href={'/portfolio/fiamme-brand-store/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The scope was an Amazon Brand Store page for the US marketplace, built from seven modules. The client was Fiamme, which presents itself as luxury leather care. The product was the Suede &amp; Nubuck Kit, a three-piece set sold on a printed retail card.
        </p>
        <p>
          A brand store has a different job from a listing. The listing answers one buyer&rsquo;s questions about one product. The store is where a shopper decides whether the brand itself is worth trusting, usually after tapping the brand name on a listing they were already half sold on. That visitor is warm, but they are checking. The page has to confirm the brand is real and the product is worth its place in the cart.
        </p>
        <ul>
          <li><strong>Client:</strong> Fiamme, Luxury Leather Care</li>
          <li><strong>Product:</strong> Suede &amp; Nubuck Kit, a three-piece set with a nylon brush, brass brush and suede eraser</li>
          <li><strong>Marketplace:</strong> Amazon US</li>
          <li><strong>Scope:</strong> an Amazon Brand Store page of seven modules, planned and designed for phone and desktop</li>
        </ul>

        <h2>The problem: a small accessory under a luxury name</h2>
        <p>
          A brush and eraser kit is easy to read as a commodity. Search for suede brushes and you see many similar sets. Fiamme&rsquo;s brand name promises luxury leather care, so the store had to make a small accessory feel like part of that line, the kind of thing you buy because you own good shoes.
        </p>
        <p>
          It also had to walk a shopper from &quot;what is it&quot; to &quot;how do I use it&quot; to &quot;what else is it for&quot;. Many people are nervous about touching suede at all, so the routine needed as much space as the product itself.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THE STORY THE PAGE TELLS'}
          caption={'Brand first, product second, then contents, proof, routine and range, with the pack back on screen at the end.'}
          items={[{ label: 'BRAND', note: 'Set the price tier before any product' }, { label: 'PRODUCT', note: 'The kit and its promise in one frame', emphasis: true }, { label: 'CONTENTS', note: 'Which tool does what' }, { label: 'ROUTINE', note: 'Three steps anyone can follow' }, { label: 'RANGE', note: 'Everything suede the buyer owns' }]}
        />

        <h2>Modules one and two: brand, then product</h2>
        <p>
          The banner sets the price tier before a product is shown. I used black leather, a gold zip, an embossed pattern and the Fiamme script logo with the words Luxury Leather Care. A shopper who sees that first reads the brush kit as an accessory to good shoes, not a bargain bin item.
        </p>
        <p>
          The hero module carries the product and the promise in one frame. The carded kit sits on dark wood beside four gold icons: powerful cleaning, safe and gentle, restores nap, and for all colors. There is one short line describing the kit and one Shop Now button. If a shopper reads nothing else on the page, this module still tells them what the product is and why it is safe to use.
        </p>
        <WorkThumbs
          label={'FROM THE FIAMME STORE'}
          caption={'The hero, the kit contents and the three-step routine, as they appear on the live store page.'}
          items={[{ src: '/case-studies/fiamme-brand-store/02-hero-640.webp', alt: 'Fiamme Suede & Nubuck Kit hero module with the carded three-piece kit on dark wood beside four gold benefit icons and a Shop Now button', href: '/portfolio/fiamme-brand-store/', title: 'Fiamme — Store hero' }, { src: '/case-studies/fiamme-brand-store/03-kit-1200.webp', alt: 'The complete three-piece kit module showing the nylon brush, brass brush and suede eraser, each with a one-line job', href: '/portfolio/fiamme-brand-store/', title: 'Fiamme — What\'s in the kit' }, { src: '/case-studies/fiamme-brand-store/05-steps-1200.webp', alt: 'Three simple steps module with close-ups of erasing marks, lifting dirt with the brass brush and refining suede with the nylon brush', href: '/portfolio/fiamme-brand-store/', title: 'Fiamme — Three steps' }]}
        />

        <h2>Modules three to five: contents, reasons and routine</h2>
        <p>
          The kit module answers &quot;what do I get?&quot; out of the packaging. The nylon brush, brass brush and suede eraser each appear on their own with a one-line job. A buyer knows which tool does what before the box arrives, which matters when the tools look similar on the card.
        </p>
        <p>
          The Why Fiamme module is the comparison module. One half is lifestyle: the tools tucked into the pocket of a canvas weekend bag. The other half lists four reasons, premium materials, safe and effective, versatile use and built to last. Putting the claims next to a picture of the product being owned, not just sold, makes them easier to believe.
        </p>
        <p>
          The three-step module removes the fear of ruining suede. Three close-ups show the routine: erase marks with the eraser, lift dirt with the brass brush, refine the finish with the nylon brush. It turns three tools into a routine anyone can follow, and it shows every tool in use without a separate image for each.
        </p>

        <h2>Modules six and seven: range, then the pack again</h2>
        <p>
          The Perfect For strip widens the use case in one line. Six gold icons on a dark band show boots, sneakers, jackets, bags, hats and furniture. A shopper who came for one pair of shoes sees that the kit covers everything suede they own.
        </p>
        <p>
          The page closes on the product again, next to the shoes it is for. The carded kit sits on a wooden floor beside tan suede sneakers, under a short line about it being compact, portable and travel friendly. The pack is the last thing the shopper sees before scrolling back up to Shop Now.
        </p>
        <WorkThumbs
          label={'FROM THE FIAMME STORE'}
          caption={'The lifestyle reasons module and the closing product shot that brings the pack back on screen.'}
          items={[{ src: '/case-studies/fiamme-brand-store/04-why-1200.webp', alt: 'Why choose Fiamme module with the kit tucked in a canvas weekend bag beside four reasons: premium materials, safe and effective, versatile use, built to last', href: '/portfolio/fiamme-brand-store/', title: 'Fiamme — Why Fiamme' }, { src: '/case-studies/fiamme-brand-store/07-compact-1200.webp', alt: 'Compact and portable module showing the carded Fiamme kit on a wooden floor beside a pair of tan suede sneakers', href: '/portfolio/fiamme-brand-store/', title: 'Fiamme — Compact and portable' }]}
        />

        <h2>Designing every module for a phone</h2>
        <p>
          Most store visits happen on a phone, so I built every module to read on its own at phone width. Headlines are short, icons carry most of the meaning, and no module depends on the one above it to make sense. A shopper can land mid-page from a scroll and still understand where they are.
        </p>
        <p>
          The same rule shaped the visual system. One dark, gold-accented palette runs from the banner to the Perfect For strip, broken by lighter modules for the kit contents and the routine. The contrast gives the page rhythm, so the scroll does not feel like one long dark block on a small screen.
        </p>
        <PostFigure
          kind={'compare'}
          label={'LISTING VS BRAND STORE'}
          caption={'The listing and the store use the same product, but they answer different questions for the shopper.'}
          items={[{ label: 'LISTING', note: 'Answers one product\'s questions: what it is, how it works, what is in the box.' }, { label: 'BRAND STORE', note: 'Answers whether the brand is worth trusting, and shows the whole routine and range.', emphasis: true }]}
        />

        <h2>What suede and leather care brands can take from this</h2>
        <p>
          You do not need a large catalog to justify a planned store page. You need a clear order of questions and one module for each.
        </p>
        <ul>
          <li><strong>Set the tier first:</strong> the banner decides whether a small product reads as premium or cheap</li>
          <li><strong>Name every tool:</strong> a kit sells better when each piece has a visible job</li>
          <li><strong>Show the routine:</strong> suede buyers worry about damage, and steps answer that worry</li>
          <li><strong>Widen the use case:</strong> icons for every suede item turn one purchase into many uses</li>
          <li><strong>End on the product:</strong> the last module should put the pack back in front of the shopper</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-storefront-design-guide/">Amazon Storefront Design: How to Build a Brand Store That Converts</a></li>
          <li><a href="/amazon-multi-category-store-navigation/">How I Plan Amazon Brand Store Navigation for Multiple Product Categories</a></li>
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
          The Fiamme store works as a single argument told in seven steps: who the brand is, what the product is, what is in the box, why it is trustworthy, how to use it, what else it is for, and the pack one more time. Each module does one job and reads on a phone. If you sell suede, nubuck or leather care and want a Brand Store planned the same way, the full page is on the Fiamme portfolio page, and the Brand Store service page lists what a store costs.
        </p>
      </BlogLayout>
    </>
  )
}
