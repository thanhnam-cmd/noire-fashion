import { src, srcSet } from '../data'

/** Ảnh responsive + lazy; nếu lỗi tải thì hiện nền tối thay vì khung vỡ. */
export default function Img({ id, alt, sizes = '100vw', eager = false, className = '', ...rest }) {
  return (
    <img
      className={`grade ${className}`}
      src={src(id, 1600)}
      srcSet={srcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
      {...rest}
    />
  )
}
