import React from 'react'

const steps = [
  { name: 'Data Ingestion', icon: 'fa-database', status: 'completed' },
  { name: 'AI Processing', icon: 'fa-brain', status: 'active' },
  { name: 'Action Execution', icon: 'fa-bolt', status: 'pending' },
  { name: 'Feedback Loop', icon: 'fa-sync', status: 'pending' },
]

export default function WorkflowTimeline() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">⚡ Automation Workflow</h2>
        <div className="relative flex flex-wrap justify-between items-center">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-300 -translate-y-1/2 hidden md:block"></div>
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center w-full md:w-1/4 mb-6 md:mb-0 z-10">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg transition-all ${
                step.status === 'completed' ? 'bg-green-500 text-white' : step.status === 'active' ? 'bg-blue-500 text-white animate-pulse' : 'bg-gray-300 text-gray-600'
              }`}>
                <i className={`fas ${step.icon}`}></i>
              </div>
              <p className="mt-3 font-semibold text-center">{step.name}</p>
              {step.status === 'active' && <span className="text-xs text-blue-600 mt-1">processing...</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}