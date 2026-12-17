import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('leather-care-brand-website-case-study')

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

export default function LeatherCareBrandWebsiteCaseStudy() {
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
          Leather Hero sells leather care and restoration products on Amazon. The brand already had strong listings, four of which I designed, but no home of its own: nowhere to send customers from the packaging, social posts or search, and nowhere to explain the full range. I designed and built that home. It is an 89-page site, every page designed and coded from scratch with no template or page builder, and every product ends in one clear action: Buy at Amazon, straight to the right listing, through a tracked link. This post covers why it was built that way and what went into it. Screenshots are on the Leather Hero website portfolio page, and the live site is at leatherherorestorer.com.
        </p>

        <ProjectLinks
          brand={'Leather Hero'}
          name={'Leather Hero website'}
          href={'/portfolio/leather-hero-website/'}
          site={'https://www.leatherherorestorer.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          Client: Leather Hero. Platform: a custom Next.js build with Tailwind CSS, hosted on Vercel. Scope: design and development of 89 pages, including 24 product pages, a shop with seven problem-led categories, a 48-post care journal, and brand story, contact and wholesale pages.
        </p>
        <PostFigure
          kind={'grid'}
          label={'WHAT THE SITE INCLUDES'}
          caption={'One site that explains the whole range, teaches people how to use it, and sends every purchase to the right Amazon listing.'}
          items={[{ label: '24 PRODUCT PAGES', note: 'Zoom photos, details, how-to tabs, specs' }, { label: 'SHOP AND SEARCH', note: 'Seven problem-led categories' }, { label: 'CARE JOURNAL', note: '48 how-to guides written for search' }, { label: 'BUY AT AMAZON', note: 'Tracked link on every product', emphasis: true }, { label: 'SEO FOUNDATIONS', note: 'Structured data, sitemap, clean URLs' }, { label: 'FORMS', note: 'Contact, wholesale and newsletter' }]}
        />

        <h2>The brief: a home for a brand that sells on Amazon</h2>
        <p>
          Amazon is a good place to sell and a poor place to build a brand. A listing page belongs to Amazon&rsquo;s layout, sits next to competitors&rsquo; ads, and cannot hold a library of care guides or explain how the full range fits together.
        </p>
        <p>
          Leather Hero wanted a place it controls: a URL to print on packaging and put in social bios, pages that can rank in Google for leather care questions, and a clear explanation of which product fixes which problem. But it did not want a second checkout. Its orders ship through Amazon, so the site&rsquo;s job was to inform and then hand the buyer to the right listing.
        </p>
        <PostFigure
          kind={'compare'}
          label={'WHO DOES WHAT'}
          caption={'The website and the Amazon listings have different jobs, and the tracked button connects them.'}
          items={[{ label: 'THE WEBSITE', note: 'Explains the range, answers care questions in guides, ranks in search, and collects contact and wholesale inquiries.' }, { label: 'AMAZON', note: 'Handles the purchase and delivery through listings the brand already runs.', emphasis: true }]}
        />

        <h2>Why a custom Next.js build instead of a theme</h2>
        <p>
          Because nothing is sold on the site itself, a store platform would have added cost and features the brand would never use. A custom build in Next.js gave full control over the design and the code, and hosting on Vercel keeps pages fast and reliably online.
        </p>
        <p>
          Every page is designed and coded from scratch. The look is clean and light, with navy type and soft gray backgrounds that let the product photos carry the color, which suits a range of brown bottles, tins and suede.
        </p>
        <WorkThumbs
          label={'THE HOMEPAGE'}
          caption={'The homepage hero on desktop and on a phone. Each section has its own phone layout rather than a squeezed desktop.'}
          items={[{ src: '/case-studies/leather-hero-website/desktop-home-top.webp', alt: 'Leather Hero desktop homepage with a Premium Leather Care and Restoration Products headline and a product carousel featuring a suede protector spray', href: '/portfolio/leather-hero-website/', title: 'Leather Hero — desktop homepage' }, { src: '/case-studies/leather-hero-website/mobile-home-top.webp', alt: 'Leather Hero homepage on a phone with the headline stacked above the suede protector and sneaker, and carousel arrows below', href: '/portfolio/leather-hero-website/', title: 'Leather Hero — homepage on a phone' }]}
        />

        <h2>Product pages that end in one action</h2>
        <p>
          Each of the 24 product pages has hover-zoom photos, the price, badges, details and how-to-use tabs, specifications and a share button. Everything on the page builds toward a single button: Buy at Amazon. A banner at the top of every page says the same thing, so nobody looks for a cart that does not exist.
        </p>
        <p>
          That button goes straight to the product&rsquo;s Amazon listing through an Amazon Attribution link. Without it, a brand website is invisible in Amazon reporting; with it, Leather Hero can see which pages send buyers to Amazon.
        </p>
        <p>
          Finding the right product matters as much as the product page. The shop has a full grid, seven problem-led categories such as leather, suede, auto, purse and boot stretchers, and a site search, so a buyer can get from the problem they have to the product that fixes it in a few taps.
        </p>

        <h2>A care journal written for search</h2>
        <p>
          People do not search for a brand name when their suede boots are stained. They search for how to clean suede. The 48-post care journal answers those questions: cleaning leather, using leather filler on cracks, cleaning suede, caring for a purse. Each guide links to the product the job needs, so a reader who arrives from Google has a direct path to the right listing.
        </p>
        <p>
          Behind the content, all 89 pages have structured data, clean URLs and a place in a full sitemap, so Google can understand both the products and the guides.
        </p>

        <h2>Forms, wholesale and the details that are easy to skip</h2>
        <p>
          Even a site that sends every order to Amazon needs ways for people to get in touch. The site has contact and wholesale inquiry forms with a built-in spam check, a newsletter sign-up, and cookie consent with settings.
        </p>
        <p>
          Every section is laid out separately for phone, tablet and desktop rather than just scaled down. Most visits come from a phone, so the phone version is the one most people see first.
        </p>

        <h2>What other Amazon brands can take from this</h2>
        <p>
          If your products sell on Amazon, a website does not have to be a second store. A few principles from this build apply to most Amazon-first brands.
        </p>
        <ul>
          <li><strong>Give every product one clear action.:</strong> If Amazon handles the order, make Buy at Amazon the only button that matters.</li>
          <li><strong>Track the hand-off.:</strong> An Amazon Attribution link shows which pages send buyers to your listings.</li>
          <li><strong>Organize by problem.:</strong> Buyers arrive with a stain, a crack or a stiff boot, not a product name.</li>
          <li><strong>Publish the guides your buyers search for.:</strong> Care content is what makes a brand site findable in Google, and each guide can link to the product it needs.</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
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
          The Leather Hero website gives an Amazon-first brand something its listings cannot: a home it controls, a library of care guides that can be found in search, and a clear map of the whole range. Every page still points to Amazon, through a tracked button, so the website and the listings work together rather than competing. If you sell leather or shoe care on Amazon and want a site built the same way, the full screenshots are on the portfolio page and the live site is at leatherherorestorer.com.
        </p>
      </BlogLayout>
    </>
  )
}
