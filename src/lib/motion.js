import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches

export let lenis = null

export function initSmooth() {
  if (reduced || lenis) return lenis
  lenis = new Lenis({
    duration: 1.35,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function scrollToId(id, offset = 0) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { duration: 2.2, offset })
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

/** WebGL đủ mạnh để chạy studio 3D? Nếu không, dùng ảnh tĩnh thay thế. */
export function canRun3D() {
  if (reduced) return false
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    if (!gl) return false
  } catch {
    return false
  }
  const cores = navigator.hardwareConcurrency || 8
  const mem = navigator.deviceMemory || 8
  const saveData = navigator.connection && navigator.connection.saveData
  return cores > 2 && mem > 2 && !saveData
}

export { gsap, ScrollTrigger }
