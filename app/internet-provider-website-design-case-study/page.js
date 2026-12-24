import BlogLayout from '@/components/BlogLayout'
import BlogStructuredData from '@/components/BlogStructuredData'
import PostFigure from '@/components/PostFigure'
import WorkThumbs from '@/components/WorkThumbs'
import ProjectLinks from '@/components/ProjectLinks'
import { getBlogPost } from '@/data/blog'
import { createMetadata } from '@/lib/seo'

const post = getBlogPost('internet-provider-website-design-case-study')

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

export default function InternetProviderWebsiteDesignCaseStudy() {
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
          Pak Tele Net is a fiber internet provider in Burewala, Pakistan, covering the city and every village within 20 km of it. Its customers find it on their phones, ask about a connection on WhatsApp and pay their bills through mobile wallets, and many of them read Urdu more comfortably than English. I designed and built the website from scratch around those habits. The location is far from the US, but the problem is the one every local service business faces: a customer on a phone, deciding quickly, who needs to know the price, whether you cover their area and how to reach you. This case study explains how I handled each of those, including how to design a bilingual website that stays clean.
        </p>

        <ProjectLinks
          brand={'Pak Tele Net Internet'}
          name={'Pak Tele Net website'}
          href={'/portfolio/pak-tele-net-website/'}
          service={post.service}
        />

        <h2>The project at a glance</h2>
        <p>
          The site has five pages, with the homepage carrying almost the whole customer journey. It is a custom React web app styled with Tailwind CSS, with no template underneath. For privacy, account numbers, phone numbers and the account holder&rsquo;s name are blurred in the screenshots.
        </p>
        <ul>
          <li><strong>Client:</strong> Pak Tele Net Internet, a fiber internet provider</li>
          <li><strong>Type:</strong> bilingual English and Urdu website for a local service business</li>
          <li><strong>Scope:</strong> design and development, five pages</li>
          <li><strong>Stack:</strong> React and Tailwind CSS</li>
        </ul>

        <h2>Designing for a customer on a phone</h2>
        <p>
          Nearly every Pak Tele Net customer arrives on a phone, so I designed the phone layout as the main version, not an afterthought. Every section has its own mobile layout, and a green WhatsApp button floats in the corner of every screen.
        </p>
        <p>
          The whole path fits on one homepage: pick a speed, check the area, get connected, pay the bill. Each of those steps is its own section, in the order a new customer thinks about them, so nobody has to find a menu to keep going.
        </p>
        <p>
          The look comes from the product itself. The hero is near-black with streaks of orange light running through it like fiber-optic strands, and a faint FIBER outline sits behind the buttons. Orange is the one accent color, used for the word Unlimited, the Get a connection button and the key numbers. In the header, next to the menu, a small pill shows Burewala with the current local time and date, a quiet signal that this is a local company rather than a national brand.
        </p>
        <PostFigure
          kind={'sequence'}
          label={'ONE PAGE, FOUR STEPS'}
          caption={'The homepage follows the order a new customer decides in. Each step is a section, not a separate page to find.'}
          items={[{ label: 'PICK A SPEED', note: 'Package cards with the popular plan highlighted' }, { label: 'CHECK THE AREA', note: 'Coverage map with the 20 km radius' }, { label: 'GET CONNECTED', note: 'Three steps, starting on WhatsApp', emphasis: true }, { label: 'PAY THE BILL', note: 'Wallets and bank accounts on one card grid' }]}
        />
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The hero on desktop and on a phone, with the English headline, the Urdu line and the WhatsApp button.'}
          items={[{ src: '/case-studies/pak-tele-net-website/desktop-home-hero-640.webp', alt: 'Pak Tele Net desktop homepage hero reading Fast. Reliable. Unlimited. over orange fiber-optic light streaks', href: '/portfolio/pak-tele-net-website/', title: 'Pak Tele Net — Homepage' }, { src: '/case-studies/pak-tele-net-website/mobile-home-top.webp', alt: 'Pak Tele Net homepage on a phone with the bilingual headline, Get a connection button and floating WhatsApp icon', href: '/portfolio/pak-tele-net-website/', title: 'Pak Tele Net — Homepage on a phone' }]}
        />

        <h2>English and Urdu, side by side</h2>
        <p>
          A bilingual site usually goes wrong in one of two ways: a language toggle that hides half the audience behind a click, or every paragraph doubled until the page is twice as long. I chose a third route. The headlines and key lines carry an Urdu line in Nastaliq script directly under the English. The hero reads Fast. Reliable. Unlimited. with an Urdu line beneath it saying fiber internet is now in your city.
        </p>
        <p>
          That way every visitor reads the offer in the language they trust, without a switch and without a wall of duplicated text. Nastaliq is a flowing, calligraphic script, so it also gives the dark, high-contrast design a distinct local character.
        </p>
        <p>
          The same approach works for a US business serving customers who are more comfortable in Spanish or another language: put the second language where the decision happens, not everywhere.
        </p>

        <h2>Packages, coverage and the case for fiber</h2>
        <p>
          Under the hero, a row of four numbers sums up the offer: ten speed packages, the top speed, the 20 km service range and unlimited data. The Pick your speed section then shows the four main packages as cards, 10, 20, 50 and 100 Mbps, with the 20 Mbps card marked Popular and outlined in orange. Each card lists what the plan suits, from browsing to HD streaming and gaming, and a link opens all ten packages.
        </p>
        <p>
          A section titled Internet that just keeps up explains what fiber means in daily use: lag-free gaming, HD streaming, unlimited downloads and fast uploads. Then comes the coverage section, All of Burewala, plus 20 km around, next to a live map with the service radius drawn as a circle around the city. People can see their village is inside it before they ever send a message.
        </p>
        <PostFigure
          kind={'grid'}
          label={'THE OFFER AT A GLANCE'}
          caption={'Four facts sit right under the hero, so a visitor knows the shape of the service before scrolling.'}
          items={[{ label: '10 PACKAGES', note: 'Four main plans shown as cards' }, { label: 'FIBER SPEEDS', note: 'Plans for browsing, streaming and gaming' }, { label: '20 KM RANGE', note: 'The city and surrounding villages' }, { label: 'UNLIMITED DATA', note: 'Downloading and uploading', emphasis: true }]}
        />

        <h2>WhatsApp-first contact and phone bill payment</h2>
        <p>
          Local customers already ask for a connection on WhatsApp, so the site meets them there instead of pushing them into a web form. The Online in 3 easy steps section lays out the process, message us, we install, go online, with a Start step 1 on WhatsApp button underneath. The closing sections, Ready for faster internet? and Let&rsquo;s get you connected, lead to WhatsApp and a phone call.
        </p>
        <p>
          Bill payment works the same way. A Pay your bill from your phone section shows every option on one card grid: JazzCash, Easypaisa, SadaPay and bank transfer, with a full Pay Bill page behind it. A short FAQ answers the questions people would otherwise message about, such as which areas are covered and how to pay the monthly bill.
        </p>
        <ul>
          <li><strong>Floating WhatsApp button:</strong> on every screen</li>
          <li><strong>Three-step setup:</strong> that starts with a WhatsApp message</li>
          <li><strong>Pay Bill page:</strong> with every wallet and bank account in one place</li>
          <li><strong>Local SEO:</strong> built for searches like fiber internet Burewala</li>
        </ul>
        <WorkThumbs
          label={'FROM MY WORK'}
          caption={'The full homepage on desktop: packages, why fiber, coverage map, three steps, bill payment, FAQ and contact.'}
          items={[{ src: '/case-studies/pak-tele-net-website/desktop-home-full.webp', alt: 'Full Pak Tele Net homepage with speed package cards, coverage map, three setup steps, bill payment grid and FAQ', href: '/portfolio/pak-tele-net-website/', title: 'Pak Tele Net — Full homepage' }, { src: '/case-studies/pak-tele-net-website/desktop-home-hero-960.webp', alt: 'Pak Tele Net hero with Get a connection and See packages buttons and a panel listing apps it works with', href: '/portfolio/pak-tele-net-website/', title: 'Pak Tele Net — Hero detail' }]}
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
          A good local service website is built around how customers already behave, not around a template&rsquo;s idea of a company site. For Pak Tele Net that meant phone first, two languages where the decision happens, a map instead of a list of towns, and WhatsApp instead of a contact form. If you run an internet provider, a home service company or any local business whose customers decide on a phone, the same structure applies. You can scroll the full homepage, desktop and phone, on the Pak Tele Net portfolio page, and if you want a website built the same way for your business, I design and build them from scratch.
        </p>
      </BlogLayout>
    </>
  )
}
