import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../lib/motion'
import { SplitChars } from '../components/Split'
import Img from '../components/Img'
import { LOOKS } from '../data'

export default function Collection() {
  const root = useRef(null)
  const [idx, setIdx] = useState(0)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const looks = gsap.utils.toArray('.look')
      const N = looks.length
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          onUpdate: (s) => setIdx(Math.min(N - 1, Math.floor(s.progress * N * 0.999))),
        },
      })

      looks.forEach((look, i) => {
        const bg = look.querySelector('.look-bg')
        const bgImg = look.querySelector('.look-bg img')
        const detail = look.querySelector('.look-detail')
        const ch = look.querySelectorAll('.look-title .ch')
        const meta = look.querySelectorAll('.look-meta > *')
        const t = i // mỗi look chiếm 1 đơn vị thời gian

        // Image Reveal: mở từ giữa màn hình + camera dolly (zoom-in -> ổn định)
        tl.fromTo(bg, { clipPath: 'inset(48% 46% 48% 46%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power3.inOut' }, t)
          .fromTo(bgImg, { scale: 1.45 }, { scale: 1.02, duration: 1.1, ease: 'power2.out' }, t)
          // Parallax depth: khung chi tiết bay nhanh hơn nền
          .fromTo(detail, { yPercent: 70, rotate: 4, opacity: 0 },
            { yPercent: -60, rotate: -3, opacity: 1, duration: 1.1 }, t + 0.1)
          .to(detail, { opacity: 0, duration: 0.1 }, t + 1.0)
          // Text Mask Reveal
          .fromTo(ch, { yPercent: 115 }, { yPercent: 0, stagger: 0.025, duration: 0.3, ease: 'power3.out' }, t + 0.2)
          .fromTo(meta, { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.2 }, t + 0.3)

        if (i < N - 1) {
          tl.to(ch, { yPercent: -115, stagger: 0.015, duration: 0.22, ease: 'power2.in' }, t + 0.82)
            .to(meta, { opacity: 0, y: -20, duration: 0.15 }, t + 0.85)
            .to(bgImg, { scale: 1.12, filter: 'blur(6px) brightness(0.5)', duration: 0.3 }, t + 0.85)
        } else {
          // Rời cảnh: camera lùi + tối dần sang runway
          tl.to(look, { scale: 0.86, opacity: 0, duration: 0.35, ease: 'power2.in' }, t + 1.05)
        }
      })
      tl.to({}, { duration: 0.1 }) // khoảng nghỉ cuối
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="collection" ref={root} className="scene collection" data-scene="02"
      style={{ '--count': LOOKS.length }} aria-labelledby="collection-title">
      <div className="sticky">
        {LOOKS.map((l, i) => (
          <article className="look" key={l.title} style={{ zIndex: i + 1 }}>
            <div className="look-bg">
              <Img id={l.img} alt={`NOIRÉ ${l.title} — ${l.meta}`} sizes="100vw" />
              <div className="look-shade" />
            </div>
            <figure className="look-detail">
              <Img id={l.detail} alt={`Chi tiết look ${l.title}`} sizes="(max-width: 768px) 40vw, 22vw" />
            </figure>
            <h3 className="look-title display-xl"><SplitChars text={l.title} /></h3>
            <div className="look-meta">
              <span className="eyebrow">Act {l.act}</span>
              <p className="look-line">{l.line}</p>
              <span className="look-tag">{l.meta}</span>
            </div>
          </article>
        ))}

        <header className="col-head">
          <p className="eyebrow">Scene 02 — The Collection</p>
          <h2 id="collection-title" className="col-name">Lumière Noire <em>FW27</em></h2>
        </header>

        <div className="col-counter" aria-hidden="true">
          <span className="num">{String(idx + 1).padStart(2, '0')}</span>
          <span className="bar"><span style={{ transform: `scaleY(${(idx + 1) / LOOKS.length})` }} /></span>
          <span className="num dim">{String(LOOKS.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  )
}
