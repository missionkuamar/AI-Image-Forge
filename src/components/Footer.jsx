import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm">© 2026 NeuralFlow AI — Autonomous Agent Orchestration</p>
        <div className="flex justify-center gap-6 mt-4 text-xl">
          <i className="fab fa-twitter hover:text-white cursor-pointer"></i>
          <i className="fab fa-github hover:text-white cursor-pointer"></i>
          <i className="fab fa-linkedin hover:text-white cursor-pointer"></i>
        </div>
      </div>
    </footer>
  )
}