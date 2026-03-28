import { useState } from 'react'

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxaA1zUOpQIT_6k2nuJN4MVKrH-aGyc_VqKHy-l5GDe4c-L-cBB-Hf7C89LfKzEJ7RAIg/exec'

export default function EmailList() {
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
    <section className="email-section">
      <h2>Be the first<br />to <em>know.</em></h2>
      <p>Drop your email and we'll let you know the moment Sokaro is live.</p>
      {submitted ? (
        <p className="email-section-success">You're on the list — we'll be in touch.</p>
      ) : (
        <form className="email-section-form" onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="your@email.com"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Join the list'}
          </button>
        </form>
      )}
    </section>
  )
}
