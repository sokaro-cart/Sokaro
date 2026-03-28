import { useEffect, useRef } from 'react'
import GroceryCard from './GroceryCard'

export default function MessageList({ messages, onAddAllToCart }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="ao-messages" ref={ref}>
      {messages.map(msg => {
        if (msg.role === 'typing') {
          return (
            <div className="ao-typing" key={msg.id}>
              <div className="ao-msg-meta">
                <div className="ao-av bot">🌿</div>
                <span className="ao-sender">Sokaro</span>
              </div>
              <div className="ao-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          )
        }

        if (msg.type === 'card') {
          return (
            <div className="ao-msg bot" key={msg.id}>
              <div className="ao-msg-meta">
                <div className="ao-av bot">🌿</div>
                <span className="ao-sender">Sokaro</span>
              </div>
              <GroceryCard items={msg.items} label={msg.label} onAddAllToCart={onAddAllToCart} />
            </div>
          )
        }

        const isUser = msg.role === 'user'
        return (
          <div className={`ao-msg ${isUser ? 'user' : 'bot'}`} key={msg.id}>
            <div className="ao-msg-meta">
              <div className={`ao-av ${isUser ? 'usr' : 'bot'}`}>
                {isUser ? 'You' : '🌿'}
              </div>
              <span className="ao-sender">{isUser ? 'You' : 'Sokaro'}</span>
            </div>
            <div
              className="ao-bubble"
              dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br>') }}
            />
          </div>
        )
      })}
    </div>
  )
}
