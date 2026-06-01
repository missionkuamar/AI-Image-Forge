import React from 'react'

export default function AnimatedNodes() {
  return (
    <section className="py-16 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">🔗 Neural Mesh • Animated Connections</h2>
        <div className="relative h-80 bg-black/30 rounded-2xl overflow-hidden border border-cyan-500/30 shadow-2xl">
          <svg className="w-full h-full">
            {/* Animated connecting lines */}
            <line x1="20%" y1="30%" x2="50%" y2="60%" stroke="#00e0ff" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
            <line x1="50%" y1="60%" x2="80%" y2="40%" stroke="#c084fc" strokeWidth="2" strokeDasharray="4 6" className="animate-pulse" />
            <line x1="80%" y1="40%" x2="30%" y2="70%" stroke="#f97316" strokeWidth="2" strokeDasharray="3 7" />
            <line x1="30%" y1="70%" x2="70%" y2="20%" stroke="#34d399" strokeWidth="2" className="animate-pulse-slow" />
            {/* Animated Nodes */}
            <circle cx="20%" cy="30%" r="12" fill="#0ea5e9" className="animate-node-pulse" />
            <circle cx="50%" cy="60%" r="14" fill="#8b5cf6" className="animate-node-pulse" style={{ animationDelay: '0.5s' }} />
            <circle cx="80%" cy="40%" r="10" fill="#f43f5e" className="animate-node-pulse" style={{ animationDelay: '1s' }} />
            <circle cx="30%" cy="70%" r="9" fill="#f97316" className="animate-node-pulse" style={{ animationDelay: '0.3s' }} />
            <circle cx="70%" cy="20%" r="11" fill="#10b981" className="animate-node-pulse" style={{ animationDelay: '0.8s' }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-black/60 backdrop-blur px-5 py-2 rounded-full text-sm border border-white/30">
              🤖 autonomous agents • real‑time sync
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}