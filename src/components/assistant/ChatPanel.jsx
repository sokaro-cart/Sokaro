import MessageList from './MessageList'
import InputArea from './InputArea'
import PreferenceBar from './PreferenceBar'

export default function ChatPanel({ messages, isLoading, onSend, apiKey, onSaveKey, onAddAllToCart, preferences, onPreferenceChange }) {
  return (
    <div className="ao-chat">
      <PreferenceBar preferences={preferences} onPreferenceChange={onPreferenceChange} />
      <MessageList messages={messages} onAddAllToCart={onAddAllToCart} isDemoMode={!apiKey} />
      <InputArea onSend={onSend} isLoading={isLoading} apiKey={apiKey} onSaveKey={onSaveKey} />
    </div>
  )
}
