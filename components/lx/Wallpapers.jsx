'use client'
// Homepage wallpaper gallery: one large scene that crossfades, with a thumbnail strip.
// It advances on its own only while on screen, and never with reduced motion. Pictures
// load when they are about to be shown, so the page does not download all of them.
import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

const src = (id, w) => `/images/wallpapers/${id}-${w}.webp`
const HOLD = 6000

export default function Wallpapers({ items }) {
  const [i, setI] = useState(0)
  const [seen, setSeen] = useState(() => new Set([0]))
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)
  const root = useRef(null)
  const strip = useRef(null)
  const n = items.length
  const running = playing && visible && !held

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // Keep the current scene and the next one loaded once the gallery is on screen.
  useEffect(() => {
    if (visible) setSeen(s => new Set([...s, i, (i + 1) % n]))
  }, [i, n, visible])

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setI(v => (v + 1) % n), HOLD)
    return () => clearTimeout(t)
  }, [running, i, n])

  // Scroll only the strip, never the page.
  useEffect(() => {
    const el = strip.current
    const th = el?.children[i]
    if (th) el.scrollTo({ left: th.offsetLeft - (el.clientWidth - th.clientWidth) / 2, behavior: 'smooth' })
  }, [i])

  const go = k => { setSeen(s => new Set([...s, (k + n) % n])); setI((k + n) % n) }
  const w = items[i]

  return (
    <div className="wall" ref={root} role="group" aria-roledescription="carousel" aria-label="Product wallpapers"
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
      onFocus={e => { if (e.target.matches(':focus-visible')) setHeld(true) }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false) }}>
      <div className="wall__stage">
        {items.map((it, k) => seen.has(k) && (
          <div key={it.id} className={`wall__img${it.tall ? ' wall__img--tall' : ''}${k === i ? ' is-on' : ''}`} aria-hidden={k !== i}>
            {it.tall && <img className="wall__blur" src={src(it.id, 320)} alt="" loading="lazy" decoding="async" />}
            <img className="wall__pic" src={src(it.id, 1920)} srcSet={it.tall ? `${src(it.id, 960)} 960w, ${src(it.id, 1920)} 1400w` : `${src(it.id, 960)} 960w, ${src(it.id, 1920)} 1920w`} sizes={it.tall ? '(max-width: 639px) 120vw, 700px' : '(max-width: 639px) 250vw, (max-width: 1400px) 100vw, 1400px'} alt={it.alt} style={{ '--pos': it.pos }} loading="lazy" decoding="async" />
          </div>
        ))}
        <div className="wall__shade" />
        <a className={`wall__cap${w.tall ? ' wall__cap--tall' : ''}`} href={w.href} key={w.id}>
          <span className="wall__brand">{w.brand}</span>
          <span className="wall__title">{w.title}<Icon name="arrow-ur" /></span>
        </a>
        <div className="wall__ctrl">
          <span className="wall__count" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5.5v13l11-6.5z'} /></svg>
          </button>
          <button type="button" className="prev" onClick={() => go(i - 1)} aria-label="Previous wallpaper"><Icon name="arrow" /></button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next wallpaper"><Icon name="arrow" /></button>
        </div>
      </div>
      <div className="wall__strip" ref={strip}>
        {items.map((it, k) => (
          <button type="button" key={it.id} className={`wall__th${k === i ? ' is-on' : ''}`} onClick={() => go(k)} aria-label={`Show ${it.brand} ${it.title}`} aria-current={k === i ? 'true' : undefined}>
            <img src={src(it.id, 320)} alt="" width="320" height="180" loading="lazy" decoding="async" />
            {k === i && playing && <span className="wall__bar" style={{ animationDuration: `${HOLD}ms`, animationPlayState: running ? 'running' : 'paused' }} key={`${i}-${running}`} />}
          </button>
        ))}
      </div>
    </div>
  )
}
