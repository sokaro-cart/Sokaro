import { useState } from 'react'
import { getEmoji } from '../../lib/utils'

export default function GroceryCard({ items, label, onAddAllToCart }) {
  const [checked, setChecked] = useState(() => items.map(() => true))

  function toggleCheck(i) {
    setChecked(prev => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
  }

  return (
    <div className="ao-card">
      <div className="ao-card-head">
        <h4>{label}</h4>
        <span className="icount">{items.length} items</span>
      </div>
      <div className="ao-item-list">
        {items.map((item, i) => (
          <div className="ao-item" key={i}>
            <div
              className={`ao-chk${checked[i] ? ' checked' : ''}`}
              onClick={() => toggleCheck(i)}
            >
              {checked[i] ? '✓' : ''}
            </div>
            <span className="ao-iname">{getEmoji(item.name)} {item.name}</span>
            <span className="ao-iqty">{item.qty}</span>
            <span className="ao-iprice">${item.price.toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="ao-card-foot">
        <button className="ao-btn-add" onClick={() => onAddAllToCart(items, label)}>Add all to cart</button>
        <button className="ao-btn-mod">Modify</button>
      </div>
    </div>
  )
}
