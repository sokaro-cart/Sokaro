import { useEffect, useRef, useState } from 'react'

export default function Demo({ onOpenAssistant }) {
  const chatRef = useRef(null)
  const [shown, setShown] = useState([false, false, false, false])

  useEffect(() => {
    let triggered = false

    function checkVisibility() {
      if (triggered || !chatRef.current) return
      if (chatRef.current.getBoundingClientRect().top < window.innerHeight * 0.85) {
        triggered = true
        ;[0, 1, 2, 3].forEach(i => {
          setTimeout(() => setShown(prev => {
            const next = [...prev]
            next[i] = true
            return next
          }), i * 420)
        })
      }
    }

    window.addEventListener('scroll', checkVisibility, { passive: true })
    const timer = setTimeout(checkVisibility, 800)
    return () => {
      window.removeEventListener('scroll', checkVisibility)
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="demo-section" style={{ paddingTop: '110px' }}>
      <div className="demo-wrap">
        <div className="demo-text">
          <p className="section-label">See it in action</p>
          <h2>From conversation<br />to cart in seconds.</h2>
          <p>Sokaro asks the right questions, removes what you already own, and shows a real cart — ready to order with one tap.</p>
          <button className="demo-try-btn" onClick={onOpenAssistant}>Try Sokaro assistant →</button>
        </div>
        <div className="demo-phone">
          <div className="demo-phone-notch-area"></div>
          <div className="demo-phone-statusbar">
            <span>9:41</span>
            <span className="demo-phone-appname">Sokaro</span>
            <span>●●●</span>
          </div>
          <div className="chat" ref={chatRef}>
            <div className={`dmsg${shown[0] ? ' show' : ''}`}>
              <div className="av u">You</div>
              <div className="dbubble">I want chicken tacos and pasta carbonara this week, for 2 people</div>
            </div>
            <div className={`dmsg${shown[1] ? ' show' : ''}`}>
              <div className="av a">AI</div>
              <div className="dbubble a">Got it. Do you already have olive oil, salt, or eggs at home?</div>
            </div>
            <div className={`dmsg${shown[2] ? ' show' : ''}`}>
              <div className="av u">You</div>
              <div className="dbubble">Yeah I have olive oil and eggs</div>
            </div>
            <div className={`dmsg${shown[3] ? ' show' : ''}`}>
              <div className="av a">AI</div>
              <div className="dbubble a">
                Removed those. Here's your cart from Whole Foods:
                <div className="cart-box">
                  <div className="ci"><span>Chicken thighs (1 lb)</span><span className="cp">$6.49</span></div>
                  <div className="ci"><span>Spaghetti (16 oz)</span><span className="cp">$2.29</span></div>
                  <div className="ci"><span>Pancetta (4 oz)</span><span className="cp">$5.99</span></div>
                  <div className="ci"><span>Parmesan + 5 more items</span><span className="cp">$18.40</span></div>
                  <div className="ci" style={{ fontWeight: 600, color: 'var(--text)' }}><span>Total</span><span className="cp">$33.17</span></div>
                  <button className="order-btn" onClick={onOpenAssistant}>Try the real thing →</button>
                </div>
              </div>
            </div>
          </div>
          <div className="demo-phone-homebar"></div>
        </div>
      </div>
    </div>
  )
}
