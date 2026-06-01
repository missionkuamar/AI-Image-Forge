import React from 'react'

const cards = [
  { title: 'Processed Tasks', value: '1.2M+', icon: 'fa-chart-line', color: 'from-blue-500 to-cyan-500' },
  { title: 'Active Agents', value: '347', icon: 'fa-robot', color: 'from-purple-500 to-pink-500' },
  { title: 'Avg Response', value: '0.8s', icon: 'fa-bolt', color: 'from-amber-500 to-orange-500' },
  { title: 'Uptime', value: '99.99%', icon: 'fa-cloud', color: 'from-emerald-500 to-teal-500' },
]

export default function FloatingCards() {
  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="relative group transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            style={{ animation: 'float 6s ease-in-out infinite', animationDelay: `${i * 0.2}s` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition`}></div>
            <div className="relative bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-lg">
              <i className={`fas ${card.icon} text-3xl text-transparent bg-clip-text bg-gradient-to-r ${card.color}`}></i>
              <h3 className="text-2xl font-bold mt-3">{card.value}</h3>
              <p className="text-gray-600 text-sm">{card.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}