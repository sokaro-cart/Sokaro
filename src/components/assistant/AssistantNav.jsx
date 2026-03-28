export default function AssistantNav({ cartCount, onClose }) {
  return (
    <div className="ao-nav">
      <div className="ao-nav-left">
        <div className="logo">Soka<span>ro</span></div>
        <div className="ao-status">
          <span className="ao-status-dot"></span>
          AI ready
        </div>
      </div>
      <div className="ao-nav-right">
        <button className="ao-cart-pill">
          🛒 Cart <span className="ao-count">{cartCount}</span>
        </button>
        <button className="ao-close-btn" onClick={onClose}>✕ Close</button>
      </div>
    </div>
  )
}
