import { useCallback, useEffect, useState } from 'react'
import { initSmooth, lenis, ScrollTrigger } from './lib/motion'
import Preloader from './components/Preloader'
import Chrome from './components/Chrome'
import Intro from './scenes/Intro'
import Collection from './scenes/Collection'
import { Runway, Reel } from './scenes/Runway'
import Showcase from './scenes/Showcase'
import Story from './scenes/Story'
import Gallery from './scenes/Gallery'
import Footer from './scenes/Footer'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmooth()
    lenis && lenis.stop()
    document.documentElement.classList.add('is-loading')
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { window.removeEventListener('load', refresh) }
  }, [])

  const onDone = useCallback(() => {
    setReady(true)
    document.documentElement.classList.remove('is-loading')
    lenis && lenis.start()
  }, [])

  return (
    <>
      <Preloader onDone={onDone} />
      <Chrome />
      <main>
        <Intro ready={ready} />
        <Collection />
        <Runway />
        <Reel />
        <Showcase />
        <Story />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}
