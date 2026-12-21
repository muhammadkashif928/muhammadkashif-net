// Water surface for the dark inner-page heroes. The canvas stays invisible until
// lib/lumora/runtime.js starts the WebGL ripple simulation on it (pointer-driven, same
// technique as the Designer Trends hero). Without WebGL, or with reduced motion, the
// plain dark CSS background shows instead.
// `tone` picks the painted backdrop: the default dark one, or 'hire' / 'copper' for the
// two monthly hire boxes.
export default function HeroWater({ tone }) {
  return <canvas className="water" data-tone={tone} aria-hidden="true" />
}
