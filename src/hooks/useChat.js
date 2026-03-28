import { useState, useCallback } from 'react'
import { callClaude, parseResponse } from '../lib/claude'
import { getDemoResponse } from '../lib/demoData'

export function useChat({ apiKey, preferences }) {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'bot',
      content: "Hi! I'm Sokaro — your smart grocery assistant.\n\nTell me what you need. A recipe? A weekly meal plan? Just a quick grocery run? I'll build your cart and get it delivered."
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const addMessage = useCallback((msg) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), ...msg }])
  }, [])

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return

    addMessage({ role: 'user', content: text })
    setIsLoading(true)
    const typingId = Date.now()
    setMessages(prev => [...prev, { id: typingId, role: 'typing' }])

    try {
      let msgText, groceryData

      if (apiKey) {
        // Pass current messages as history (captured before typing sentinel was added)
        let history = []
        setMessages(prev => {
          history = prev.filter(m => m.id !== typingId)
          return prev
        })
        const raw = await callClaude(text, apiKey, history, preferences)
        ;({ text: msgText, groceryData } = parseResponse(raw))
      } else {
        await new Promise(r => setTimeout(r, 1400))
        const demo = getDemoResponse(text)
        msgText = demo.text
        groceryData = { label: demo.label, items: demo.items }
      }

      setMessages(prev => {
        const without = prev.filter(m => m.id !== typingId)
        const next = [...without]
        if (msgText) next.push({ id: Date.now(), role: 'bot', content: msgText })
        if (groceryData?.items) {
          next.push({ id: Date.now() + 1, role: 'bot', type: 'card', items: groceryData.items, label: groceryData.label })
        }
        return next
      })

    } catch (e) {
      setMessages(prev => [
        ...prev.filter(m => m.id !== typingId),
        { id: Date.now(), role: 'bot', content: "Hmm, I had trouble connecting. Please check your API key or try again in a moment." }
      ])
      console.error(e)
    }

    setIsLoading(false)
  }, [apiKey, preferences, isLoading, addMessage])

  const appendConfirmation = useCallback((text) => {
    addMessage({ role: 'bot', content: text })
  }, [addMessage])

  return { messages, isLoading, sendMessage, appendConfirmation }
}
