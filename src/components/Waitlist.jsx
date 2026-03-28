import { useState } from 'react'

export default function Waitlist() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [email, setEmail] = useState('')

  function handleSignup(e) {
    e.preventDefault()
    const list = JSON.parse(localStorage.getItem('sokaro_list') || '[]')
    if (!list.includes(email)) list.push(email)
    localStorage.setItem('sokaro_list', JSON.stringify(list))
    setIsSubmitted(true)
  }

  return (
    <section className="cta-section" id="waitlist">
      <h2>Stop going to<br />the grocery store.</h2>
      <p>Join the waitlist. First access when we launch this year.</p>
      {isSubmitted ? (
        <p className="success" style={{ display: 'block' }}>
          {(() => {
            const list = JSON.parse(localStorage.getItem('sokaro_list') || '[]')
            return `You're on the list — we'll be in touch. (${list.length} ${list.length === 1 ? 'person' : 'people'} joined)`
          })()}
        </p>
      ) : (
        <form className="cta-form" onSubmit={handleSignup}>
          <input
            type="email"
            placeholder="your@email.com"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit">Join the waitlist</button>
        </form>
      )}
    </section>
  )
}
