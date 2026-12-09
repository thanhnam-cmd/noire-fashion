import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, isTouch, reduced, scrollToId } from '../lib/motion'
import Magnetic from '../components/Magnetic'
import Img from '../components/Img'
import { PRODUCTS } from '../data'

export default function Showcase() {
  const root = useRef(null)
  const frame = useRef(null)
  const [active, setActive] = useState(0)
  const prev = useRef(0)

  // Chuyển sản phẩm: ảnh mới mở từ cạnh dưới, ảnh cũ zoom lùi
  useEffect(() => {
    if (prev.current === active) return
    const layers = frame.current.querySelectorAll('.sc-layer')
    const inEl = layers[active]
    const outEl = layers[prev.current]
    prev.current = active
    if (reduced) {
      layers.forEach((l) => (l.style.opacity = l === inEl ? 1 : 0))
      return
    }
    gsap.set(layers, { zIndex: 0 })
    gsap.set(outEl, { zIndex: 1 })
    gsap.set(inEl, { zIndex: 2, opacity: 1 })
    gsap.fromTo(inEl, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' })
    gsap.fromTo(inEl.querySelector('img'), { scale: 1.35 }, { scale: 1, duration: 1.6, ease: 'expo.out' })
    gsap.to(outEl.querySelector('img'), { scale: 0.9, duration: 1.1, ease: 'expo.inOut' })
    gsap.fromTo('.sc-info > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'expo.out' })
  }, [active])

  // Xoay 3D + ánh sáng theo con trỏ
  useEffect(() => {
    const el = frame.current
    if (!el || isTouch || reduced) return
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      ry((px - 0.5) * 16)
      rx(-(py - 0.5) * 12)
      el.style.setProperty('--gx', `${px * 100}%`)
      el.style.setProperty('--gy', `${py * 100}%`)
    }
    const leave = () => { rx(0); ry(0) }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [])

  // Vào cảnh: khung trưng bày mở từ hai cạnh, danh sách trượt lên
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 15%', scrub: 1 } })
      tl.fromTo('.sc-frame-wrap', { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
        .fromTo('.sc-item', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.08 }, 0.1)
      gsap.fromTo('.sc-ghost', { xPercent: 10 }, {
        xPercent: -35, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const p = PRODUCTS[active]
  return (
    <section id="showcase" ref={root} className="scene showcase" data-scene="04" aria-labelledby="showcase-title">
      <div className="sc-ghost display-xl" aria-hidden="true">{p.name}</div>
      <div className="sc-grid">
        <div className="sc-left">
          <p className="eyebrow">Scene 04 — The Atelier</p>
          <h2 id="showcase-title" className="display-md">Mỗi thiết kế là <em>một tác phẩm</em></h2>
          <ol className="sc-list">
            {PRODUCTS.map((it, i) => (
              <li key={it.name}>
                <button
                  className={`sc-item ${i === active ? 'is-active' : ''}`}
                  onMouseEnter={() => !isTouch && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  data-cursor="hover"
                >
                  <span className="sc-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="sc-name">{it.name}</span>
                  <span className="sc-price">{it.price}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="sc-right">
          <div className="sc-frame-wrap">
            <div className="sc-frame" ref={frame} data-cursor="view">
              {PRODUCTS.map((it, i) => (
                <div className="sc-layer" key={it.name} style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 0 }}>
                  <Img id={it.img} alt={`${it.name} — ${it.cat}`} sizes="(max-width: 900px) 90vw, 40vw" />
                </div>
              ))}
              <div className="sc-glare" aria-hidden="true" />
              <div className="sc-frame-line" aria-hidden="true" />
            </div>
          </div>
          <div className="sc-info" aria-live="polite">
            <span className="eyebrow">{p.cat}</span>
            <h3 className="sc-title">{p.name}</h3>
            <p className="sc-desc">{p.desc}</p>
            <p className="sc-pricebig">{p.price}</p>
            <div className="sc-actions">
              <Magnetic className="btn btn-gold" onClick={() => scrollToId('collection')}>View Collection</Magnetic>
              <Magnetic className="btn btn-ghost" onClick={() => scrollToId('story')}>Discover More</Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
