import React from 'react'

export default function Dashboard() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-800 to-gray-900 text-white py-20 px-4 md:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-[80px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-[100px] animate-pulse-slow"></div>
      </div>
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-300">
          NeuralFlow AI
        </h1>
        <p className="text-xl md:text-2xl mt-6 text-gray-200 max-w-3xl mx-auto">
          Autonomous agents • Hyper automation • Real‑time intelligence
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="px-8 py-3 bg-white text-purple-700 rounded-full font-semibold shadow-lg hover:shadow-2xl transition transform hover:scale-105">
            Start Automation
          </button>
          <button className="px-8 py-3 border border-white/30 rounded-full backdrop-blur-sm hover:bg-white/10 transition">
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  )
}