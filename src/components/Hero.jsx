import { useState } from 'react'

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxaA1zUOpQIT_6k2nuJN4MVKrH-aGyc_VqKHy-l5GDe4c-L-cBB-Hf7C89LfKzEJ7RAIg/exec'

export default function Hero({ onOpenAssistant }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function handleSignup(e) {
    e.preventDefault()
    if (!email || submitting) return
    setSubmitting(true)
    try {
      await fetch(SHEETS_URL + '?data=' + encodeURIComponent(JSON.stringify({ email })), {
        mode: 'no-cors'
      })
    } catch (_) {}
    setSubmitted(true)
    setSubmitting(false)
  }

  return (
    <section className="hero">
      <p className="hero-label">Launching soon · AI grocery assistant</p>
      <h1>Tell us what<br />to cook. <em>We<br />handle the rest.</em></h1>
      <p className="hero-etym">From Greek <em>sophos</em> (σοφός) — wise, and <em>karo</em> — cart. The smart cart.</p>
      <p className="hero-sub">Sokaro turns ten minutes of scrolling, comparing, and cart-juggling into a ten-second conversation with your AI agent. No browsing. No lists. No store.</p>
      <div className="hero-actions">
        <button className="hero-btn-primary" onClick={onOpenAssistant}>Try Sokaro assistant</button>
      </div>
      <div className="hero-form-wrap">
        <p className="hero-form-note">Get notified when we launch</p>
        {submitted ? (
          <p className="hero-success">You're on the list — we'll be in touch.</p>
        ) : (
          <form className="hero-form" onSubmit={handleSignup}>
            <input
              type="email"
              placeholder="your@email.com"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Notify me'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
