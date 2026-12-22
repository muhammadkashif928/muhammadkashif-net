import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('custom-grocery-ecommerce-website-stripe-case-study')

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

export default function CustomGroceryEcommerceWebsiteStripeCaseStudy() {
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
          Ventara Mart is an online store for groceries and everyday essentials, shipped from a Chicago-area warehouse. One shop carries pantry staples such as basmati rice, atta, daal, spices and tea next to home and kitchen, electronics, beauty and lifestyle products. The owners of Ventara ONE asked me for a store that makes that wide a catalog feel easy to shop. I designed and coded it from scratch, with no theme and no page builder, and connected Stripe for payments. This case study covers how the store is organized, how the product page is built, and why I put the delivery terms where I did, for any US business weighing a custom ecommerce website against an off-the-shelf theme.
        </p>

        <ProjectLinks
          brand={'Ventara ONE'}
          name={'Ventara ONE website'}
          href={'/portfolio/ventara-one-website/'}
          site={'https://www.ventaraone.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The store launched with 13 departments and 165 products. Everything a shopper sees, from the homepage to checkout, was designed and built for this business. It is hosted on Vercel, so pages load quickly and stay up.
        </p>
        <ul>
          <li><strong>Client:</strong> Ventara ONE, trading as Ventara Mart</li>
          <li><strong>Type:</strong> online store for groceries and everyday essentials, shipped from Chicago</li>
          <li><strong>Scope:</strong> design and development, 13 departments and 165 products</li>
          <li><strong>Stack:</strong> custom storefront, Stripe checkout, hosted on Vercel</li>
        </ul>

        <h2>The problem: a wide catalog in one store</h2>
        <p>
          A specialty grocery store has a clear shape. A store that sells rice and spices next to cookware and electronics does not. The risk is a homepage that tries to say everything and a navigation that buries most departments.
        </p>
        <p>
          I set three goals for the build. A shopper should find any department in one tap. They should trust the price and the delivery terms before they reach the cart. And checkout should be quick, with the payment methods they already use.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THE SHOPPING PATH'}
          caption={'Each step removes one reason to leave. The delivery terms appear before the cart, not at it.'}
          items={[{ label: 'FIND THE DEPARTMENT', note: 'Category bar, all-categories menu and search on every page' }, { label: 'TRUST THE PRODUCT', note: 'Price, delivery terms and buy buttons beside the photo' }, { label: 'PAY QUICKLY', note: 'Stripe checkout with cards, Apple Pay and Google Pay', emphasis: true }]}
        />

        <h2>Navigation that keeps every department a tap away</h2>
        <p>
          Every page carries the same header: the Ventara Mart logo, the main links, sign-in and the bag. Below it sits a search box that reads Search for anything, an All categories button and a scrolling row of departments, starting with New Arrivals, Grocery and Pantry, Home and Kitchen, Electronics and Tech, and Health and Beauty.
        </p>
        <p>
          That second row is the most important part of the store. It means any of the 165 products is one or two taps away from wherever the shopper is, without opening a menu. On a phone, the same row becomes a swipeable bar under a sticky header.
        </p>
        <p>
          The homepage then sells by department. A hero slider leads with Your pantry, stocked and delivered over a photograph of spice spoons, with Shop groceries and All categories buttons. Next to it, two tiles point to the week&rsquo;s deals and to gifting. Further down come shop-by-category tiles, trending tabs, featured edits, popular departments, the store promise and a help center.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The homepage on desktop and on a phone, with the search box and department bar in both.'}
          items={[{ src: '/case-studies/ventara-one-website/desktop-home-hero-640.webp', alt: 'Ventara Mart desktop homepage with the Your pantry, stocked and delivered slide beside deals and gifting tiles', href: '/portfolio/ventara-one-website/', title: 'Ventara ONE — Homepage' }, { src: '/case-studies/ventara-one-website/mobile-home-top.webp', alt: 'Ventara Mart homepage on a phone with search box, All categories button and the grocery hero slide', href: '/portfolio/ventara-one-website/', title: 'Ventara ONE — Homepage on a phone' }, { src: '/case-studies/ventara-one-website/desktop-home-full.webp', alt: 'Full Ventara Mart homepage with hero slider, category tiles, trending products, featured edits and help center', href: '/portfolio/ventara-one-website/', title: 'Ventara ONE — Full homepage' }]}
        />

        <h2>Department pages built to scan</h2>
        <p>
          Each department has its own landing page. Grocery and Pantry, for example, opens with a full-width photo of spices and garlic on wood, a breadcrumb, a one-line description of what the department carries and a product count. Below that, the product grid has a sort menu and add-to-cart buttons on each card.
        </p>
        <p>
          The photo header does more than look good. It tells the shopper they are in the right place before they read anything, which matters in a store where the next department over might be electronics.
        </p>

        <h2>Product pages built for a quick yes</h2>
        <p>
          On the product page, everything needed to decide sits beside the photo: the product name, the price, the delivery terms, a quantity selector, Add to cart and Buy it now. A small panel below repeats the free-shipping threshold, notes that checkout is secured by Stripe and gives a support email. The description and details follow underneath.
        </p>
        <p>
          Bulky items were the case I paid most attention to. The HexClad cookware set, for instance, shows a highlighted note directly under the price stating its per-unit delivery fee is added at checkout. A shopper should never meet a fee for the first time on the payment screen.
        </p>
        <PostFigure
          kind={'compare'}
          label={'WHERE THE DELIVERY FEE APPEARS'}
          caption={'The same fee feels very different depending on when the shopper first sees it.'}
          items={[{ label: 'AT CHECKOUT', note: 'The fee is a surprise on the payment screen, at the moment of commitment.' }, { label: 'ON THE PRODUCT PAGE', note: 'The fee sits under the price, so the shopper decides with the full picture.', emphasis: true }]}
        />
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'A department page and a product page, both under the same header and department bar.'}
          items={[{ src: '/case-studies/ventara-one-website/desktop-category-top.webp', alt: 'Ventara Mart Grocery and Pantry department page with a spice photo header, product count and sort menu', href: '/portfolio/ventara-one-website/', title: 'Ventara ONE — Department page' }, { src: '/case-studies/ventara-one-website/desktop-product-top.webp', alt: 'Ventara Mart product page for a HexClad cookware set with price, bulky-item delivery note, Add to cart and Buy it now', href: '/portfolio/ventara-one-website/', title: 'Ventara ONE — Product page' }]}
        />

        <h2>A phone layout for every section</h2>
        <p>
          Grocery shopping is a quick, repeat task, and a lot of it happens on a phone. So I did not shrink the desktop store. Every section has its own phone layout.
        </p>
        <p>
          On a phone, the header stays pinned to the top with the menu, logo, search, account and bag icons. The search box and the All categories button sit directly underneath, followed by the department row, which the shopper swipes sideways. The hero slide stacks its headline, description and two full-width buttons so they are easy to hit with a thumb, and the deals and gifting tiles follow as full-width cards below it.
        </p>

        <h2>Stripe checkout and the trust details</h2>
        <p>
          Payments run through Stripe. Shoppers can pay with Visa, Mastercard or American Express, or with Apple Pay and Google Pay, and each product page offers a Buy it now shortcut beside Add to cart.
        </p>
        <p>
          Around checkout, the store carries the details a new customer looks for before handing over a card number.
        </p>
        <ul>
          <li><strong>Store promise strip:</strong> free shipping threshold, secure checkout by Stripe, real human support and curated quality, right under the hero</li>
          <li><strong>Help center:</strong> a help center FAQ for common questions</li>
          <li><strong>Returns policy:</strong> a published 30-day returns policy</li>
          <li><strong>Customer accounts:</strong> sign-in with order tracking</li>
          <li><strong>Contact form:</strong> which also takes wholesale and bulk inquiries</li>
        </ul>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/what-is-website/">What is website?</a></li>
          <li><a href="/private-label-brand-identity-packaging/">Private Label Brand Identity: Packaging, Visual Systems, and Trust Signals</a></li>
          <li><a href="/mobile-first-amazon-listing-design/">Mobile-First Amazon Listing Design: Most Shoppers Never See Your Desktop Layout</a></li>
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
          A custom ecommerce website earns its cost when your catalog or your delivery rules do not fit a theme&rsquo;s assumptions. Ventara Mart has both: departments that have little in common and bulky items with their own fees. Building it from scratch let me put a department bar on every page, the delivery terms beside the price and Stripe checkout one tap from the product. You can scroll the full homepage, department page and product page on the Ventara ONE portfolio page. If you are planning an online store with a catalog like this, I design and build them from scratch.
        </p>
      </BlogLayout>
    </>
  )
}
