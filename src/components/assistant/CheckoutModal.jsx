export default function CheckoutModal({ isOpen, onClose }) {
  return (
    <div className={`co-overlay${isOpen ? ' open' : ''}`}>
      <div className="co-modal">
        <h3>Order Placed!</h3>
        <p>Your cart has been sent to Instacart. You'll receive a confirmation shortly, and your groceries will arrive within the hour.</p>
        <div className="co-actions">
          <button className="co-btn secondary" onClick={onClose}>Back to Chat</button>
          <button className="co-btn primary" onClick={onClose}>Track Order →</button>
        </div>
      </div>
    </div>
  )
}
