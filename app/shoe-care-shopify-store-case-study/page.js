import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('shoe-care-shopify-store-case-study')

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

export default function ShoeCareShopifyStoreCaseStudy() {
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
          Eagle Shoe Care is a Chicago brand with a wide range of leather, suede and sneaker care. It has two very different customers: people who buy one tin of mink oil, and shops that buy it by the case. Most brand sites serve one of those well and hide the other. I designed and built Eagle&rsquo;s store on Shopify with a fully custom theme, no bought template, so that one site does both jobs: shoppers find the right product and buy it on Amazon, and retailers apply for a wholesale account, sign in and order at their own pricing. This post explains the decisions behind it. Screenshots of every page are on the Eagle Shoe Care website portfolio page, and the live store is at eagleshoecare.com.
        </p>

        <ProjectLinks
          brand={'Eagle Shoe Care'}
          name={'Eagle Shoe Care website'}
          href={'/portfolio/eagle-shoe-care-website/'}
          site={'https://www.eagleshoecare.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          Client: Eagle Shoe Care. Platform: Shopify, with a custom theme written for the brand. Scope: design and development of the retail store and the B2B wholesale flow. Built with Liquid, HTML, CSS and JavaScript, with Shopify Forms handling the applications.
        </p>
        <p>
          The range covers around 80 products in 20 collections, from cleaners and conditioners to protectors, kits and brushes.
        </p>
        <PostFigure
          kind={'compare'}
          label={'TWO CUSTOMERS, ONE STORE'}
          caption={'The store had to serve a single shopper and a shop owner without either one getting in the other\'s way.'}
          items={[{ label: 'RETAIL SHOPPER', note: 'Finds the right product by material and job, sees proof, and buys through a direct link to the Amazon listing.' }, { label: 'WHOLESALE BUYER', note: 'Sees the trade terms, applies with a resale certificate, then signs in to see account pricing and order by the case.', emphasis: true }]}
        />

        <h2>Why a custom Shopify theme</h2>
        <p>
          A theme from the Shopify store would have worked as a generic shop. But Eagle needed several things that themes do not do out of the box: a product finder, drag-to-compare before-and-after photos, collections organized by the job a product does, and a wholesale path with the same prominence as retail.
        </p>
        <p>
          Building the theme from scratch meant each section was designed for this brand and this range. The look follows the products themselves: black backgrounds, gold type and dark, moody photography of boots and kits, so the site feels like the packaging a buyer already has in their hand.
        </p>
        <WorkThumbs
          label={'THE HOMEPAGE'}
          caption={'The desktop and phone versions of the homepage, each with its own layout rather than one squeezed into the other.'}
          items={[{ src: '/case-studies/eagle-shoe-care-website/desktop-home-top.webp', alt: 'Eagle Shoe Care desktop homepage with a Premium Care. Built to Last. headline beside a leather care kit and a black boot, and Apply for Wholesale and All Products buttons', href: '/portfolio/eagle-shoe-care-website/', title: 'Eagle Shoe Care — desktop homepage' }, { src: '/case-studies/eagle-shoe-care-website/mobile-home-top.webp', alt: 'Eagle Shoe Care homepage on a phone, with the headline stacked above the kit and boot photo and an Apply for Wholesale button below', href: '/portfolio/eagle-shoe-care-website/', title: 'Eagle Shoe Care — homepage on a phone' }]}
        />

        <h2>Helping shoppers find the right product</h2>
        <p>
          A shoe care range is confusing from the outside. Someone with salt-stained suede boots and someone with dull leather dress shoes need very different products, and most shoppers do not know the names. So the store gives them several ways in.
        </p>
        <ul>
          <li><strong>Product finder.:</strong> Two questions, what are you caring for and what do you need to do, point the shopper to the right product.</li>
          <li><strong>Shop by job.:</strong> Collections grouped the way people think, clean, protect and preserve, alongside kits and best sellers.</li>
          <li><strong>Before-and-after sliders.:</strong> Drag-to-compare photos show the result on a real shoe before the shopper reads a word.</li>
          <li><strong>Care guides and video.:</strong> A blog of how-to guides and a see-it-in-action video section answer the questions buyers search for.</li>
        </ul>
        <PostFigure
          kind={'stack'}
          label={'THE HOMEPAGE, TOP TO BOTTOM'}
          caption={'Each section answers the next question a visitor has, and the wholesale panel sits in the main flow rather than the footer.'}
          items={[{ label: 'HERO', note: 'Premium care, built to last, with wholesale and all-products buttons' }, { label: 'BEST SELLERS', note: 'The products most visitors are looking for' }, { label: 'CLEAN, PROTECT, PRESERVE', note: 'The range organized by job' }, { label: 'BEFORE AND AFTER', note: 'Drag-to-compare proof on real shoes' }, { label: 'PRODUCT FINDER', note: 'Two questions to the right product' }, { label: 'STOCK EAGLE', note: 'The wholesale panel', emphasis: true }]}
        />

        <h2>Retail sales routed to Amazon</h2>
        <p>
          Eagle already sells its retail range on Amazon. Running a second retail checkout on Shopify would have meant a second inventory pool and a second set of orders to fulfill. Instead, each retail product&rsquo;s button links straight to its Amazon listing.
        </p>
        <p>
          The shopper still gets Prime delivery through Amazon, and Eagle keeps one place to fulfill retail orders. The website&rsquo;s job on the retail side is to inform and persuade; Amazon handles the transaction. If you are weighing the same choice, the main question is whether you want to run fulfillment in two places.
        </p>

        <h2>Wholesale built in, not bolted on</h2>
        <p>
          Wholesale is not a hidden link in the footer. It has its own button in the header, the main call to action in the hero and a full Stock Eagle panel on the homepage. For a brand that wants more shops to carry its range, that visibility is the point.
        </p>
        <p>
          The application page puts the trade terms beside the form, so a buyer knows the rules before filling anything in: high dealer margins, kits rather than single bottles, retail-ready boxed and barcoded products, a one-case minimum with no pallet minimum, shipping from the USA in three to four business days, and approval in one business day. The form asks for the business details and takes a resale certificate upload.
        </p>
        <p>
          Approved accounts sign in on the same site to see their pricing and place orders. There is also a browsable catalog page and a free sample kit request form, so a shop can try the products before it commits to a case order.
        </p>
        <WorkThumbs
          label={'THE WHOLESALE FLOW'}
          caption={'The application page with the trade terms beside the form, and the homepage hero that leads with the wholesale button.'}
          items={[{ src: '/case-studies/eagle-shoe-care-website/desktop-wholesale-top.webp', alt: 'Eagle Shoe Care Apply for a Wholesale Account page with the application form on the left and a Why Shops Stock Eagle list of trade terms on the right', href: '/portfolio/eagle-shoe-care-website/', title: 'Eagle Shoe Care — wholesale application' }, { src: '/case-studies/eagle-shoe-care-website/desktop-home-hero-640.webp', alt: 'Eagle Shoe Care homepage hero with a black boot, mink oil tin and leather care kit beside an Apply for Wholesale button', href: '/portfolio/eagle-shoe-care-website/', title: 'Eagle Shoe Care — homepage hero' }]}
        />

        <h2>Designed for phones, not shrunk for them</h2>
        <p>
          Every section has its own phone layout, with a slide-out menu and stacked product cards, rather than the desktop squeezed down. The hero headline sits above the product photo, the wholesale button stays within thumb reach, and the product finder and sliders work by tap and drag.
        </p>
        <p>
          This matters for both audiences. A shopper usually arrives from a phone, and a shop owner is just as likely to check a supplier between customers on their phone as at a desk.
        </p>

        <h2>What other shoe and leather care brands can take from this</h2>
        <p>
          If you sell through Amazon and to retailers, your website has a different job from a normal online store. A few principles from this build apply widely.
        </p>
        <ul>
          <li><strong>Decide where retail transactions happen.:</strong> If Amazon already fulfills your retail orders, link to it and let the site focus on helping people choose.</li>
          <li><strong>Make wholesale as visible as retail.:</strong> If you want stockists, put the application in the header and hero, not the footer.</li>
          <li><strong>Show terms before the form.:</strong> A buyer who knows the minimum and shipping rules up front sends a better application.</li>
          <li><strong>Help people choose by material and job.:</strong> Most shoppers know the problem, not the product name.</li>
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
          The Eagle Shoe Care store is one Shopify site doing two jobs: helping a shopper find the right care product and sending them to Amazon to buy it, and giving a shop owner everything they need to apply, get approved and order by the case. A custom theme made that possible without compromise on either side. If you run a shoe or leather care brand and need a store that handles retail and wholesale, the full screenshots are on the portfolio page, and you can see the live site at eagleshoecare.com.
        </p>
      </BlogLayout>
    </>
  )
}
