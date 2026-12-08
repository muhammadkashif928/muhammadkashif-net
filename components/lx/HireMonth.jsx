// The "hire me for one month" offer panel (homepage and /services/).
// Price and copy come from data/hire-month.js; the full page is /hire-me/.
import { Icon, Pill } from './Icons'
import { hireMonth, monthExamples, monthSteps } from '@/data/hire-month'

const TERMS = ['One payment, no auto-renewal', 'You work directly with me', 'Any mix of the work below', 'Starts on the date we agree']

export default function HireMonth() {
  return (
    <section className="section" id="hire-me" aria-labelledby="hire-month-title">
      <div className="shell hirem-wrap">
        <div className="hirem">
          <div className="hirem__card hirem__main rv">
            <span className="eyebrow eyebrow--light">Monthly hire</span>
            <h2 id="hire-month-title" className="hirem__h2">Hire me for one month.</h2>
            <p className="hirem__lead">One designer for your listings, store, social and ads. We agree the priorities, then I work through them with you.</p>
            <ol className="hirem__steps">
              {monthSteps.map(([title]) => <li key={title}>{title}</li>)}
            </ol>
          </div>
          <figure className="hirem__card hirem__photo rv" style={{ '--rd': '90ms' }}>
            <img src="/images/profile-2026-800.webp" alt="Muhammad Kashif in a beige cap, round glasses and an olive shirt" width="800" height="999" loading="lazy" decoding="async" />
            <figcaption>Available for new projects</figcaption>
          </figure>
          <div className="hirem__card hirem__offer rv" style={{ '--rd': '180ms' }}>
            <p className="hirem__price"><strong>{hireMonth.price}</strong><span>USD, flat, for one month</span></p>
            <ul className="hirem__terms">
              {TERMS.map(term => <li key={term}><Icon name="check" />{term}</li>)}
            </ul>
            <div className="hirem__ctas">
              <Pill variant="light" arrow="up-right" href={hireMonth.order}>Book your month</Pill>
              <Pill variant="outline" arrow={null} href={hireMonth.path}>See how it works</Pill>
            </div>
          </div>
        </div>
        <ul className="hirem__work" aria-label="What the month can cover">
          {monthExamples.map(([title, img, alt, href], i) => (
            <li key={title} className="rv" style={{ '--rd': `${i * 60}ms` }}>
              <a href={href}>
                <span className="hirem__thumb"><img src={`/images/lx/hire/${img}.webp`} alt={alt} width="600" height="750" loading="lazy" decoding="async" /></span>
                <span className="hirem__label">{title}<Icon name="arrow-ur" /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
