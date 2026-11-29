// Leather Hero — Suede Protector TikTok carousel, in the Lumora design.
// Content lives in data/case-studies/leather-hero-suede-protector-carousel.js.
import LxShell from '@/components/lx/LxShell'
import Gallery from '@/components/lx/Gallery'
import { Pill } from '@/components/lx/Icons'
import { CaseHero, CaseBlock, CaseResults, CaseNext, SOFTWARE } from '@/components/lx/Case'
import { results, meta, slides, introParagraphs } from '@/data/case-studies/leather-hero-suede-protector-carousel'

export default function LeatherHeroSuedeProtectorCarouselCaseStudy() {
  return (
    <LxShell>
      <main id="main-content">
        <CaseHero
          crumb="Leather Hero — Suede Protector Carousel"
          eyebrow="TikTok carousel · Shoe care — suede protector"
          lines={['Leather Hero', 'Suede Protector Carousel']}
          lead="A suede protector spray, told as a five-slide vertical carousel for TikTok. One pair of sheepskin boots in winter: the comparison, two steps, a water test and the boots out in the slush."
          meta={[
            ['Client', meta.client],
            ['Product', meta.product],
            ['Format', meta.format],
            ['Scope', meta.scope],
            ['Software', SOFTWARE],
            ['Published', meta.published],
          ]}
        />

        <CaseBlock eyebrow="The idea" title="Make the invisible visible">
          <div className="prose rv">
            {introParagraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </CaseBlock>

        <CaseBlock eyebrow="The carousel" title="Five slides, five jobs" lead="In swipe order. Tap any slide to see it full size.">
          <div className="rv"><Gallery images={slides} columns={5} aspect="9 / 16" /></div>
        </CaseBlock>

        <CaseResults results={results} />

        <section className="section">
          <div className="shell section__in section__in--tight">
            <div className="ccta rv">
              <div>
                <p className="eyebrow eyebrow--light">Selling shoe care?</p>
                <h2>Show the proof, not just the bottle.</h2>
                <p>Lifestyle images and carousels that walk the buyer from problem to result, one slide at a time.</p>
              </div>
              <div className="ccta__actions">
                <Pill variant="light" arrow="up-right" data-go="contact" data-service="Full Listing Design">Start a project</Pill>
                <Pill variant="outline" arrow={null} href="/services/full-listing-design/" className="pill--on-dark">See the service</Pill>
              </div>
            </div>
          </div>
        </section>

        <CaseNext current={meta.slug} />
      </main>
    </LxShell>
  )
}
