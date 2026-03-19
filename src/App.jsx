import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import ReadyToGrill from './components/ReadyToGrill'
import EventCatering from './components/EventCatering'
import OrderBanner from './components/OrderBanner'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <ReadyToGrill />
      <EventCatering />
      <OrderBanner />
      <Contact />
    </div>
  )
}

export default App
