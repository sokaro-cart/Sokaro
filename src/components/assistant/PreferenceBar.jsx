import { useState, useRef, useEffect } from 'react'

const DIETARY_CHIPS = [
  { id: 'Vegetarian', label: '🥦 Vegetarian' },
  { id: 'Vegan', label: '🌱 Vegan' },
  { id: 'Gluten-Free', label: '🌾 Gluten-Free' },
  { id: 'Dairy-Free', label: '🥛 Dairy-Free' },
  { id: 'No Seafood', label: '🐟 No Seafood' },
  { id: 'Keto', label: '🥑 Keto' },
]

const MAX_BUDGET = 300

export default function PreferenceBar({ preferences, onPreferenceChange }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const { dietary, budget } = preferences

  useEffect(() => {
    function onOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  function toggleDietary(id) {
    const next = dietary.includes(id)
      ? dietary.filter(d => d !== id)
      : [...dietary, id]
    onPreferenceChange({ dietary: next })
  }

  function handleBudget(e) {
    const val = parseInt(e.target.value, 10)
    onPreferenceChange({ budget: val >= MAX_BUDGET ? null : val })
  }

  const budgetLabel = budget ? `$${budget}` : 'No limit'
  const budgetVal = budget ?? MAX_BUDGET
  const activeCount = dietary.length + (budget !== null ? 1 : 0)

  return (
    <div className="pref-dd-wrap" ref={wrapRef}>
      <button
        className={`pref-dd-btn${open ? ' open' : ''}${activeCount > 0 ? ' has-active' : ''}`}
        onClick={() => setOpen(o => !o)}
      >
        <span className="pref-dd-icon">⚙</span>
        <span className="pref-dd-text">
          Customise{activeCount > 0 ? ` (${activeCount})` : ''}
        </span>
        <span className="pref-dd-caret">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="pref-dd-panel">
          <div className="pref-panel-label">Dietary preferences</div>
          <div className="pref-panel-chips">
            {DIETARY_CHIPS.map(chip => (
              <button
                key={chip.id}
                className={`pref-chip${dietary.includes(chip.id) ? ' active' : ''}`}
                onClick={() => toggleDietary(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <div className="pref-panel-budget-row">
            <span className="pref-panel-label">Budget — <strong>{budgetLabel}</strong></span>
            <input
              type="range"
              className="pref-slider"
              min={20}
              max={MAX_BUDGET}
              step={10}
              value={budgetVal}
              onChange={handleBudget}
            />
          </div>
        </div>
      )}
    </div>
  )
}
