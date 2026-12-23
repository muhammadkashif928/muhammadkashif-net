import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('saas-website-design-case-study-tiktok-shop-analytics')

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

export default function SaasWebsiteDesignCaseStudyTiktokShopAnalytics() {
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
          Margilla is a profit analytics tool for TikTok Shop sellers. It pulls every fee and payout from the seller&rsquo;s shop, subtracts their real costs and shows what they actually keep, today, this week and this month. My job was the website that sells it. That is a specific problem: the product is numbers, the buyers are busy sellers who check their shop on a phone, and most of them have already been burned by tools that promised clarity and delivered a spreadsheet. I designed and coded the site from scratch. This case study covers the decisions behind it, for any US startup founder deciding how a SaaS website should introduce a data product.
        </p>

        <ProjectLinks
          brand={'Margilla'}
          name={'Margilla website'}
          href={'/portfolio/margilla-website/'}
          site={'https://margilla.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The site is the public front of the product: marketing pages, pricing, a demo, tools and the entry point to the app. It is a custom React web app, not a template, so it can share its look and its screens with the product itself.
        </p>
        <ul>
          <li><strong>Client:</strong> Margilla, profit analytics for TikTok Shop sellers</li>
          <li><strong>Type:</strong> SaaS marketing website</li>
          <li><strong>Scope:</strong> design and development, eleven public pages</li>
          <li><strong>Stack:</strong> React, TanStack and Tailwind CSS, on Cloudflare</li>
        </ul>

        <h2>Lead with what the seller keeps</h2>
        <p>
          The hero headline is Know what you actually keep. It speaks to the seller&rsquo;s real question, not to the product&rsquo;s features. Underneath, one sentence explains what Margilla does in plain words, followed by six short checkmarks: every TikTok fee from settlements, product costs per SKU, ads profitability, inventory planning, refund and return costs, and team access and roles.
        </p>
        <p>
          On the right of the hero sits a real screen from the dashboard: today, yesterday, month to date and a forecast for the month, with net profit at the top of each card and a month-to-date breakdown pulled out beside it. The buttons are Get started and See the dashboard, and a small line under them says every feature is included, billing is monthly or yearly and the seller can cancel anytime.
        </p>
        <p>
          Visually, I kept the palette tight: a near-black hero, warm off-white sections below it and a single copper-orange accent used for the eyebrow labels, the price tag and the main buttons. The navigation sits in a rounded white bar with Tools, Pricing, Demo and News, a language switch, Sign in and a black Get started button. With so many numbers on screen, the interface around them has to stay quiet, so the only color that competes for attention is the one pointing at the next step.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The hero on desktop and its phone layout, where the checkmarks and buttons stack for a thumb.'}
          items={[{ src: '/case-studies/margilla-website/desktop-home-hero-640.webp', alt: 'Margilla desktop homepage hero with the headline Know what you actually keep beside the profit dashboard', href: '/portfolio/margilla-website/', title: 'Margilla — Homepage' }, { src: '/case-studies/margilla-website/mobile-home-top.webp', alt: 'Margilla homepage on a phone with the headline, six feature checkmarks and a Get started button', href: '/portfolio/margilla-website/', title: 'Margilla — Homepage on a phone' }]}
        />

        <h2>Show the real dashboard, not a mockup</h2>
        <p>
          Every analytics tool claims to be clear. The fastest way to prove it is to show the screens. Below the hero, a section titled The real dashboard, not a mockup lets visitors switch between tabs of real product screens: profit tiles, chart, P&amp;L, products and cost of goods, and a map of sales by state.
        </p>
        <p>
          This is the single most important decision on the site. A seller who can explore the actual dashboard before creating an account does not need to imagine what they are buying. It also keeps the site honest, because what they see is what they get.
        </p>
        <PostFigure
          kind={'compare'}
          label={'TWO WAYS TO SHOW A PRODUCT'}
          caption={'For a data product, the real screen answers the question a polished mockup only raises.'}
          items={[{ label: 'STYLIZED MOCKUP', note: 'Looks tidy, but the visitor still has to guess what the product really shows.' }, { label: 'REAL DASHBOARD IN TABS', note: 'The visitor switches between the screens they will use once they have an account.', emphasis: true }]}
        />

        <h2>Name every cost the seller pays</h2>
        <p>
          TikTok Shop sellers know their sales figure. What they lose track of is the long list of deductions between sales and payout. So directly under the hero, a running strip headed Every cost, tracked automatically names them one by one: commission, shipping, refunds, ad spend and the rest.
        </p>
        <p>
          Further down, four feature rows go deeper, each pairing a short explanation with a real screen: accounting for every fee TikTok takes, keeping product costs accurate, spotting what is rising before it is obvious, and the costs nobody else counts, such as what each return cost in refunds, plus rent, staff and software spread across every day. After that, a toolkit section covers inventory planning, ads profitability, reimbursements, smart alerts, customer lifetime value and team roles.
        </p>
        <p>
          Seeing their own costs listed is what makes a seller think this tool was built for them.
        </p>

        <h2>Price up front, setup in three steps</h2>
        <p>
          The starting monthly price sits on the hero itself, in an orange tag over the dashboard screen. The pricing page then shows four plans with a monthly or yearly switch. For a self-serve product sold to small businesses, hiding the price behind a sign-up form mostly creates suspicion.
        </p>
        <p>
          A short section titled Set up in three minutes shows the onboarding as three steps, so the effort of trying the product is clear before anyone commits.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'SET UP IN THREE STEPS'}
          caption={'The onboarding is shown before sign-up, so the seller knows exactly what they are agreeing to do.'}
          items={[{ label: 'CONNECT YOUR SHOP', note: 'A secure, read-only TikTok Shop connection' }, { label: 'ADD PRODUCT COSTS', note: 'Enter what each product costs, once' }, { label: 'KNOW YOUR NUMBERS', note: 'Profit updates automatically', emphasis: true }]}
        />

        <h2>A demo, a free calculator and pages built for search</h2>
        <p>
          Not everyone is ready to connect their shop on the first visit. A demo page lets them explore the product first, and sign-in and sign-up lead into the app itself.
        </p>
        <p>
          For sellers who arrive from search, the site offers a free TikTok Shop profit calculator and a page comparing TikTok Shop tools. Both are useful on their own and both lead naturally to the product. News and guides, a language switch, clean URLs and a full sitemap complete the search side, and the homepage closes with an FAQ and a final Stop guessing. Start knowing. call to action.
        </p>
        <p>
          Sellers check TikTok Shop on their phones, so every section, dashboard screens included, has its own mobile layout.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The full homepage on desktop, from the hero and cost strip through the dashboard tabs, feature rows, toolkit, FAQ and sign-up.'}
          items={[{ src: '/case-studies/margilla-website/desktop-home-full.webp', alt: 'Full Margilla homepage with the dashboard tabs, three-step setup, feature rows, toolkit, FAQ and sign-up section', href: '/portfolio/margilla-website/', title: 'Margilla — Full homepage' }, { src: '/case-studies/margilla-website/desktop-home-hero-960.webp', alt: 'Margilla hero with the Get started and See the dashboard buttons under six feature checkmarks', href: '/portfolio/margilla-website/', title: 'Margilla — Hero detail' }]}
        />


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/what-is-website/">What is website?</a></li>
          <li><a href="/mobile-first-amazon-listing-design/">Mobile-First Amazon Listing Design: Most Shoppers Never See Your Desktop Layout</a></li>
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
          A SaaS website for a data product has one job above the rest: let the visitor see the product before asking for anything. On the Margilla site that means the real dashboard in tabs, every cost named, the price on the hero and a demo for anyone not ready to connect their shop. The same principles apply to most self-serve tools sold to small business owners. You can scroll the full homepage, desktop and phone, on the Margilla portfolio page, and if you are launching a SaaS product and need the website that sells it, I design and build these from scratch.
        </p>
      </BlogLayout>
    </>
  )
}
