import HeroWater from '@/components/lx/HeroWater'
import LxShell from '@/components/lx/LxShell'
import { Icon, Pill, Stars } from '@/components/lx/Icons'
import { SecHead, ServiceRows, FEATURED, PORTFOLIO_ONLY, WORK_CATEGORIES, VIDEO_CATEGORY } from '@/components/lx/Sections'
import Wallpapers from '@/components/lx/Wallpapers'
import { wallpapers } from '@/data/wallpapers'
import HireMonth from '@/components/lx/HireMonth'
import { hireMonth } from '@/data/hire-month'
import WorkCats from '@/components/lx/WorkCats'
import { adVideos } from '@/data/ad-videos'
import { SOFTWARE } from '@/components/lx/Case'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({
  title: 'Freelance Amazon Listing & A+ Content Designer',
  description: 'Hire Muhammad Kashif for Amazon listing images, A+ Content, Brand Stores and Shopify design. Remote freelance support for US, UK and European brands.',
  path: '/',
  image: '/images/profile-2026.jpg',
  imageAlt: 'Muhammad Kashif — E-commerce Creative Designer for Amazon and Shopify brands, in Kuching, Malaysia',
})

// [caption, title, portfolio thumbnail in public/images/lx/highlights/]
const HIGHLIGHTS = [
  ['Main images', 'Crafted to convert.', 'main-image'],
  ['Infographics', 'Benefits, made clear.', 'infographic'],
  ['A+ & Brand Stores', 'Designed to last.', 'brand-store'],
]
const ALL_WORK = [...FEATURED, ...PORTFOLIO_ONLY]
const WORK_CATS = [
  ...WORK_CATEGORIES.map(c => ({ ...c, n: ALL_WORK.filter(p => p.category === c.id).length })),
  { ...VIDEO_CATEGORY, n: adVideos.length + 1 },
]
const BRANDS = ['Angelus', 'Eagle Shoe Care', 'Leather Hero', 'Lincoln', 'Fiamme', 'Tarrago', 'Saphir', 'Rayln', 'Silver', 'Toe Armor', 'Venetian']

export default function Home() {
  return (
    <LxShell>
      <main id="main-content">

        {/* Hero: black-and-white portrait that ripples like water under the cursor */}
        <section className="hero" id="home">
          <div className="liquid" id="liquid" data-reveal="/images/lx/hero-reveal.jpg">
            <img src="/images/lx/hero.jpg" alt="Muhammad Kashif in a beige cap, round glasses and a black shirt, resting his chin on his hand" fetchPriority="high" decoding="async" width="2000" height="1333" />
            <HeroWater />
            {/* The cursor paints in the second photo (same pose, logo on the wall), in its own colours */}
            <canvas aria-hidden="true" />
          </div>
          <div className="hero__vignette" />
          <div className="hero__wm rv" data-gate="" aria-hidden="true">KASHIF</div>

          <div className="shell hero__grid">
            <div className="hero__left">
              <div className="rv" data-gate="" style={{ '--ry': '10px', '--rd': '200ms' }}><span className="eyebrow">Muhammad Kashif · Freelance E-commerce Designer</span></div>
              <h1 className="hero__h1 lines" data-gate="" data-delay="250" data-stagger="120" data-lines="Make your product|the one|they notice.">Make your product<br />the one<br />they notice.</h1>
              <div className="rating rv" data-gate="" style={{ '--ry': '10px', '--rd': '650ms' }}>
                <span className="rating__stars" aria-label="5 stars"><Stars /></span>
                <span className="rating__txt">200+ products designed</span>
              </div>
              <div className="ctas rv" data-gate="" style={{ '--ry': '10px', '--rd': '750ms' }}>
                <Pill variant="dark" data-go="contact">Get a project quote</Pill>
                <Pill variant="outline" arrow={null} data-go="work">See the work</Pill>
              </div>
              <div className="rv" data-gate="" style={{ '--ry': '10px', '--rd': '850ms' }}>
                <a className="hire-chip" href={hireMonth.path}>Hire me for one month · {hireMonth.price}<Icon name="arrow-ur" /></a>
              </div>
            </div>

            <div className="hero__right">
              <div className="hcard-wrap rv" data-gate="" style={{ '--ry': '16px', '--rs': 0.96, '--rd': '400ms' }}>
                <div className="hcard">
                  <div className="hcard__row" data-action="card-next" role="button" tabIndex={0} aria-label="Next highlight">
                    <div className="hcard__tile" aria-hidden="true">
                      {HIGHLIGHTS.map(([cap, , img], i) => <img key={cap} src={`/images/lx/highlights/${img}.webp`} alt="" width="320" height="320" decoding="async" className={`hcard__ic${i === 0 ? ' is-active' : ''}`} />)}
                    </div>
                    <div className="hcard__panel">
                      <div className="hcard__slot" aria-live="polite">
                        {HIGHLIGHTS.map(([cap, title], i) => (
                          <div key={cap} className={`hcard__item${i === 0 ? ' is-active' : ''}`}><p className="hcard__cap">{cap}</p><p className="hcard__title">{title}</p></div>
                        ))}
                      </div>
                      <div className="hcard__foot">
                        <div className="hcard__dots" aria-hidden="true">{HIGHLIGHTS.map((h, i) => <span key={h[0]} className={i === 0 ? 'is-active' : undefined} />)}</div>
                        <div className="hcard__ctrl">
                          <button type="button" className="prev" data-action="card-prev" aria-label="Previous"><Icon name="arrow" /></button>
                          <button type="button" data-action="card-next" aria-label="Next"><Icon name="arrow" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="partners rv" data-gate="" style={{ '--ry': '14px', '--rd': '550ms' }}>
                <p className="partners__lbl">A few brands I&apos;ve worked with</p>
                <ul>{BRANDS.map(b => <li key={b}><span className="partner"><Icon name="dot" />{b}</span></li>)}</ul>
              </div>
            </div>
          </div>

          <div className="shell hero__status rv" data-gate="">
            <span>8+ years of craft</span>
            <span className="mid">Based in Kuching · working remotely with US, UK &amp; European brands</span>
            <span className="scroll">Scroll to explore <span aria-hidden="true">↓</span></span>
          </div>
        </section>

        {/* About */}
        <section className="about" id="about">
          <HeroWater />
          <div className="shell about__grid">
            <div className="about__globe">
              <div className="about__orb">
                <Icon name="globe" className="i about__bigglobe" />
                <figure className="about__photo rv">
                  <img src="/images/kashif-portrait-ivory-v1.webp" alt="Muhammad Kashif in a denim jacket, cream cap and sunglasses" loading="lazy" decoding="async" />
                  <figcaption className="about__status">Available for new projects</figcaption>
                </figure>
              </div>
              <span className="eyebrow">The person behind the pixels</span>
              <div className="about__note rv">
                <Icon name="globe" />
                <span>Based in Kuching, Sarawak — working remotely with US, UK &amp; Canada brands.</span>
              </div>
            </div>
            <div className="about__stmt">
              <h2 className="about__h2 words">I&apos;m Kashif, an e-commerce creative designer with 8+ years helping products <span className="muted">across every category look their best — with hands-on design craft and AI-assisted retouching in every image.</span></h2>
              <div className="about__foot rv">
                <div>
                  <p className="lbl">Find me online</p>
                  <div className="socials">
                    <a className="soc soc--accent" href="https://www.linkedin.com/in/muhammadkashif928/" target="_blank" rel="noopener" aria-label="LinkedIn"><span className="soc__i"><Icon name="linkedin" /></span></a>
                    <a className="soc" href="https://instagram.com/muhammadkashif928" target="_blank" rel="noopener" aria-label="Instagram"><span className="soc__i"><Icon name="instagram" /></span></a>
                    <a className="soc" href="https://www.upwork.com/freelancers/~016edc19243e405472" target="_blank" rel="noopener" aria-label="Upwork"><span className="soc__i"><Icon name="upwork" /></span></a>
                  </div>
                </div>
                <div className="setup">
                  <p className="lbl">My setup</p>
                  <p className="setup__device">MacBook Pro M5 · 24 GB</p>
                  <p className="setup__tools">{SOFTWARE}</p>
                </div>
                <Pill variant="outline" href="/about/">About me</Pill>
              </div>
            </div>
          </div>
        </section>

        {/* Seen → Clicked → Sold */}
        <section className="band" aria-label="Seen, clicked, sold">
          <ul className="shell">
            <li className="rv" style={{ '--rd': '0ms' }}><div className="tile tile--light">Seen</div></li>
            <li className="rv" style={{ '--rd': '120ms' }}><div className="tile tile--accent">Clicked</div></li>
            <li className="rv" style={{ '--rd': '240ms' }}><div className="tile tile--dark" aria-label="then"><Icon name="arrow" /></div></li>
            <li className="rv" style={{ '--rd': '360ms' }}><div className="tile tile--ghost">Sold</div></li>
          </ul>
        </section>

        <HireMonth />

        {/* Selected work */}
        <section className="works" id="work">
          <div className="shell works__in">
            <div className="works__head">
              <div className="rv" style={{ '--ry': '10px' }}><span className="eyebrow eyebrow--pill">Browse work by type</span></div>
              <h2 className="works__h2 lines" data-delay="120">What are you looking for?</h2>
            </div>
            <WorkCats items={WORK_CATS} />
            <div className="works__more rv">
              <Pill variant="outline" href="/my-portfolio/">Open the portfolio</Pill>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="services" id="what-i-deliver">
          <HeroWater />
          <div className="shell services__in">
            <div className="rv" style={{ '--ry': '10px' }}><span className="eyebrow">What I deliver</span></div>
            <h2 className="services__h2 lines" data-delay="120">Design at every touchpoint.</h2>
            <ServiceRows />
            <div className="services__more rv">
              <Pill variant="outline" href="/services/">Scope, turnaround &amp; FAQ</Pill>
            </div>
          </div>
        </section>

        {/* Product wallpapers */}
        <section className="section walls" id="wallpapers">
          <div className="shell">
            <SecHead eyebrow="Product wallpapers" title="Made to fill the screen." lead="Product scenes I created for Eagle Shoe Care, from the full range on one bench to a single boot being polished." />
            <div className="rv" style={{ '--ry': '20px' }}><Wallpapers items={wallpapers} /></div>
          </div>
        </section>

        {/* Categories (the old navigation links to /#categories) */}
        <section className="section" id="categories">
          <div className="shell section__in section__in--tight section__in--flush">
            <div className="sec-head">
              <div className="rv" style={{ '--ry': '10px' }}><span className="eyebrow">One design partner. Every kind of product.</span></div>
              <h2 className="sec-h2 lines" data-delay="120">Your category. A fresh perspective.</h2>
            </div>
          </div>
          <div className="band">
            <ul className="shell">
              <li className="rv" style={{ '--rd': '0ms' }}><div className="tile tile--light">Beauty</div></li>
              <li className="rv" style={{ '--rd': '120ms' }}><div className="tile tile--accent">Home</div></li>
              <li className="rv" style={{ '--rd': '240ms' }}><div className="tile tile--dark">Tech</div></li>
              <li className="rv" style={{ '--rd': '360ms' }}><div className="tile tile--ghost">&amp; more</div></li>
            </ul>
          </div>
        </section>

        {/* Social proof */}
        <section className="stats" id="reviews" aria-label="Social proof">
          <div className="shell stats__in">
            <div className="stats__panel rv">
              <HeroWater />
              <span className="eyebrow eyebrow--light">Social proof</span>
              <h2 className="stats__h2 lines" data-delay="120">Good work. Lasting relationships.</h2>
              <ul className="stats__grid">
                <li className="rv stat" style={{ '--rd': '0ms' }}><div className="stat__num" aria-hidden="true"><span data-count="200">200</span>+</div><p className="stat__lbl"><span className="sr-only">200+ </span>Products designed</p></li>
                <li className="rv stat" style={{ '--rd': '90ms' }}><div className="stat__num" aria-hidden="true"><span data-count="50">50</span>+</div><p className="stat__lbl"><span className="sr-only">50+ </span>Happy clients</p></li>
                <li className="rv stat" style={{ '--rd': '180ms' }}><div className="stat__num" aria-hidden="true"><span data-count="8">8</span>+</div><p className="stat__lbl"><span className="sr-only">8+ </span>Years of craft</p></li>
                <li className="rv stat" style={{ '--rd': '270ms' }}><div className="stat__num" aria-hidden="true"><span data-count="5" data-decimals="1">5.0</span></div><p className="stat__lbl"><span className="sr-only">5.0 </span>Average rating</p></li>
              </ul>
              <ul className="quotes">
                <li className="quote rv" style={{ '--rd': '0ms' }}><blockquote><p>“This is now my second time working with this guy. He went past my expectations and beyond!”</p><p className="quote__by">Adrian Jallad — Upwork · Amazon Listing</p></blockquote></li>
                <li className="quote rv" style={{ '--rd': '90ms' }}><blockquote><p>“Excellent job!!! Good communication. He was always willing to help me. He has good knowledge on Amazon. Super recommended!!!”</p><p className="quote__by">Ciro Rossi — Fiverr · Design Quality</p></blockquote></li>
              </ul>
            </div>
          </div>
        </section>

      </main>
    </LxShell>
  )
}
