import React from 'react'

export default function ClientAutomation() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">📊 Client Automation Dashboard</h2>
        <p className="text-gray-600 mb-8">Real‑time analytics for each client’s AI workflows</p>
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-1">
          <div className="bg-white rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div><p className="text-2xl font-bold text-indigo-600">87%</p><p className="text-sm">Cost Reduction</p></div>
              <div><p className="text-2xl font-bold text-indigo-600">24/7</p><p className="text-sm">Uptime SLA</p></div>
              <div><p className="text-2xl font-bold text-indigo-600">5x</p><p className="text-sm">Faster Throughput</p></div>
              <div><p className="text-2xl font-bold text-indigo-600">100+</p><p className="text-sm">Custom Connectors</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}