import { useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Demo from './components/Demo'
import Stats from './components/Stats'
import WhySokaro from './components/WhySokaro'
import EmailList from './components/EmailList'
import Footer from './components/Footer'
import AssistantOverlay from './components/assistant/AssistantOverlay'

function App() {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false)

  return (
    <>
      <Nav onOpenAssistant={() => setIsOverlayOpen(true)} />
      <Hero onOpenAssistant={() => setIsOverlayOpen(true)} />
      <HowItWorks />
      <Demo onOpenAssistant={() => setIsOverlayOpen(true)} />
      <Stats />
      <WhySokaro />
      <EmailList />
      <Footer />
      <AssistantOverlay isOpen={isOverlayOpen} onClose={() => setIsOverlayOpen(false)} />
    </>
  )
}

export default App
