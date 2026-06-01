import React, { useState, useEffect } from 'react'

const STORAGE_KEY = 'ai-agency-live-stats'

export default function LiveStats() {
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : { automations: 12847, clients: 324, efficiency: 94 }
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => {
        const newStats = {
          automations: prev.automations + Math.floor(Math.random() * 12),
          clients: prev.clients + (Math.random() > 0.7 ? 1 : 0),
          efficiency: Math.min(99, prev.efficiency + (Math.random() > 0.8 ? 0.2 : -0.1))
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newStats))
        return newStats
      })
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">📈 Live Intelligence Counter</h2>
        <p className="text-gray-500 mb-10">real‑time • sync across sessions (localStorage)</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl shadow-md">
            <i className="fas fa-charging-station text-4xl text-indigo-600"></i>
            <div className="text-5xl font-black mt-3 font-mono">{stats.automations.toLocaleString()}</div>
            <p className="text-gray-600">Total Automations</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl shadow-md">
            <i className="fas fa-users text-4xl text-purple-600"></i>
            <div className="text-5xl font-black mt-3 font-mono">{stats.clients.toLocaleString()}</div>
            <p className="text-gray-600">Active Clients</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-md">
            <i className="fas fa-gauge-high text-4xl text-green-600"></i>
            <div className="text-5xl font-black mt-3 font-mono">{stats.efficiency.toFixed(1)}%</div>
            <p className="text-gray-600">AI Efficiency</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-8">*stats increment every 4s and persist locally</p>
      </div>
    </section>
  )
}