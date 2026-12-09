import { useEffect, useRef } from 'react'
import { gsap, isTouch, reduced } from '../lib/motion'

/** Nút "từ tính": nhích theo con trỏ trong vùng lân cận, bật về khi rời. */
export default function Magnetic({ as: Tag = 'button', strength = 0.35, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || isTouch || reduced) return
    const inner = el.querySelector('.mag-inner')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      xTo(dx * strength)
      yTo(dy * strength)
      if (inner) gsap.to(inner, { x: dx * strength * 0.4, y: dy * strength * 0.4, duration: 0.6, ease: 'power3' })
    }
    const leave = () => {
      xTo(0); yTo(0)
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)' })
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [strength])
  return (
    <Tag ref={ref} className={`magnetic ${className}`} data-cursor="hover" {...rest}>
      <span className="mag-inner">{children}</span>
    </Tag>
  )
}
