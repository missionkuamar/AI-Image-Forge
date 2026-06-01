import React from 'react'

const plans = [
  { name: 'Starter', price: '$299', features: ['Up to 5 workflows', 'Basic AI models', 'Email support'] },
  { name: 'Pro', price: '$799', features: ['Unlimited workflows', 'GPT‑4 access', 'Priority support', 'Analytics dashboard'], popular: true },
  { name: 'Enterprise', price: 'Custom', features: ['On‑premise', 'SLA 99.99%', 'Dedicated manager', 'Custom LLMs'] },
]

export default function Pricing() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-center text-gray-500 mb-12">Scale as you grow</p>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`bg-white rounded-2xl shadow-lg p-6 flex flex-col ${plan.popular ? 'border-2 border-indigo-500 relative' : ''}`}>
              {plan.popular && <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs">🔥 Most Popular</div>}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="text-4xl font-black mt-4">{plan.price}<span className="text-base font-normal text-gray-500">{plan.name !== 'Enterprise' ? '/month' : ''}</span></p>
              <ul className="mt-6 space-y-3 flex-grow">
                {plan.features.map((f, idx) => <li key={idx} className="flex items-center gap-2"><i className="fas fa-check-circle text-green-500"></i>{f}</li>)}
              </ul>
              <button className="mt-8 w-full py-2 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}