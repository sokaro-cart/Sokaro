import { useState, useEffect } from 'react'
import ChatPanel from './ChatPanel'
import CartPanel from './CartPanel'
import CheckoutModal from './CheckoutModal'
import { useChat } from '../../hooks/useChat'

export default function AssistantOverlay({ isOpen, onClose }) {
  const [cart, setCart] = useState([])
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [apiKey, setApiKey] = useState(() => sessionStorage.getItem('sokaro_key') || '')
  const [preferences, setPreferences] = useState({ dietary: [], budget: null })
  const [view, setView] = useState('chat') // 'chat' | 'cart'

  const { messages, isLoading, sendMessage, appendConfirmation } = useChat({ apiKey, preferences })

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) setView('chat')
  }, [isOpen])

  const normalize = s => s.toLowerCase().trim()

  function addAllToCart(items) {
    setCart(prev => {
      const next = [...prev]
      items.forEach(item => {
        const existing = next.find(c => normalize(c.name) === normalize(item.name))
        if (existing) { existing.qty_num += 1 }
        else { next.push({ ...item, qty_num: 1 }) }
      })
      return next
    })
    appendConfirmation(`Added ${items.length} items to your cart. Ready to checkout whenever you are.`)
    setView('cart')
  }

  function changeQty(idx, delta) {
    setCart(prev => {
      const next = [...prev]
      next[idx] = { ...next[idx], qty_num: Math.max(1, next[idx].qty_num + delta) }
      return next
    })
  }

  function removeItem(idx) {
    setCart(prev => prev.filter((_, i) => i !== idx))
  }

  function checkout() {
    if (cart.length === 0) return
    setIsCheckoutOpen(true)
  }

  function closeCheckout() {
    setIsCheckoutOpen(false)
    setCart([])
    setView('chat')
    appendConfirmation('Your order is on its way. Is there anything else I can help you with?')
  }

  function saveKey(key) {
    setApiKey(key)
    sessionStorage.setItem('sokaro_key', key)
  }

  function handlePreferenceChange(update) {
    setPreferences(prev => ({ ...prev, ...update }))
  }

  const cartCount = cart.reduce((s, i) => s + i.qty_num, 0)

  const hasGroceryList = messages.some(m => m.type === 'card')

  // topPct: vertical % within annotation column (= phone height)
  // lineLen: arrow px; bracket: vertical section bracket; side: 'left'|'right'
  const CHAT_ANNOTATIONS = {
    left: [
      { label: 'Customise', sub: 'Filters & budget', lineLen: 36, topPct: '12%' },
    ],
    right: [
      ...(hasGroceryList ? [{ label: 'Grocery list', sub: 'AI-built cart', lineLen: 44, bracket: true, topPct: '44%' }] : []),
      { label: 'Voice input', sub: 'Tap mic to talk', lineLen: 40, topPct: '86%' },
    ],
  }

  const CART_ANNOTATIONS = {
    left: [
      { label: 'Back to chat', sub: 'Keep shopping', lineLen: 32, topPct: '10%' },
      { label: 'Adjust qty',   sub: '+ or −',        lineLen: 50, topPct: '56%' },
    ],
    right: [
      { label: 'Remove item', sub: 'Edit your cart', lineLen: 28, topPct: '44%' },
      { label: 'Checkout',    sub: 'Via Instacart',   lineLen: 44, topPct: '88%' },
    ],
  }

  const ann = view === 'chat' ? CHAT_ANNOTATIONS : CART_ANNOTATIONS

  return (
    <>
      <div className={`ao${isOpen ? ' open' : ''}`}>

        {/* Floating close button */}
        <button className="ao-close-outer" onClick={onClose}>✕ Close</button>

        {/* Demo notice — sits above the phone */}
        {!apiKey && (
          <div className="ao-demo-top">
            <span className="ao-demo-top-icon">🔒</span>
            <div className="ao-demo-top-body">
              <div className="ao-demo-top-title">You're in demo mode</div>
              <div className="ao-demo-top-text">
                Connect your API key below to access <strong>Sokaro's trained AI system</strong> — purpose-built for grocery intelligence. Unlike general-purpose AI, Sokaro's model is engineered specifically around food, nutrition, and how people actually shop.
              </div>
              <div className="ao-demo-top-tags">
                <span>✦ Purpose-built grocery intelligence</span>
                <span>✦ Trained for real-world shopping</span>
                <span>✦ Not available anywhere else</span>
              </div>
            </div>
          </div>
        )}

        {/* Phone scene: annotations + portrait phone + annotations */}
        <div className="ao-phone-scene">

          {/* Left annotations */}
          <div className="ao-ann-left">
            {ann.left.map((a, i) => (
              <div
                className={`ao-ann-item${a.bracket ? ' ao-ann-bracket' : ''}`}
                key={i}
                style={{ top: a.topPct }}
              >
                <div className="ao-ann-text">
                  <span className="ao-ann-label">{a.label}</span>
                  <span className="ao-ann-sub">{a.sub}</span>
                </div>
                <div className="ao-ann-line" style={{ width: a.lineLen + 'px' }}></div>
                <span className="ao-ann-arrow">›</span>
              </div>
            ))}
          </div>

          {/* Portrait phone frame */}
          <div className="ao-phone-frame">
            <div className="ao-phone-island"></div>
            <div className="ao-phone-body">

              {/* Minimal in-phone status bar */}
              <div className="ao-phone-bar">
                <span className="ao-phb-time">9:41</span>
                <span className="ao-phb-logo">So<span>karo</span></span>
                <span className="ao-phb-status"><span className="ao-phb-dot"></span>AI</span>
              </div>

              {view === 'chat' ? (
                <ChatPanel
                  messages={messages}
                  isLoading={isLoading}
                  onSend={sendMessage}
                  apiKey={apiKey}
                  onSaveKey={saveKey}
                  onAddAllToCart={addAllToCart}
                  preferences={preferences}
                  onPreferenceChange={handlePreferenceChange}
                />
              ) : (
                <>
                  <div className="ao-cart-topbar">
                    <button className="ao-cart-back" onClick={() => setView('chat')}>← Chat</button>
                    <span className="ao-cart-topbar-title">Your Cart</span>
                    <span className="ao-cart-topbar-count">{cartCount} items</span>
                  </div>
                  <CartPanel
                    cart={cart}
                    onChangeQty={changeQty}
                    onRemoveItem={removeItem}
                    onCheckout={checkout}
                    hideHeader
                  />
                </>
              )}
            </div>
            <div className="ao-phone-homebar"></div>
          </div>

          {/* Right annotations */}
          <div className="ao-ann-right">
            {ann.right.map((a, i) => (
              <div
                className={`ao-ann-item${a.bracket ? ' ao-ann-bracket' : ''}`}
                key={i}
                style={{ top: a.topPct }}
              >
                <span className="ao-ann-arrow">‹</span>
                <div className="ao-ann-line" style={{ width: a.lineLen + 'px' }}></div>
                <div className="ao-ann-text">
                  <span className="ao-ann-label">{a.label}</span>
                  <span className="ao-ann-sub">{a.sub}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
      <CheckoutModal isOpen={isCheckoutOpen} onClose={closeCheckout} />
    </>
  )
}
