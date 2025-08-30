import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import DigitalTwinEngine from './components/DigitalTwinEngine'
import ValueDelivery from './components/ValueDelivery'
import FutureSection from './components/FutureSection'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <DigitalTwinEngine />
      <ValueDelivery />
      <FutureSection />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default App
