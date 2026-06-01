import React from 'react'

const services = [
  { title: 'Intelligent Document Processing', icon: 'fa-file-alt', desc: 'OCR + LLM extraction' },
  { title: 'AI Chatbots & Voice', icon: 'fa-comment-dots', desc: '24/7 customer automation' },
  { title: 'Workflow Orchestration', icon: 'fa-diagram-project', desc: 'Zapier on steroids' },
]

export default function Services() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">🚀 Core Services</h2>
        <p className="text-center text-gray-500 mb-12">Enterprise‑grade AI automation for modern business</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100">
              <i className={`fas ${s.icon} text-4xl text-indigo-500 mb-4`}></i>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="text-gray-600 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}