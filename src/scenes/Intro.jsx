import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, canRun3D, scrollToId, reduced } from '../lib/motion'
import { SplitChars, SplitLines } from '../components/Split'
import Magnetic from '../components/Magnetic'
import Img from '../components/Img'
import { IMG } from '../data'

export default function Intro({ ready }) {
  const root = useRef(null)
  const stage = useRef(null)
  const canvasWrap = useRef(null)
  const studio = useRef(null)
  const reveal = useRef({ v: 0 }) // cường độ ánh sáng mở màn, studio đọc mỗi khung hình
  const [use3D] = useState(canRun3D)
  const [fallback, setFallback] = useState(!use3D)

  // Khởi tạo Three.js (tải động để không chặn trang)
  useEffect(() => {
    if (!use3D) return
    let alive = true
    import('../three/studio.js')
      .then(({ createStudio }) => {
        if (!alive) return
        studio.current = createStudio(canvasWrap.current, { getReveal: () => reveal.current.v })
      })
      .catch(() => setFallback(true))
    return () => {
      alive = false
      studio.current && studio.current.dispose()
      studio.current = null
    }
  }, [use3D])

  // Cuộn: tiến trình camera + chữ + fade đen
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (s) => studio.current && studio.current.setProgress(s.progress),
        onToggle: (s) => studio.current && studio.current.setActive(s.isActive || s.progress < 1),
      })
      if (reduced) return
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 1 },
      })
      tl.to('.intro-logo', { yPercent: -60, scale: 0.72, opacity: 0, filter: 'blur(14px)', ease: 'none', duration: 0.3 }, 0.05)
        .to('.intro-sub .ln', { yPercent: -110, stagger: 0.04, duration: 0.15 }, 0.12)
        .to('.intro-cta, .intro-hint, .intro-meta', { opacity: 0, y: -30, duration: 0.12 }, 0.08)
        .fromTo('.intro-tag .ln', { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.18 }, 0.36)
        .to('.intro-tag .ln', { yPercent: -110, stagger: 0.05, duration: 0.15 }, 0.66)
        .fromTo('.intro-fallback img', { scale: 1.08 }, { scale: 1.35, duration: 0.85, ease: 'none' }, 0)
        .to('.intro-black', { opacity: 1, duration: 0.16, ease: 'none' }, 0.84)
    }, root)
    return () => ctx.revert()
  }, [])

  // Màn mở đầu khi preloader xong: logo từ bóng tối + spotlight
  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      const lights = reveal.current
      tl.to(lights, { v: 1, duration: 3.2, ease: 'power2.inOut' }, 0)
        .fromTo('.intro-logo .ch', { yPercent: 120, opacity: 0, filter: 'blur(12px)' },
          { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.8, stagger: 0.08 }, 0.4)
        .fromTo('.intro-logo', { '--sweep': '-30%' }, { '--sweep': '130%', duration: 2.2, ease: 'power2.inOut' }, 1.1)
        .fromTo('.intro-sub .ln', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.12 }, 1.4)
        .fromTo('.intro-meta, .intro-cta, .intro-hint', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 2)
        .fromTo('.intro-fallback', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 2.6 }, 0)
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section id="intro" ref={root} className="scene intro" data-scene="01" aria-label="NOIRÉ — The Art of Fashion">
      <div className="sticky" ref={stage}>
        <div className="intro-canvas" ref={canvasWrap} aria-hidden="true" />
        {fallback && (
          <div className="intro-fallback" aria-hidden="true">
            <Img id={IMG.portraitDark} alt="" eager sizes="100vw" />
          </div>
        )}
        <div className="intro-vignette" aria-hidden="true" />

        <p className="intro-meta eyebrow">
          <span>A NOIRÉ Picture</span>
          <span>Fall · Winter 2027</span>
        </p>

        <div className="intro-center">
          <h1 className="intro-logo" aria-label="NOIRÉ">
            <SplitChars text="NOIRÉ" />
          </h1>
          <SplitLines className="intro-sub display-sm" lines={['The Art', 'of Fashion']} />
          <SplitLines className="intro-tag display-sm" lines={['Mỗi cú cuộn', 'là một cảnh phim.']} />
          <Magnetic className="btn btn-gold intro-cta" onClick={() => scrollToId('collection')}>
            Enter the Experience
          </Magnetic>
        </div>

        <div className="intro-hint" aria-hidden="true">
          <span className="hint-line" />
          <span>Scroll to roll camera</span>
        </div>
        <div className="intro-black" aria-hidden="true" />
      </div>
    </section>
  )
}
