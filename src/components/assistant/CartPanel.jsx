import { getEmoji } from '../../lib/utils'

export default function CartPanel({ cart, onChangeQty, onRemoveItem, onCheckout, hideHeader }) {
  const totalItems = cart.reduce((s, i) => s + i.qty_num, 0)
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty_num, 0)

  return (
    <div className="ao-cart-panel">
      {!hideHeader && (
        <div className="ao-cart-head">
          <h2>Your Cart</h2>
          <div className="ao-cart-sub">
            {cart.length === 0
              ? 'No items yet — ask Sokaro to add something'
              : `${totalItems} items ready for delivery`}
          </div>
        </div>
      )}
      <div className="ao-cart-body">
        {cart.length === 0 ? (
          <div className="ao-empty">
            <div className="ec-icon">🛒</div>
            <p>Your cart is empty.<br />Chat with Sokaro to get started!</p>
          </div>
        ) : (
          cart.map((item, idx) => (
            <div className="ao-cart-item" key={idx}>
              <div className="ao-ci-emoji">{getEmoji(item.name)}</div>
              <div className="ao-ci-info">
                <div className="ao-ci-name">{item.name}</div>
                <div className="ao-ci-detail">{item.qty}</div>
              </div>
              <div className="ao-ci-qty">
                <button className="ao-qty-btn" onClick={() => onChangeQty(idx, -1)}>−</button>
                <span className="ao-qty-num">{item.qty_num}</span>
                <button className="ao-qty-btn" onClick={() => onChangeQty(idx, 1)}>+</button>
              </div>
              <div className="ao-ci-price">${(item.price * item.qty_num).toFixed(2)}</div>
              <button className="ao-ci-remove" onClick={() => onRemoveItem(idx)}>✕</button>
            </div>
          ))
        )}
      </div>
      {cart.length > 0 && (
        <div className="ao-summary">
          <div className="ao-sum-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="ao-sum-row"><span>Delivery fee</span><span>$3.99</span></div>
          <div className="ao-sum-row"><span>Service fee</span><span>$1.50</span></div>
          <div className="ao-sum-row total"><span>Total</span><span>${(subtotal + 3.99 + 1.5).toFixed(2)}</span></div>
          <button className="ao-checkout" onClick={onCheckout}>Checkout via Instacart →</button>
          <div className="ao-powered">Powered by Instacart Delivery</div>
        </div>
      )}
    </div>
  )
}
