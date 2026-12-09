import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, lenis, reduced } from '../lib/motion'
import { SplitLines } from '../components/Split'
import Img from '../components/Img'
import { GALLERY, src } from '../data'

// Mỗi ảnh mở ra từ một hướng khác nhau
const REVEALS = [
  'inset(100% 0% 0% 0%)', 'inset(0% 100% 0% 0%)', 'inset(50% 50% 50% 50%)',
  'inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 100%)', 'inset(50% 0% 50% 0%)',
]

export default function Gallery() {
  const root = useRef(null)
  const box = useRef(null)
  const [open, setOpen] = useState(-1)
  const origin = useRef(null)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.gal-head .ln', { yPercent: 110 }, {
        yPercent: 0, stagger: 0.1, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: '.gal-head', start: 'top 80%' },
      })
      gsap.utils.toArray('.gal-item').forEach((el, i) => {
        const img = el.querySelector('img')
        gsap.fromTo(el, { clipPath: REVEALS[i % REVEALS.length] }, {
          clipPath: 'inset(0% 0% 0% 0%)', ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 45%', scrub: 1 },
        })
        gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, {
          yPercent: 8, scale: 1.08, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // Zoom Transition: ảnh bay từ vị trí trong lưới ra toàn màn hình (FLIP)
  const openAt = useCallback((i, el) => {
    origin.current = el
    setOpen(i)
  }, [])

  useEffect(() => {
    if (open < 0) return
    lenis && lenis.stop()
    const b = box.current
    const img = b.querySelector('.lb-img')
    const from = origin.current && origin.current.getBoundingClientRect()
    gsap.set(b, { display: 'grid' })
    gsap.fromTo(b, { backgroundColor: 'rgba(5,5,5,0)' }, { backgroundColor: 'rgba(5,5,5,0.96)', duration: 0.6 })
    if (from && !reduced) {
      const to = img.getBoundingClientRect()
      gsap.fromTo(img,
        { x: from.left + from.width / 2 - (to.left + to.width / 2), y: from.top + from.height / 2 - (to.top + to.height / 2), scaleX: from.width / to.width, scaleY: from.height / to.height },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1, ease: 'expo.inOut' })
    }
    gsap.fromTo(b.querySelectorAll('.lb-ui'), { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.6 })
    b.querySelector('.lb-close').focus({ preventScroll: true })
  }, [open])

  const close = useCallback(() => {
    const b = box.current
    const img = b.querySelector('.lb-img')
    const done = () => { gsap.set(b, { display: 'none' }); setOpen(-1); lenis && lenis.start(); origin.current && origin.current.focus({ preventScroll: true }) }
    if (reduced) return done()
    gsap.to(b.querySelectorAll('.lb-ui'), { opacity: 0, duration: 0.2 })
    gsap.to(img, { scale: 0.7, opacity: 0, duration: 0.6, ease: 'expo.in' })
    gsap.to(b, { backgroundColor: 'rgba(5,5,5,0)', duration: 0.6, onComplete: () => { gsap.set(img, { clearProps: 'all' }); done() } })
  }, [])

  const step = useCallback((d) => {
    setOpen((o) => {
      const n = (o + d + GALLERY.length) % GALLERY.length
      origin.current = root.current.querySelectorAll('.gal-item')[n]
      const img = box.current.querySelector('.lb-img')
      gsap.fromTo(img, { opacity: 0, x: d * 80, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'expo.out' })
      return n
    })
  }, [])

  useEffect(() => {
    if (open < 0) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open, close, step])

  const cur = GALLERY[Math.max(0, open)]
  return (
    <section id="gallery" ref={root} className="scene gallery" data-scene="06" data-theme="light" aria-labelledby="gallery-title">
      <header className="gal-head">
        <p className="eyebrow">Scene 06 — Campaign Gallery</p>
        <h2 id="gallery-title" className="display-lg"><SplitLines lines={['Stills from', 'a Film Never Made']} /></h2>
      </header>
      <div className="gal-grid">
        {GALLERY.map((g, i) => (
          <button className={`gal-item ${g.cls}`} key={i} onClick={(e) => openAt(i, e.currentTarget)}
            data-cursor="view" aria-label={`Mở ảnh: ${g.cap}`}>
            <Img id={g.img} alt={g.cap} sizes={g.cls === 'g-full' ? '100vw' : '(max-width: 768px) 100vw, 45vw'} />
            <span className="gal-cap"><span>{String(i + 1).padStart(2, '0')}</span>{g.cap}</span>
          </button>
        ))}
      </div>

      <div className="lightbox" ref={box} role="dialog" aria-modal="true" aria-label={cur.cap}
        onClick={(e) => e.target === e.currentTarget && close()}>
        <img className="lb-img grade" src={src(cur.img, 2000)} alt={cur.cap} />
        <div className="lb-ui lb-bar">
          <span className="eyebrow">{String(open + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')} — {cur.cap}</span>
          <div className="lb-nav">
            <button onClick={() => step(-1)} aria-label="Ảnh trước" data-cursor="hover">←</button>
            <button onClick={() => step(1)} aria-label="Ảnh sau" data-cursor="hover">→</button>
            <button className="lb-close" onClick={close} aria-label="Đóng" data-cursor="hover">Close ✕</button>
          </div>
        </div>
      </div>
    </section>
  )
}
