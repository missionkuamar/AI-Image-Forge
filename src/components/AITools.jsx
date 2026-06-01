import React from 'react'

const tools = ['GPT‑4 Turbo', 'Claude 3', 'Midjourney API', 'Whisper STT', 'LangChain', 'AutoGPT']

export default function AITools() {
  return (
    <section className="py-16 px-4 bg-slate-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">🧠 AI Tools Integration</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {tools.map((tool, idx) => (
            <span key={idx} className="px-5 py-2 bg-white rounded-full shadow-sm text-gray-800 font-medium border hover:scale-105 transition">{tool}</span>
          ))}
        </div>
      </div>
    </section>
  )
}