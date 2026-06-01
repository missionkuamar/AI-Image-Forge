import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import FloatingCards from './components/FloatingCards'
import WorkflowTimeline from './components/WorkflowTimeline'
import LiveStats from './components/LiveStats'
import AnimatedNodes from './components/AnimatedNodes'
import Services from './components/Services'
import AITools from './components/AITools'
import ClientAutomation from './components/ClientAutomation'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Dashboard />
      <FloatingCards />
      <WorkflowTimeline />
      <LiveStats />
      <AnimatedNodes />
      <Services />
      <AITools />
      <ClientAutomation />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App