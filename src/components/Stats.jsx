export default function Stats() {
  return (
    <section className="stats-section">
      <p className="section-label">The problem</p>
      <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-.8px', lineHeight: 1.08, maxWidth: '560px', color: 'var(--text)' }}>
        Two things nobody has time for.
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.75, maxWidth: '520px', marginTop: '16px', marginBottom: '0' }}>
        Sokaro connects AI meal planning directly to grocery delivery. Tell it what you want to cook. It figures out the ingredients, checks what you already have, and places the order. Groceries arrive in about an hour. You never open a store app.
      </p>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-num">45<span style={{ fontSize: '26px' }}>min</span></div>
          <div className="stat-lbl">Spent planning every week</div>
          <div className="stat-desc">Deciding what to cook, listing ingredients, and checking what's already in the fridge — every single week.</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">20<span style={{ fontSize: '26px' }}>min</span></div>
          <div className="stat-lbl">Lost on delivery apps</div>
          <div className="stat-desc">Searching items, adjusting quantities, navigating checkout — every time you place a grocery order.</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">2<span style={{ fontSize: '26px' }}>min</span></div>
          <div className="stat-lbl">From idea to order</div>
          <div className="stat-desc">Tell Sokaro what to cook. Ingredients figured out, pantry checked, order placed. That's it.</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">~1<span style={{ fontSize: '26px' }}>hr</span></div>
          <div className="stat-lbl">To your door</div>
          <div className="stat-desc">Groceries arrive from your nearest store. No store trip, no delivery app, no list.</div>
        </div>
      </div>
    </section>
  )
}
