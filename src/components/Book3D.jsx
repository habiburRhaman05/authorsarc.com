export default function Book3D({ src, w, ry, rx }) {
  return (
    <div className="book" style={{ '--w': `${w}px`, '--ry': `${ry}deg`, '--rx': `${rx}deg` }}>
      <div className="book-inner">
        <div className="face front"><img alt="" src={src} /><i className="gloss" /></div>
        <div className="face spine" />
        <div className="face pages" />
        <div className="face back" />
      </div>
      <i className="book-shadow" />
    </div>
  )
}
