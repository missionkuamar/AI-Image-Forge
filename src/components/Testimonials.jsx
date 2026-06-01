import React from 'react'

const testimonials = [
  { name: 'Sophia Chen', role: 'CTO, Finlytics', text: 'NeuralFlow automated 80% of our manual data processing. Live stats dashboard is game‑changing.' },
  { name: 'Marcus Rivera', role: 'Head of Ops, ShopHub', text: 'The workflow timeline and nodes give full visibility. Best AI agency we’ve worked with.' },
  { name: 'Aisha Kapoor', role: 'Founder, LegalAI', text: 'Pricing is fair, support is instant. Our efficiency jumped 94% in 2 weeks.' },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">✨ What Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow-sm border">
              <i className="fas fa-quote-left text-3xl text-indigo-300 mb-3"></i>
              <p className="text-gray-700">“{t.text}”</p>
              <div className="mt-5 font-bold">{t.name}</div>
              <div className="text-sm text-gray-500">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}