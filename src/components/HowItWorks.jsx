export default function HowItWorks() {
  return (
    <section className="section" style={{ background: 'var(--bg2)' }}>
      <p className="section-label">How it works</p>
      <h2>Three steps to a full fridge.</h2>
      <div className="steps">
        <div className="step">
          <div className="step-num">01</div>
          <h3>Tell Sokaro what you want</h3>
          <p>Just say what you want to cook this week. "Pasta and tacos for four people" is all it takes.</p>
        </div>
        <div className="step">
          <div className="step-num">02</div>
          <h3>AI builds your cart</h3>
          <p>Sokaro generates exact ingredients, checks your pantry, removes what you have, and matches to your nearest store.</p>
        </div>
        <div className="step">
          <div className="step-num">03</div>
          <h3>Groceries in an hour</h3>
          <p>Confirm with one tap. Your order goes straight to delivery — no second app, no browsing, no checkout friction.</p>
        </div>
      </div>
    </section>
  )
}
