import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduced } from '../lib/motion'
import { SplitLines } from '../components/Split'
import Img from '../components/Img'
import { RUNWAY, REEL } from '../data'

const LIGHTS = {
  champagne: ['#f3d9a8', '#cfae74'],
  silver: ['#dfe6f2', '#9aa7bb'],
  amber: ['#f0b27a', '#b8743f'],
}

// Vị trí cố định cho đèn flash của phóng viên (không ngẫu nhiên mỗi lần render)
const FLASHES = [
  [6, 62], [12, 74], [18, 58], [9, 86], [22, 80], [78, 60], [86, 72], [92, 84], [82, 88], [74, 78],
]

export function Runway() {
  const root = useRef(null)
  const [cur, setCur] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reduced) return
      const models = gsap.utils.toArray('.rw-model')
      const N = models.length
      const stage = root.current.querySelector('.rw-stage')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1,
          onUpdate: (s) => setCur(Math.min(N - 1, Math.floor(s.progress * N * 0.999))),
        },
      })
      // Camera tiến dọc runway: sàn và hàng đèn trôi liên tục
      tl.fromTo('.rw-floor', { backgroundPositionY: '0px' }, { backgroundPositionY: '1400px', duration: N }, 0)
        .fromTo('.rw-floor .rw-bulbs', { backgroundPositionY: '0px' }, { backgroundPositionY: '1400px', duration: N }, 0)
        .fromTo('.rw-title .ln', { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.25 }, 0)
        .to('.rw-title .ln', { yPercent: -110, stagger: 0.05, duration: 0.2 }, 0.55)

      models.forEach((m, i) => {
        const t = i
        const [c1, c2] = LIGHTS[RUNWAY[i].light]
        // Ánh đèn sân khấu đổi màu theo từng cảnh
        tl.to(stage, { '--l1': c1, '--l2': c2, duration: 0.3 }, t)
          // Người mẫu bước từ cuối sàn về phía camera
          .fromTo(m, { scale: 0.26, yPercent: -34, opacity: 0, filter: 'blur(3px)' },
            { scale: 0.6, yPercent: -12, opacity: 1, filter: 'blur(0px)', duration: 0.3 }, t)
          .to(m, { scale: 1, yPercent: 0, duration: 0.4, ease: 'power1.out' }, t + 0.3)
          // Camera bám theo: lắc nhẹ trái phải theo nhịp bước
          .to(stage, { '--cam': i % 2 ? '-1.5vw' : '1.5vw', duration: 0.8, ease: 'sine.inOut' }, t)
          .fromTo(m.querySelectorAll('.rw-cap > *'), { opacity: 0, x: 30 }, { opacity: 1, x: 0, stagger: 0.04, duration: 0.15 }, t + 0.4)
        if (i < N - 1) {
          tl.to(m, { scale: 1.45, yPercent: 18, opacity: 0, filter: 'blur(10px)', duration: 0.2, ease: 'power2.in' }, t + 0.88)
        }
        // Flash máy ảnh khi người mẫu dừng pose
        tl.fromTo('.flash', { opacity: 0 }, { opacity: 1, duration: 0.02, stagger: { each: 0.025, from: 'random' }, yoyo: true, repeat: 1 }, t + 0.6)
      })
      tl.to('.rw-stage', { opacity: 0, duration: 0.25 }, N - 0.05)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="runway" ref={root} className="scene runway" data-scene="03"
      style={{ '--count': RUNWAY.length }} aria-labelledby="runway-title">
      <div className="sticky">
        <div className="rw-stage" style={{ '--l1': '#f3d9a8', '--l2': '#cfae74', '--cam': '0vw' }}>
          <div className="rw-back" aria-hidden="true"><span>NOIRÉ</span></div>
          <div className="rw-world" aria-hidden="true">
            <div className="rw-floor"><div className="rw-bulbs" /></div>
          </div>
          <div className="rw-spot rw-spot-l" aria-hidden="true" />
          <div className="rw-spot rw-spot-r" aria-hidden="true" />
          <div className="rw-spot rw-spot-c" aria-hidden="true" />
          {FLASHES.map(([x, y], i) => (
            <span className="flash" key={i} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />
          ))}

          {RUNWAY.map((r, i) => (
            <figure className="rw-model" key={r.look} style={{ zIndex: 10 + i }}>
              <Img id={r.img} alt={`${r.look}: ${r.name}`} sizes="(max-width: 768px) 80vw, 34vw" />
              <figcaption className="rw-cap">
                <span className="eyebrow">{r.look}</span>
                <span>{r.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <header className="rw-head">
          <p className="eyebrow">Scene 03 — Fashion Runway</p>
          <h2 id="runway-title" className="rw-title display-lg">
            <SplitLines lines={['Sunset', 'Boulevard Show']} />
          </h2>
        </header>
        <div className="rw-count eyebrow" aria-hidden="true">Look {String(cur + 1).padStart(2, '0')} / {String(RUNWAY.length).padStart(2, '0')}</div>
      </div>
    </section>
  )
}

/** Cuộn dọc -> phim chạy ngang như một cuộn film. */
export function Reel() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const track = root.current.querySelector('.reel-track')
      const dist = () => track.scrollWidth - window.innerWidth
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true,
        },
      })
      // Parallax trong từng khung + nghiêng nhẹ khi đi qua tâm
      gsap.utils.toArray('.reel-frame').forEach((f) => {
        gsap.fromTo(f.querySelector('img'), { xPercent: -10 }, {
          xPercent: 10, ease: 'none',
          scrollTrigger: { trigger: f, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
      gsap.fromTo('.reel-intro .ln', { yPercent: 110 }, {
        yPercent: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    }, root)
    const r = () => ScrollTrigger.refresh()
    window.addEventListener('load', r)
    return () => { window.removeEventListener('load', r); ctx.revert() }
  }, [])

  return (
    <section id="reel" ref={root} className="scene reel" data-scene="03" aria-labelledby="reel-title">
      <div className="sticky">
        <div className="reel-track">
          <div className="reel-intro">
            <p className="eyebrow">Backstage Reel · 35mm</p>
            <h2 id="reel-title" className="display-lg"><SplitLines lines={['Behind', 'the Frame']} /></h2>
            <p className="reel-note">Cuộn để kéo cuộn phim — những khung hình chưa từng lên sóng.</p>
          </div>
          {REEL.map((r, i) => (
            <figure className={`reel-frame rf-${r.w}`} key={i}>
              <div className="rf-img"><Img id={r.img} alt={r.cap} sizes="(max-width: 768px) 80vw, 40vw" /></div>
              <figcaption><span className="tc">TC {r.tc}</span><span>{r.cap}</span></figcaption>
            </figure>
          ))}
          <div className="reel-end display-sm">Cut.</div>
        </div>
      </div>
    </section>
  )
}
