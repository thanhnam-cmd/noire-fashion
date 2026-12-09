/** Mỗi ký tự nằm trong một khung overflow:hidden -> trượt lên từ dưới (mask reveal). */
export function SplitChars({ text, className = '' }) {
  return (
    <span className={`split ${className}`} aria-label={text}>
      {[...text].map((c, i) => (
        <span className="mask" aria-hidden="true" key={i}>
          <span className="ch">{c === ' ' ? ' ' : c}</span>
        </span>
      ))}
    </span>
  )
}

/** Mỗi dòng nằm trong mặt nạ riêng. */
export function SplitLines({ lines, className = '', as: Tag = 'span' }) {
  return (
    <Tag className={`split-lines ${className}`}>
      {lines.map((l, i) => (
        <span className="mask line-mask" key={i}>
          <span className="ln">{l}</span>
        </span>
      ))}
    </Tag>
  )
}
