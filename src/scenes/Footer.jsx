import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, reduced, scrollToId } from '../lib/motion'
import { SplitChars } from '../components/Split'
import Magnetic from '../components/Magnetic'

export default function Footer() {
  const root = useRef(null)
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.ft-logo .ch', { yPercent: 110 }, {
        yPercent: 0, stagger: 0.06, ease: 'expo.out', duration: 1.6,
        scrollTrigger: { trigger: '.ft-logo', start: 'top 92%' },
      })
      gsap.fromTo('.ft-inner', { yPercent: -18, opacity: 0.4 }, {
        yPercent: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const submit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg('Vui lòng nhập email hợp lệ.')
    // Bản demo: lưu cục bộ trên trình duyệt. Khi có backend, thay bằng fetch('/api/subscribe').
    const list = JSON.parse(localStorage.getItem('noire-subscribers') || '[]')
    if (!list.includes(email)) list.push(email)
    localStorage.setItem('noire-subscribers', JSON.stringify(list))
    setMsg('Cảm ơn bạn — thư mời buổi công chiếu sẽ đến hộp thư của bạn.')
    setEmail('')
  }

  return (
    <footer id="footer" ref={root} className="scene footer" data-scene="07">
      <div className="ft-inner">
        <div className="ft-top">
          <div className="ft-brand">
            <p className="eyebrow">Scene 07 — Credits</p>
            <p className="ft-about">
              NOIRÉ là nhà mốt Haute Couture sinh ra giữa Paris và Sài Gòn, kể chuyện thời trang
              bằng ngôn ngữ của điện ảnh: ánh sáng, bóng tối và chuyển động.
            </p>
          </div>
          <form className="ft-news" onSubmit={submit} noValidate>
            <label htmlFor="news" className="eyebrow">Đăng ký nhận thư mời công chiếu</label>
            <div className="ft-field">
              <input id="news" type="email" placeholder="email@domain.com" value={email}
                onChange={(e) => { setEmail(e.target.value); setMsg('') }} autoComplete="email" />
              <Magnetic className="btn btn-gold" type="submit" strength={0.25}>Subscribe</Magnetic>
            </div>
            <p className="ft-msg" role="status">{msg}</p>
          </form>
        </div>

        <div className="ft-cols">
          <nav aria-label="Bộ sưu tập">
            <h4 className="eyebrow">Collections</h4>
            <a href="#collection" onClick={(e) => { e.preventDefault(); scrollToId('collection') }}>Lumière Noire FW27</a>
            <a href="#runway" onClick={(e) => { e.preventDefault(); scrollToId('runway') }}>Runway Show</a>
            <a href="#showcase" onClick={(e) => { e.preventDefault(); scrollToId('showcase') }}>The Atelier</a>
            <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToId('gallery') }}>Campaign</a>
          </nav>
          <div>
            <h4 className="eyebrow">Contact</h4>
            <p>12 Rue Cambon, 75001 Paris</p>
            <p>88 Đồng Khởi, Quận 1, TP.HCM</p>
            <a href="mailto:atelier@noire.example">atelier@noire.example</a>
            <a href="tel:+84280000000">+84 28 0000 0000</a>
          </div>
          <nav aria-label="Mạng xã hội">
            <h4 className="eyebrow">Social</h4>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
          </nav>
        </div>

        <h2 className="ft-logo" aria-label="NOIRÉ"><SplitChars text="NOIRÉ" /></h2>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} NOIRÉ — The Art of Fashion</span>
          <button className="ft-top-btn" onClick={() => scrollToId('intro')} data-cursor="hover">Rewind ↑</button>
        </div>
      </div>
    </footer>
  )
}
