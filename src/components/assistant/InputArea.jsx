import { useRef, useState, useCallback, useEffect } from 'react'

const CHIPS = [
  { label: 'Pasta Carbonara', msg: 'Make me a pasta carbonara for 2' },
  { label: 'Weekly shop', msg: 'I need groceries for the week for 3 people' },
  { label: 'Healthy breakfast', msg: 'Quick healthy breakfast ideas with ingredients' },
  { label: 'Taco Tuesday', msg: 'Taco Tuesday ingredients for 4 people' },
  { label: 'Monthly haul', msg: 'Plan a full month of groceries for 2 people' },
]

export default function InputArea({ onSend, isLoading, apiKey, onSaveKey }) {
  const textareaRef = useRef(null)
  const recognitionRef = useRef(null)
  const [keyInput, setKeyInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(false)
  const showBanner = !apiKey

  useEffect(() => {
    setSpeechSupported(!!(window.SpeechRecognition || window.webkitSpeechRecognition))
  }, [])

  function handleSend() {
    const val = textareaRef.current?.value.trim()
    if (!val || isLoading) return
    onSend(val)
    textareaRef.current.value = ''
    autoResize(textareaRef.current)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  function autoResize(el) {
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 120) + 'px'
  }

  const startListening = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return

    // Stop any existing session
    if (recognitionRef.current) {
      recognitionRef.current.abort()
    }

    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => setIsListening(true)

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      if (textareaRef.current) {
        textareaRef.current.value = transcript
        autoResize(textareaRef.current)
        textareaRef.current.focus()
      }
    }

    recognition.onend = () => setIsListening(false)

    recognition.onerror = (e) => {
      console.warn('Speech recognition error:', e.error)
      setIsListening(false)
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
    } catch (e) {
      console.warn('Could not start speech recognition:', e)
      setIsListening(false)
    }
  }, [])

  function stopListening() {
    recognitionRef.current?.stop()
    setIsListening(false)
  }

  return (
    <div className="ao-input-area">
      {showBanner && (
        <div className="ao-api-banner">
          <span style={{whiteSpace:'nowrap',flexShrink:0}}>🔑 API key:</span>
          <input
            type="password"
            placeholder="sk-ant-..."
            value={keyInput}
            onChange={e => setKeyInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && keyInput.trim()) onSaveKey(keyInput.trim()) }}
          />
          <button onClick={() => { if (keyInput.trim()) onSaveKey(keyInput.trim()) }}>Connect</button>
        </div>
      )}
      <div className="ao-chips">
        {CHIPS.map(chip => (
          <span key={chip.msg} className="ao-chip" onClick={() => onSend(chip.msg)}>
            {chip.label}
          </span>
        ))}
      </div>
      <div className="ao-input-row">
        <textarea
          ref={textareaRef}
          className="ao-textarea"
          placeholder="Ask for a recipe, ingredients, meal plan…"
          rows={1}
          onKeyDown={handleKey}
          onInput={e => autoResize(e.target)}
        />
        {speechSupported && (
          <button
            className={`ao-mic${isListening ? ' listening' : ''}`}
            onClick={isListening ? stopListening : startListening}
            title={isListening ? 'Stop recording' : 'Speak your request'}
            type="button"
          >
            {isListening ? '⏹' : '🎤'}
          </button>
        )}
        <button className="ao-send" onClick={handleSend} disabled={isLoading} type="button">➤</button>
      </div>
    </div>
  )
}
