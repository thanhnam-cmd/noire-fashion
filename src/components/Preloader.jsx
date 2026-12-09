import { useEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../lib/motion'
import { IMG, LOOKS, src } from '../data'

/** Màn đếm ngược kiểu film leader, tải trước ảnh đầu tiên rồi mở màn như cửa chập máy quay. */
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const urls = [src(IMG.portraitDark, 1600), ...LOOKS.slice(0, 2).map((l) => src(l.img, 1600))]
    let loaded = 0
    const prog = { v: 0 }
    const target = () => (loaded / urls.length) * 100
    const imgs = urls.map((u) => {
      const im = new Image()
      im.onload = im.onerror = () => { loaded++ }
      im.src = u
      return im
    })
    const minTime = reduced ? 0.2 : 2.2
    const start = performance.now()
    let raf
    const loop = () => {
      const elapsed = (performance.now() - start) / 1000
      const cap = Math.min(100, (elapsed / minTime) * 100)
      prog.v += (Math.min(cap, Math.max(target(), elapsed > 6 ? 100 : 0)) - prog.v) * 0.12
      setN(Math.round(prog.v))
      if (prog.v > 99.5) return finish()
      raf = requestAnimationFrame(loop)
    }
    const finish = () => {
      setN(100)
      const tl = gsap.timeline({ onComplete: () => { root.current && (root.current.style.display = 'none') } })
      tl.to('.pl-count, .pl-meta', { opacity: 0, duration: 0.4 })
        .to('.pl-shutter.top', { yPercent: -100, duration: reduced ? 0.01 : 1.3, ease: 'expo.inOut' }, 0.3)
        .to('.pl-shutter.bot', { yPercent: 100, duration: reduced ? 0.01 : 1.3, ease: 'expo.inOut' }, 0.3)
        .add(() => onDone(), 0.55)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); imgs.forEach((i) => (i.onload = i.onerror = null)) }
  }, [onDone])

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pl-shutter top" />
      <div className="pl-shutter bot" />
      <div className="pl-center">
        <div className="pl-ring" style={{ '--p': n }} />
        <span className="pl-count">{String(n).padStart(3, '0')}</span>
      </div>
      <p className="pl-meta eyebrow">NOIRÉ Pictures presents</p>
    </div>
  )
}
