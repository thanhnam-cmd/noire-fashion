import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, isTouch, reduced, scrollToId } from '../lib/motion'
import { SCENES } from '../data'

const NAV = [
  ['collection', 'Collection'], ['runway', 'Runway'], ['showcase', 'Atelier'], ['story', 'Story'], ['gallery', 'Gallery'],
]

/** Lớp "khung ngắm máy quay": thanh tiến trình, timecode, tên cảnh, grain, con trỏ. */
export default function Chrome() {
  const bar = useRef(null)
  const tc = useRef(null)
  const cursor = useRef(null)
  const [scene, setScene] = useState(SCENES[0])
  const [light, setLight] = useState(false)
  const [menu, setMenu] = useState(false)

  // Tiến trình + timecode dựa trên vị trí cuộn
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (s) => {
        bar.current.style.transform = `scaleX(${s.progress})`
        const total = s.progress * 7 * 60 * 24 // 7 phút phim, 24 fps
        const f = Math.floor(total % 24), sec = Math.floor(total / 24) % 60, min = Math.floor(total / 1440)
        tc.current.textContent = `00:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(f).padStart(2, '0')}`
      },
    })
    // Scene hiện tại + Cinematic Fade màu nền giữa các cảnh
    const triggers = gsap.utils.toArray('[data-scene]').map((el) =>
      ScrollTrigger.create({
        trigger: el, start: 'top 55%', end: 'bottom 55%',
        onToggle: (s) => {
          if (!s.isActive) return
          const sc = SCENES.find((x) => x.n === el.dataset.scene) || SCENES[0]
          setScene(sc)
          const isLight = el.dataset.theme === 'light'
          setLight(isLight)
          gsap.to(document.documentElement, {
            '--bg': isLight ? '#ece6da' : el.id === 'showcase' ? '#0e0c0a' : '#050505',
            '--fg': isLight ? '#121110' : '#ede7db',
            duration: reduced ? 0 : 1.2, ease: 'power2.inOut',
          })
        },
      }))
    return () => { st.kill(); triggers.forEach((t) => t.kill()) }
  }, [])

  // Con trỏ tuỳ biến
  useEffect(() => {
    if (isTouch) return
    const el = cursor.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { xTo(e.clientX); yTo(e.clientY) }
    const over = (e) => {
      const t = e.target.closest('[data-cursor]')
      el.dataset.state = t ? t.dataset.cursor : ''
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.documentElement.classList.add('has-cursor')
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerover', over) }
  }, [])

  const go = (id) => { setMenu(false); scrollToId(id) }

  return (
    <>
      <div className="progress" aria-hidden="true"><span ref={bar} /></div>
      <header className={`topbar ${light ? 'is-light' : ''} ${menu ? 'menu-open' : ''}`}>
        <button className="brand" onClick={() => go('intro')} data-cursor="hover" aria-label="NOIRÉ — về đầu trang">NOIRÉ</button>
        <nav className="nav" aria-label="Điều hướng chính">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id) }} data-cursor="hover">{label}</a>
          ))}
        </nav>
        <button className="menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Mở menu">
          <span /><span />
        </button>
      </header>

      <div className={`hud ${light ? 'is-light' : ''}`} aria-hidden="true">
        <div className="hud-scene">
          <span className="hud-n">{scene.n}</span>
          <span className="hud-t">{scene.t}</span>
        </div>
        <div className="hud-tc"><span className="rec" /> TC <span ref={tc}>00:00:00:00</span></div>
        <div className="hud-corners"><i /><i /><i /><i /></div>
      </div>

      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      {!isTouch && <div className="cursor" ref={cursor} aria-hidden="true"><span className="cursor-label" /></div>}
    </>
  )
}
