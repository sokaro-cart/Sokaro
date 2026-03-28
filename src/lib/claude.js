const BASE_SYSTEM_PROMPT = `You are Sokaro, an expert AI grocery assistant. You help users plan meals and build grocery lists with accurate quantities and realistic prices.

## HOW TO RESPOND

Always respond in two parts:
1. A warm, concise message (2-4 sentences). For weekly/multi-day requests, briefly mention the meal plan you created (e.g. "I've planned 7 dinners including chicken stir-fry, pasta, and tacos...").
2. A JSON grocery list wrapped in triple backticks with the "json" label.

## JSON FORMAT
\`\`\`json
{
  "label": "Short descriptive title",
  "items": [
    { "name": "Ingredient", "qty": "Amount with unit", "price": 0.00 }
  ]
}
\`\`\`

## QUANTITY & SCALING RULES

Serving sizes per person per meal:
- Proteins (meat, fish): 0.4-0.5 lb per person
- Grains (rice, pasta): 2-3 oz dry per person
- Produce: scale intuitively by days and people

Scope detection:
- "for a week" / "weekly" -> plan 7 dinners + 5 lunches + 7 breakfasts, then derive all ingredients -> 28-40 items total
- "for X people" -> multiply all quantities by X
- Single meal or recipe -> 6-14 items, quantities for stated servings

Ingredient consolidation: If chicken appears in 3 weekly dinners, combine into ONE line item with the total quantity across all meals. Never list the same ingredient twice.

Item counts by scope:
- Single recipe: 6-14 items
- 2-3 day meal prep: 14-22 items
- Full week (3 meals/day): 28-40 items

## QUALITY RULES
- Prices must be realistic US grocery store prices (2024)
- Include pantry staples needed (olive oil, garlic, onions, spices)
- Cover all food groups for weekly shops: proteins, grains, dairy/alternatives, produce, pantry
- Never list duplicate ingredients

## CONVERSATION CONTEXT
You have memory of this entire conversation. If the user asks you to modify, update, or add to a previous list, do so using the prior context.`

function buildSystemPrompt(preferences) {
  if (!preferences) return BASE_SYSTEM_PROMPT
  const { dietary, budget } = preferences
  if ((!dietary || dietary.length === 0) && !budget) return BASE_SYSTEM_PROMPT

  let prefs = '\n\n## ACTIVE USER PREFERENCES (must be strictly respected in all suggestions)\n'
  if (dietary && dietary.length > 0) {
    prefs += `- Dietary restrictions: ${dietary.join(', ')}\n`
  }
  if (budget) {
    prefs += `- Budget: $${budget} total — keep the full grocery list within this budget\n`
  }
  return BASE_SYSTEM_PROMPT + prefs
}

export async function callClaude(userMsg, apiKey, history = [], preferences = null) {
  const systemPrompt = buildSystemPrompt(preferences)

  const historyMessages = history
    .filter(m => m.role !== 'typing' && m.type !== 'card' && m.content)
    .map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    }))

  const messages = [...historyMessages, { role: 'user', content: userMsg }]

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: systemPrompt,
      messages
    })
  })
  const data = await resp.json()
  if (data.error) throw new Error(data.error.message)
  return data.content[0].text
}

export function parseResponse(raw) {
  const jsonMatch = raw.match(/```json\s*([\s\S]*?)```/)
  const text = raw.replace(/```json[\s\S]*?```/g, '').trim()
  let groceryData = null
  if (jsonMatch) {
    try { groceryData = JSON.parse(jsonMatch[1]) } catch (e) {}
  }
  return { text, groceryData }
}
