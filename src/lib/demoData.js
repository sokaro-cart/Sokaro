// ── Helpers ─────────────────────────────────────────────────────────────────

function extractPeople(msg) {
  const wordMap = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }
  for (const [word, num] of Object.entries(wordMap)) {
    if (new RegExp(`\\b${word}\\b`).test(msg)) return num
  }
  const m = msg.match(/(\d+)\s*(?:people|persons?|of us|adults|guests)?/)
  if (m) return Math.min(Math.max(1, parseInt(m[1])), 10)
  return 2
}

function extractPeriod(msg) {
  if (msg.includes('month')) return 'month'
  if (msg.includes('week') || msg.includes('weekly') || msg.includes('7 day')) return 'week'
  if (msg.includes('few days') || msg.includes('weekend') || /[34]\s*day/.test(msg)) return 'days'
  return 'meal'
}

function scale(base, factor) {
  // Round to nearest sensible unit
  const val = base * factor
  if (val < 0.5) return 0.5
  return Math.round(val * 4) / 4 // nearest 0.25
}

function lbs(base, people, periodFactor) {
  return `${scale(base, people * periodFactor).toFixed(1).replace('.0', '')} lbs`
}

function qty(base, unit, people, periodFactor) {
  const v = Math.max(1, Math.round(base * people * periodFactor))
  return `${v} ${unit}${v !== 1 && !unit.endsWith('s') ? 's' : ''}`
}

// ── Specific dish templates ──────────────────────────────────────────────────

function carbonaraList(people) {
  const p = people
  return {
    text: `Here's a classic pasta carbonara for ${p} ${p === 1 ? 'person' : 'people'}. The key is guanciale and Pecorino — don't substitute if you can help it. (Demo mode — connect an API key for personalised AI planning.)`,
    label: `Pasta Carbonara for ${p}`,
    items: [
      { name: 'Spaghetti', qty: `${Math.round(100 * p)}g`, price: parseFloat((0.9 * p).toFixed(2)) },
      { name: 'Guanciale or Pancetta', qty: `${Math.round(75 * p)}g`, price: parseFloat((2.75 * p).toFixed(2)) },
      { name: 'Eggs', qty: `${Math.round(2 * p)} large`, price: parseFloat((0.55 * p).toFixed(2)) },
      { name: 'Pecorino Romano', qty: `${Math.round(40 * p)}g`, price: parseFloat((1.8 * p).toFixed(2)) },
      { name: 'Parmesan Cheese', qty: `${Math.round(25 * p)}g`, price: parseFloat((1.25 * p).toFixed(2)) },
      { name: 'Black Pepper', qty: '1 tbsp', price: 1.29 },
      { name: 'Salt', qty: '1 tbsp', price: 0.89 },
    ]
  }
}

function tacoList(people) {
  const p = people
  return {
    text: `Taco Tuesday for ${p}! I've scaled everything for ${p} ${p === 1 ? 'person' : 'people'} with enough for seconds. (Demo mode — connect an API key for personalised AI planning.)`,
    label: `Taco Tuesday for ${p}`,
    items: [
      { name: 'Ground Beef', qty: lbs(0.4, p, 1), price: parseFloat((3.5 * p).toFixed(2)) },
      { name: 'Flour Tortillas', qty: `${Math.max(4, Math.round(3 * p))} pack`, price: parseFloat((0.75 * Math.ceil(p / 3)).toFixed(2)) },
      { name: 'Shredded Cheddar', qty: `${Math.round(2 * p)} oz`, price: parseFloat((0.8 * p).toFixed(2)) },
      { name: 'Sour Cream', qty: '16 oz', price: 2.79 },
      { name: 'Salsa', qty: '16 oz jar', price: 3.99 },
      { name: 'Avocados', qty: `${Math.max(1, Math.round(0.75 * p))} count`, price: parseFloat((1.35 * p).toFixed(2)) },
      { name: 'Romaine Lettuce', qty: '1 head', price: 2.29 },
      { name: 'Roma Tomatoes', qty: `${Math.max(2, Math.round(0.75 * p))} count`, price: parseFloat((0.65 * p).toFixed(2)) },
      { name: 'Limes', qty: `${Math.max(2, Math.round(p))} count`, price: parseFloat((0.4 * p).toFixed(2)) },
      { name: 'Taco Seasoning', qty: '1 oz packet', price: 0.99 },
      { name: 'Fresh Cilantro', qty: '1 bunch', price: 0.99 },
      { name: 'Yellow Onion', qty: '1 medium', price: 0.79 },
    ]
  }
}

function breakfastList(people) {
  const p = people
  return {
    text: `A week of healthy breakfasts for ${p} ${p === 1 ? 'person' : 'people'} — rotating oats, eggs, smoothies, and avocado toast so it stays interesting. (Demo mode — connect an API key for personalised AI planning.)`,
    label: `Breakfast Week for ${p}`,
    items: [
      { name: 'Rolled Oats', qty: `${Math.max(1, Math.round(p * 0.5))} lbs`, price: parseFloat((2.25 * p * 0.5).toFixed(2)) },
      { name: 'Eggs', qty: `${Math.round(p * 8)} count`, price: parseFloat((0.45 * p).toFixed(2)) },
      { name: 'Blueberries', qty: `${Math.round(p * 6)} oz`, price: parseFloat((2.5 * p).toFixed(2)) },
      { name: 'Bananas', qty: '1 bunch', price: 1.49 },
      { name: 'Strawberries', qty: `${Math.max(1, Math.round(p * 0.5))} lb`, price: parseFloat((2.0 * p * 0.5).toFixed(2)) },
      { name: 'Almond Butter', qty: '16 oz', price: 7.99 },
      { name: 'Greek Yogurt', qty: `${Math.round(p * 8)} oz`, price: parseFloat((0.6 * p).toFixed(2)) },
      { name: 'Honey', qty: '12 oz', price: 4.49 },
      { name: 'Whole Grain Bread', qty: '1 loaf', price: 3.49 },
      { name: 'Avocados', qty: `${Math.max(2, Math.round(p * 1.5))} count`, price: parseFloat((1.35 * p * 1.5).toFixed(2)) },
      { name: 'Almond Milk', qty: 'half gallon', price: 3.49 },
    ]
  }
}

// ── General grocery templates by period ─────────────────────────────────────

function weeklyList(people) {
  const p = people
  const pf = 1 // period already = 1 week
  const mealText = p <= 2
    ? '7 dinners, 5 packed lunches, and daily breakfasts for 2'
    : `7 dinners, 5 lunches, and daily breakfasts for ${p} people`
  return {
    text: `Here's a full week of groceries for ${p} ${p === 1 ? 'person' : 'people'} — I've planned ${mealText} and consolidated all shared ingredients. (Demo mode — connect an API key for real AI-powered meal planning.)`,
    label: `Weekly Shop — ${p} ${p === 1 ? 'Person' : 'People'}`,
    items: [
      { name: 'Chicken Breast', qty: lbs(0.75, p, pf), price: parseFloat((4.0 * p).toFixed(2)) },
      { name: 'Ground Beef', qty: lbs(0.35, p, pf), price: parseFloat((3.0 * p).toFixed(2)) },
      { name: 'Salmon Fillets', qty: lbs(0.3, p, pf), price: parseFloat((4.5 * p).toFixed(2)) },
      { name: 'Eggs', qty: qty(3, 'count', p, pf), price: parseFloat((0.45 * p).toFixed(2)) },
      { name: 'Whole Milk', qty: p >= 4 ? '1 gallon' : 'half gallon', price: p >= 4 ? 3.99 : 2.49 },
      { name: 'Greek Yogurt', qty: `${Math.round(p * 8)} oz`, price: parseFloat((0.6 * p).toFixed(2)) },
      { name: 'Cheddar Cheese', qty: `${Math.round(p * 4)} oz`, price: parseFloat((0.75 * p).toFixed(2)) },
      { name: 'Butter', qty: '1 lb', price: 4.49 },
      { name: 'Brown Rice', qty: lbs(0.35, p, pf), price: parseFloat((1.5 * p).toFixed(2)) },
      { name: 'Spaghetti', qty: lbs(0.25, p, pf), price: parseFloat((0.9 * p).toFixed(2)) },
      { name: 'Flour Tortillas', qty: `${Math.round(p * 4)} count`, price: parseFloat((1.5 * Math.ceil(p / 2)).toFixed(2)) },
      { name: 'Whole Grain Bread', qty: '1 loaf', price: 3.49 },
      { name: 'Rolled Oats', qty: lbs(0.2, p, pf), price: parseFloat((1.0 * p).toFixed(2)) },
      { name: 'Broccoli', qty: `${Math.max(1, Math.round(p * 0.5))} head`, price: parseFloat((1.99 * Math.max(1, Math.round(p * 0.5))).toFixed(2)) },
      { name: 'Spinach', qty: `${Math.round(p * 2.5)} oz bag`, price: parseFloat((1.5 * p).toFixed(2)) },
      { name: 'Cherry Tomatoes', qty: `${Math.max(1, Math.round(p * 0.5))} pint`, price: parseFloat((3.49 * Math.max(1, Math.round(p * 0.5))).toFixed(2)) },
      { name: 'Bell Peppers', qty: `${Math.max(1, Math.round(p))} count`, price: parseFloat((1.3 * p).toFixed(2)) },
      { name: 'Zucchini', qty: `${Math.max(1, Math.round(p * 0.5))} medium`, price: parseFloat((1.25 * Math.max(1, Math.round(p * 0.5))).toFixed(2)) },
      { name: 'Yellow Onions', qty: p >= 4 ? '3 lb bag' : '2 lb bag', price: p >= 4 ? 2.99 : 1.99 },
      { name: 'Garlic', qty: `${Math.max(1, Math.round(p * 0.5))} bulb`, price: parseFloat((0.79 * Math.max(1, Math.round(p * 0.5))).toFixed(2)) },
      { name: 'Avocados', qty: `${Math.max(2, Math.round(p * 1.5))} count`, price: parseFloat((1.35 * Math.max(2, Math.round(p * 1.5))).toFixed(2)) },
      { name: 'Bananas', qty: '1 bunch', price: 1.49 },
      { name: 'Apples', qty: `${Math.max(1, Math.round(p))} lb bag`, price: parseFloat((1.65 * p).toFixed(2)) },
      { name: 'Lemons', qty: `${Math.max(2, Math.round(p))} count`, price: parseFloat((0.5 * p).toFixed(2)) },
      { name: 'Olive Oil', qty: '16 oz', price: 5.99 },
      { name: 'Soy Sauce', qty: '10 oz', price: 2.49 },
      { name: 'Canned Diced Tomatoes', qty: `${Math.max(1, Math.round(p * 0.5))} × 14 oz can`, price: parseFloat((1.49 * Math.max(1, Math.round(p * 0.5))).toFixed(2)) },
      { name: 'Chicken Broth', qty: '32 oz', price: 3.29 },
      { name: 'Coconut Milk', qty: '13.5 oz can', price: 2.29 },
      { name: 'Salsa', qty: '16 oz jar', price: 3.99 },
    ]
  }
}

function fewDaysList(people) {
  const p = people
  return {
    text: `A 3–4 day shop for ${p} ${p === 1 ? 'person' : 'people'} — enough for a few dinners, lunches, and breakfasts without over-buying. (Demo mode — connect an API key for real AI-powered meal planning.)`,
    label: `3–4 Day Shop — ${p} ${p === 1 ? 'Person' : 'People'}`,
    items: [
      { name: 'Chicken Breast', qty: lbs(0.5, p, 1), price: parseFloat((3.0 * p).toFixed(2)) },
      { name: 'Salmon Fillet', qty: lbs(0.25, p, 1), price: parseFloat((3.75 * p).toFixed(2)) },
      { name: 'Eggs', qty: qty(2, 'count', p, 1), price: parseFloat((0.45 * p).toFixed(2)) },
      { name: 'Whole Milk', qty: 'half gallon', price: 2.49 },
      { name: 'Greek Yogurt', qty: `${Math.round(p * 6)} oz`, price: parseFloat((0.5 * p).toFixed(2)) },
      { name: 'Brown Rice', qty: lbs(0.2, p, 1), price: parseFloat((1.0 * p).toFixed(2)) },
      { name: 'Whole Grain Bread', qty: '1 loaf', price: 3.49 },
      { name: 'Broccoli', qty: '1 head', price: 1.99 },
      { name: 'Spinach', qty: '5 oz bag', price: 2.99 },
      { name: 'Cherry Tomatoes', qty: '1 pint', price: 3.49 },
      { name: 'Yellow Onion', qty: '1 medium', price: 0.79 },
      { name: 'Garlic', qty: '1 bulb', price: 0.79 },
      { name: 'Avocados', qty: `${Math.max(2, Math.round(p))} count`, price: parseFloat((1.35 * Math.max(2, Math.round(p))).toFixed(2)) },
      { name: 'Bananas', qty: '1 bunch', price: 1.49 },
      { name: 'Lemons', qty: '2 count', price: 0.99 },
      { name: 'Olive Oil', qty: '8 oz', price: 4.29 },
    ]
  }
}

function monthlyList(people) {
  const p = people
  return {
    text: `A full month of groceries for ${p} ${p === 1 ? 'person' : 'people'} — this covers roughly 4 weeks of varied meals. You'll want to top up fresh produce weekly. (Demo mode — connect an API key for real AI-powered meal planning.)`,
    label: `Monthly Shop — ${p} ${p === 1 ? 'Person' : 'People'}`,
    items: weeklyList(people).items.map(item => {
      // Multiply quantities by ~4 for a month — just adjust price as proxy
      return { ...item, qty: item.qty.replace(/[\d.]+/, v => {
        const n = parseFloat(v)
        return isNaN(n) ? v : (n * 4).toFixed(n < 5 ? 1 : 0).replace('.0', '')
      }), price: parseFloat((item.price * 3.8).toFixed(2)) }
    }).concat([
      { name: 'Canned Black Beans', qty: `${Math.max(4, p * 2)} cans`, price: parseFloat((0.99 * Math.max(4, p * 2)).toFixed(2)) },
      { name: 'Canned Chickpeas', qty: `${Math.max(4, p * 2)} cans`, price: parseFloat((0.99 * Math.max(4, p * 2)).toFixed(2)) },
      { name: 'Frozen Mixed Vegetables', qty: `${Math.max(2, p)} × 12 oz bags`, price: parseFloat((2.49 * Math.max(2, p)).toFixed(2)) },
      { name: 'Pasta (variety pack)', qty: lbs(1, p, 1), price: parseFloat((2.5 * p).toFixed(2)) },
      { name: 'Quinoa', qty: lbs(0.5, p, 1), price: parseFloat((3.5 * p).toFixed(2)) },
    ])
  }
}

// ── Main export ──────────────────────────────────────────────────────────────

export function getDemoResponse(msg) {
  const m = msg.toLowerCase()
  const people = extractPeople(m)
  const period = extractPeriod(m)

  // Specific dishes first
  if (m.includes('carbonara') || (m.includes('pasta') && !m.includes('week') && !m.includes('month'))) {
    return carbonaraList(people)
  }
  if (m.includes('taco')) return tacoList(people)
  if (m.includes('breakfast') && period === 'meal') return breakfastList(people)

  // General grocery requests by period
  if (period === 'month') return monthlyList(people)
  if (period === 'week' || period === 'days' && msg.includes('week')) return weeklyList(people)
  if (period === 'days') return fewDaysList(people)

  // Fallback for anything else
  return weeklyList(people)
}
