const COMPARISONS = [
  {
    feature: 'Meal planning intelligence',
    sokaro: 'Sokaro\'s trained model understands how meals connect — building a complete, structured plan before a single item hits your list.',
    generic: 'Returns a generic ingredient dump with no context, structure, or continuity between meals.',
  },
  {
    feature: 'Smart quantity awareness',
    sokaro: 'Sokaro knows how much to buy. Your list reflects exactly what you need — nothing more, nothing less.',
    generic: 'Quantities are approximate at best. Expect to overbuy, underestimate, or go back to the store.',
  },
  {
    feature: 'Ingredient consolidation',
    sokaro: 'Shared ingredients across meals are automatically merged into a single, correct total — no duplicates, no waste.',
    generic: 'The same item appears multiple times across different meals. Your cart fills up with redundant entries.',
  },
  {
    feature: 'Dietary & budget preferences',
    sokaro: 'Set your dietary needs and budget once. Sokaro\'s AI remembers them and applies them to every response.',
    generic: 'No memory. No filters. You re-explain your restrictions every single time.',
  },
  {
    feature: 'From conversation to cart',
    sokaro: 'One conversation. One tap. Your groceries move straight to your cart — no copy-pasting, no app switching.',
    generic: 'You get a list in a chat window. Turning it into an actual order is entirely your problem.',
  },
]

export default function WhySokaro() {
  return (
    <section className="why-section">
      <div className="why-inner">
        <div className="why-header">
          <p className="section-label">Why Sokaro</p>
          <h2>Built for grocery planning.<br /><em>Not just another chatbot.</em></h2>
          <p className="why-sub">ChatGPT can write a grocery list. Sokaro engineers the right one — scaled, consolidated, and ready to order.</p>
        </div>
        <div className="why-table">
          <div className="why-col-head why-col-feature" />
          <div className="why-col-head why-col-sokaro">
            <span className="why-brand">Sokaro AI</span>
          </div>
          <div className="why-col-head why-col-generic">
            <span className="why-generic">Generic AI (ChatGPT etc.)</span>
          </div>
          {COMPARISONS.map((row, i) => (
            <div className="why-row" key={i}>
              <div className="why-feature">{row.feature}</div>
              <div className="why-cell sokaro">
                <span className="why-check">✓</span>
                {row.sokaro}
              </div>
              <div className="why-cell generic">
                <span className="why-x">✗</span>
                {row.generic}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
