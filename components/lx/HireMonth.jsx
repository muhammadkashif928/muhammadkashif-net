// The "hire me for one month" offer panel (homepage and /services/).
// Price and copy come from data/hire-month.js; the full page is /hire-me/.
import { Icon, Pill } from './Icons'
import { hireMonth, monthWork } from '@/data/hire-month'

export default function HireMonth() {
  return (
    <section className="section" id="hire-me" aria-labelledby="hire-month-title">
      <div className="shell hirem-wrap">
        <div className="hirem rv">
          <div className="hirem__main">
            <span className="eyebrow eyebrow--light">Monthly hire</span>
            <h2 id="hire-month-title" className="hirem__h2">Hire me for one month.</h2>
            <p className="hirem__lead">One designer for your listings, store, social and ads. We agree the priorities, then I work through them with you.</p>
            <p className="hirem__price"><strong>{hireMonth.price}</strong><span>USD for the month<small>Flat price · no auto-renewal</small></span></p>
            <div className="hirem__ctas">
              <Pill variant="light" arrow="up-right" data-go="contact" data-service={hireMonth.enquiry}>Hire me for a month</Pill>
              <Pill variant="outline" arrow={null} href={hireMonth.path} className="pill--on-dark">See how it works</Pill>
            </div>
          </div>
          <figure className="hirem__photo">
            <img src="/images/profile-2026-800.webp" alt="Muhammad Kashif in a beige cap, round glasses and an olive shirt" width="800" height="999" loading="lazy" decoding="async" />
            <figcaption>Available for new projects</figcaption>
          </figure>
          <ul className="hirem__list" aria-label="What the month can cover">
            {monthWork.map(([icon, title]) => <li key={title}><Icon name={icon} />{title}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
