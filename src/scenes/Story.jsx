import { useLayoutEffect, useRef } from 'react'
import { gsap, reduced } from '../lib/motion'
import Img from '../components/Img'
import { IMG } from '../data'

const LINES = [
  'Chúng tôi không may quần áo.',
  'Chúng tôi dựng nhân vật.',
  'Mỗi đường kim là một khung hình,',
  'mỗi bộ sưu tập là một bộ phim.',
]

const PILLARS = [
  { k: 'Triết lý', t: 'Ít hơn, nhưng sâu hơn', d: 'Tối giản hình khối để ánh sáng và chất liệu tự kể chuyện.' },
  { k: 'Sáng tạo', t: '120 giờ cho một chiếc đầm', d: 'Thợ thủ công atelier Paris & Sài Gòn — không dây chuyền, không vội vã.' },
  { k: 'Phong cách sống', t: 'Mặc như vai chính', d: 'Những thiết kế dành cho người bước vào căn phòng như bước lên thảm đỏ.' },
]

export default function Story() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1 },
      })
      // "Video" nền: Ken Burns + trôi ngang theo cuộn
      tl.fromTo('.st-film img', { scale: 1.35, xPercent: -4 }, { scale: 1.05, xPercent: 4, duration: 5 }, 0)
        .fromTo('.st-film', { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.out' }, 0)
        .fromTo('.st-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.2)

      // Chữ xuất hiện từng dòng (mask reveal), dòng cũ lùi vào bóng tối
      gsap.utils.toArray('.st-line').forEach((line, i) => {
        const at = 0.5 + i * 0.75
        tl.fromTo(line.querySelector('.ln'), { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 0.45, ease: 'power3.out' }, at)
        if (i > 0) tl.to('.st-line .ln', { opacity: (j) => (j < i ? 0.28 : 1), duration: 0.3 }, at)
      })
      tl.to('.st-manifesto', { yPercent: -35, opacity: 0, duration: 0.5 }, 3.7)
        .to('.st-film', { '--dim': 0.82, duration: 0.5 }, 3.7)
        .fromTo('.st-pillar', { y: 80, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.18, duration: 0.5, ease: 'power3.out' }, 3.9)
        .to({}, { duration: 0.4 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="story" ref={root} className="scene story" data-scene="05" aria-labelledby="story-title">
      <div className="sticky">
        <div className="st-film" style={{ '--dim': 0.55 }}>
          <Img id={IMG.portraitDark} alt="Chân dung chiến dịch NOIRÉ trong ánh sáng chiaroscuro" sizes="100vw" />
          <div className="st-leak" aria-hidden="true" />
          <div className="st-scan" aria-hidden="true" />
        </div>
        <div className="st-content">
          <p className="eyebrow st-eyebrow">Scene 05 — Brand Story</p>
          <h2 id="story-title" className="st-manifesto">
            {LINES.map((l) => (
              <span className="st-line mask line-mask" key={l}><span className="ln">{l}</span></span>
            ))}
          </h2>
          <div className="st-pillars">
            {PILLARS.map((p) => (
              <article className="st-pillar" key={p.k}>
                <span className="eyebrow">{p.k}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
