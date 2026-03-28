export default function Nav({ onOpenAssistant }) {
  return (
    <nav>
      <a href="#" className="logo">So<span>karo</span></a>
      <button className="nav-cta" onClick={onOpenAssistant}>Try the assistant</button>
    </nav>
  )
}
