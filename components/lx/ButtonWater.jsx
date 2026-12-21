// Water sealed inside a button: two waves on a slowly tilting surface, with bubbles
// that drift and bob in it. Decorative and CSS-only (.bwater in styles/lumora-site.css).
// The parent needs the has-water class on the pill or chip.
const WAVE = 'M0 6 Q25 0 50 6 T100 6 T150 6 T200 6 T250 6 T300 6 T350 6 T400 6 V60 H0Z'

export default function ButtonWater() {
  return (
    <span className="bwater" aria-hidden="true">
      <span className="bwater__tilt">
        <svg className="bwater__wave bwater__wave--back" viewBox="0 0 400 60" preserveAspectRatio="none" focusable="false"><path d={WAVE} /></svg>
        <svg className="bwater__wave" viewBox="0 0 400 60" preserveAspectRatio="none" focusable="false"><path d={WAVE} /></svg>
        {[1, 2, 3, 4, 5].map(n => <span key={n} className="bwater__drift"><span className="bwater__bub" /></span>)}
      </span>
    </span>
  )
}
