import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('footwear-company-website-case-study')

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

export default function FootwearCompanyWebsiteCaseStudy() {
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
          Most of my work is for shoe care, leather care and footwear brands, usually on Amazon. Designer Trends Inc. asked for something different: a company website for the group that owns Eagle, Leather Hero, Fiammé and ToeArmor. Shoppers meet those brands on marketplaces. Retailers, distributors and journalists need to meet the company behind them, and they were not being served by a product listing. I designed and built the site from scratch in Next.js, with no theme and no page builder. This post walks through what it had to do, how I structured it, and the decisions behind the main pages, so you can judge whether the same approach fits your footwear or leather care business.
        </p>

        <ProjectLinks
          brand={'Designer Trends Inc.'}
          name={'Designer Trends Inc. website'}
          href={'/portfolio/designer-trends-inc-website/'}
          site={'https://www.designertrendsinc.com/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          Designer Trends Inc. describes itself as a group of premium footwear accessory and leather care brands. The website is a corporate site, not a store. Its job is to explain the company, show its brands, and bring in wholesale and distribution partners.
        </p>
        <p>
          The scope was design and development of seven pages plus a journal of 36 articles. It is built in Next.js with Tailwind CSS and hosted on Vercel.
        </p>
        <ul>
          <li><strong>Client:</strong> Designer Trends Inc., the group behind Eagle, Leather Hero, Fiammé and ToeArmor</li>
          <li><strong>Type:</strong> company website for a footwear and leather care group</li>
          <li><strong>Scope:</strong> design and development, seven pages and 36 articles</li>
          <li><strong>Stack:</strong> Next.js (React), Tailwind CSS, hosted on Vercel</li>
        </ul>

        <h2>Who the site is for, and what it has to do</h2>
        <p>
          A brand website usually sells to consumers. This one has a different reader. A buyer at a shoe repair chain, a regional distributor or a trade journalist lands on the site wanting to know three things: is this a real company, which brands does it own, and how do I open an account.
        </p>
        <p>
          So I set the site three jobs. Explain who the company is. Present each brand with its own character. And turn interested retailers into wholesale and distribution inquiries. Every page decision below comes back to one of those.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'THREE JOBS, IN ORDER'}
          caption={'A retailer\'s visit follows a simple path. The site is built so each step leads to the next without a dead end.'}
          items={[{ label: 'WHO IS THIS COMPANY', note: 'Homepage overview, About, history and people' }, { label: 'WHAT DO THEY MAKE', note: 'Brands page and the homepage brand spotlight' }, { label: 'HOW DO I BUY', note: 'Retailers link, announcement bar and contact form', emphasis: true }]}
        />

        <h2>The homepage: company first, wholesale always one click away</h2>
        <p>
          The hero sets the tone in one line, Preserving Quality. Defining Trends., over a dark photograph of a glass office building carrying the company logo. Underneath, a short line positions the group in premium footwear accessories and specialized leather care, with two buttons: Explore Our Brands and Our Story.
        </p>
        <p>
          Above everything sits an announcement bar inviting applications from wholesale partners and distributors for Eagle Shoe Care, with an Apply Now link. It stays visible on every page, so a retailer never has to hunt for the way in. The navigation splits around a centered logo, with About, Brands and Contact on one side and Careers, Retailers and News on the other.
        </p>
        <p>
          Scrolling down, the homepage moves through a corporate overview, a card grid linking to brands, leadership, history and retailers, a purpose and values block, a strip of brand logos, a Four Brands, One Standard spotlight, the latest articles and a contact form. A visitor who reads only the homepage still gets the whole story.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The homepage hero on desktop, the full homepage, and the same hero rebuilt for a phone.'}
          items={[{ src: '/case-studies/designer-trends-inc-website/desktop-home-hero-640.webp', alt: 'Designer Trends Inc. desktop homepage hero with the headline Preserving Quality, Defining Trends over a glass office building', href: '/portfolio/designer-trends-inc-website/', title: 'Designer Trends Inc. — Homepage' }, { src: '/case-studies/designer-trends-inc-website/desktop-home-full.webp', alt: 'Full Designer Trends Inc. homepage showing the overview, brand cards, values, brand spotlight, news and contact form', href: '/portfolio/designer-trends-inc-website/', title: 'Designer Trends Inc. — Full homepage' }, { src: '/case-studies/designer-trends-inc-website/mobile-home-top.webp', alt: 'Designer Trends Inc. homepage on a phone with stacked headline, Explore Our Brands and Our Story buttons', href: '/portfolio/designer-trends-inc-website/', title: 'Designer Trends Inc. — Homepage on a phone' }]}
        />

        <h2>One home for four footwear and leather care brands</h2>
        <p>
          The hardest design problem on a group website is giving several brands their own personality without the site turning into a patchwork. Eagle sells shoe care supplies, kits, soles and conditioners. Leather Hero covers leather color restoration and repair. Fiammé is the luxury leather care line. ToeArmor makes protective toe guards for work boots. They do not look alike and should not be forced to.
        </p>
        <p>
          The Brands page opens with A Portfolio Built on Craft and the four brand logos on a slate blue band, followed by a tab row numbering each brand. Each brand then gets its own section with its story, product range and a link to its store. On the homepage, the Four Brands, One Standard spotlight does the same job in a compact list: pick a brand on the left and its panel opens on the right.
        </p>
        <p>
          The company frame stays fixed around them: the same slate blue, the same type, the same navigation. The brands bring their own logos and photography. That split is what keeps the site coherent while still letting a retailer see that Fiammé and ToeArmor are very different products.
        </p>
        <PostFigure
          kind={'grid'}
          label={'THE BRAND PORTFOLIO'}
          caption={'Four brands, four different buyers. Each gets its own section, story and store link inside one consistent company frame.'}
          items={[{ label: 'EAGLE', note: 'Shoe care supplies, kits, soles and conditioners' }, { label: 'LEATHER HERO', note: 'Leather color restoration and repair' }, { label: 'FIAMMÉ', note: 'Luxury leather care' }, { label: 'TOEARMOR', note: 'Toe guards for work boots' }]}
        />

        <h2>Pages that build trust with a retailer</h2>
        <p>
          Before a retailer opens an account, they check the company. The About page answers that: Crafting Excellence. Preserving Heritage., a short company story since 2012, a row of key company facts, a history timeline, the people behind the business and a section on responsible business. Careers and Retailers pages round it out.
        </p>
        <p>
          None of this is decoration. These are the pages a purchasing manager actually clicks before replying to a sales email, and a missing About page is a quiet reason not to reply.
        </p>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The Brands and About pages, both opening on the company\'s slate blue band.'}
          items={[{ src: '/case-studies/designer-trends-inc-website/desktop-brands-top.webp', alt: 'Designer Trends Inc. Brands page headed A Portfolio Built on Craft with Eagle, Leather Hero, Fiammé and ToeArmor logos', href: '/portfolio/designer-trends-inc-website/', title: 'Designer Trends Inc. — Brands page' }, { src: '/case-studies/designer-trends-inc-website/desktop-about-top.webp', alt: 'Designer Trends Inc. About page headed Crafting Excellence, Preserving Heritage with a row of company facts', href: '/portfolio/designer-trends-inc-website/', title: 'Designer Trends Inc. — About page' }]}
        />

        <h2>Turning interest into the right inquiries</h2>
        <p>
          Every call to action on the site leads to the same goal: a wholesale or distribution application. The announcement bar, the Retailers link and the contact form all point there.
        </p>
        <p>
          The contact form asks for the inquiry type up front, wholesale, distribution, press or general, so each message arrives already sorted. A built-in spam check keeps the inbox usable. Next to the form, a Partner With Us panel explains what each type of partner can expect.
        </p>
        <ul>
          <li><strong>Announcement bar:</strong> wholesale and distributor applications on every page</li>
          <li><strong>Retailers page:</strong> a direct path for stores that want to stock the brands</li>
          <li><strong>Sorted form:</strong> inquiry type chosen by the sender, with a spam check</li>
        </ul>

        <h2>A shoe care journal, and the technical foundations</h2>
        <p>
          The site launched with News and Insights, a journal of 36 shoe care and leather care articles, from fixing scuffed leather shoes to removing water stains from a leather bag. Each article ties back to the brands. For a company in a hands-on category, useful how-to content is the natural thing to publish.
        </p>
        <p>
          Under the hood, it is a custom Next.js build on Vercel, with a full sitemap and clean URLs. Cookie consent only loads ads after a visitor accepts. Every section has its own phone, tablet and desktop layout rather than a desktop page squeezed down.
        </p>


        <h2>Related Reading</h2>
        <ul>
          <li><a href="/amazon-listing-design-shoe-care-brands/">How I Design Amazon Listings for Shoe Care Brands Like Eagle Shoe Care</a></li>
          <li><a href="/private-label-brand-identity-packaging/">Private Label Brand Identity: Packaging, Visual Systems, and Trust Signals</a></li>
          <li><a href="/what-is-website/">What is website?</a></li>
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
          If you run a footwear, shoe care or leather care business and your brands are better known than your company, a corporate website is how retailers and distributors find the people behind the products. The Designer Trends Inc. site shows the shape I would recommend: a clear company story, a fair stage for every brand, and one obvious route to a wholesale conversation. You can scroll the full pages, desktop and phone, on the Designer Trends Inc. portfolio page, and if you want something similar for your own brands, I design and build these from scratch.
        </p>
      </BlogLayout>
    </>
  )
}
