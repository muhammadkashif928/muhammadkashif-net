import LxShell from '@/components/lx/LxShell'
import JsonLd from '@/components/JsonLd'
import { Icon, Pill } from '@/components/lx/Icons'
import { Faq, Steps, PageHero, Facts, SecHead, FeaturedCards, Reviews } from '@/components/lx/Sections'
import { hireMonth, monthWork, monthSteps, monthFaqs } from '@/data/hire-month'
import { createMetadata, getFaqJsonLd, absoluteUrl, siteConfig } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Hire an Amazon & Shopify Designer for a Month | Muhammad Kashif',
  description: `Hire Muhammad Kashif for one month at a flat ${hireMonth.price} USD: Amazon listing images, A+ Content, carousels, ad videos and Shopify design.`,
  path: hireMonth.path,
  image: '/images/profile-2026.jpg',
  imageAlt: 'Muhammad Kashif, e-commerce designer for Amazon and Shopify brands',
  keywords: ['hire Amazon designer monthly', 'monthly e-commerce designer', 'hire Shopify designer for a month', 'Amazon listing designer for hire', 'freelance designer monthly rate'],
})

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': absoluteUrl(`${hireMonth.path}#service`),
  name: 'Monthly e-commerce design hire',
  serviceType: 'E-commerce design',
  description: metadata.description,
  url: absoluteUrl(hireMonth.path),
  provider: { '@id': `${siteConfig.url}/#service` },
  areaServed: 'Worldwide',
  offers: { '@type': 'Offer', name: 'One month', price: hireMonth.priceUsd, priceCurrency: 'USD', url: absoluteUrl(hireMonth.order), availability: 'https://schema.org/InStock' },
}

export default function HireMePage() {
  return (
    <LxShell>
      <JsonLd data={[schema, getFaqJsonLd(monthFaqs.map(([q, a]) => ({ q, a })))]} />
      <main id="main-content">
        <PageHero
          watermark="HIRE ME"
          crumb={[{ label: 'Hire me' }]}
          path={hireMonth.path}
          lines={['Hire me for', 'one month.']}
          lead={`${hireMonth.price} USD, flat. Bring the design work that is waiting across your listings, store, social and ads, and we will work through it together.`}
          aside={<Facts items={[
            ['Price', `${hireMonth.price} USD`],
            ['Length', 'One month'],
            ['Payment', 'Once, by card'],
            ['Renewal', 'Never automatic'],
            ['You work with', 'Me, directly'],
          ]} />}
        >
          <div className="ctas rv" data-gate="" style={{ '--ry': '10px', '--rd': '700ms' }}>
            <Pill variant="dark" arrow="up-right" href={hireMonth.order}>Book your month · {hireMonth.price}</Pill>
            <Pill variant="outline" arrow={null} data-go="contact" data-service={hireMonth.enquiry}>Ask first</Pill>
          </div>
        </PageHero>

        <section className="section" id="included">
          <div className="shell section__in">
            <SecHead eyebrow="What the month can cover" title="One month. Any mix of these." lead="Spend the month on one big project or spread it across several. We agree the list and the order before it starts." />
            <ul className="mwork">
              {monthWork.map(([icon, title, text, href], i) => (
                <li key={title} className="rv" style={{ '--rd': `${(i % 3) * 90}ms` }}>
                  <a className="mwork__card" href={href}>
                    <span className="mwork__ic"><Icon name={icon} /></span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="mwork__go">See more <Icon name="arrow-ur" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="shell section__in section__in--tight">
            <SecHead eyebrow="How it works" title="Book. Agree the plan. Start.">
              <div className="rv" style={{ '--ry': '12px', '--rd': '150ms' }}><Pill variant="outline" arrow="up-right" href="https://cal.com/kashifdesign/listing-teardown-call" external>Book a 10-min call</Pill></div>
            </SecHead>
            <Steps items={monthSteps} />
          </div>
        </section>

        <section className="section">
          <div className="shell section__in section__in--tight">
            <SecHead eyebrow="Recent work" title="See what you are hiring.">
              <div className="rv" style={{ '--ry': '12px', '--rd': '150ms' }}><Pill variant="outline" href="/my-portfolio/">Open the portfolio</Pill></div>
            </SecHead>
            <FeaturedCards />
          </div>
        </section>

        <section className="section">
          <div className="shell section__in section__in--tight">
            <SecHead eyebrow="Client reviews" title="What clients say." />
            <Reviews />
          </div>
        </section>

        <section className="section" id="questions">
          <div className="shell section__in section__in--tight">
            <div className="faq--split">
              <div className="sec-head" style={{ marginBottom: 0 }}>
                <div className="rv" style={{ '--ry': '10px' }}><span className="eyebrow">Before we start</span></div>
                <h2 className="sec-h2 lines" data-delay="120">A few things you might ask.</h2>
                <p className="sec-lead rv" style={{ '--ry': '12px', '--rd': '150ms' }}>Need just one piece? <a href="/services/" style={{ textDecoration: 'underline', textUnderlineOffset: 3, color: '#111' }}>See single services and prices</a>.</p>
              </div>
              <Faq items={monthFaqs} />
            </div>
          </div>
        </section>
      </main>
    </LxShell>
  )
}
