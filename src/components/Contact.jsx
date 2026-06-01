// src/components/Contact.jsx
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            // CONTACT MATRIX
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-12">ESTABLISH SECURE CHANNEL</p>
        
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group">
              <label className="block text-cyan-400 mb-2 font-mono">USERNAME</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                required
              />
            </div>
            
            <div className="group">
              <label className="block text-cyan-400 mb-2 font-mono">NEURAL LINK</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                required
              />
            </div>
            
            <div className="group">
              <label className="block text-cyan-400 mb-2 font-mono">ENCRYPTED MESSAGE</label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              TRANSMIT
            </button>
          </form>
          
          {submitted && (
            <div className="mt-6 p-4 rounded-lg bg-green-500/20 border border-green-500 text-green-400 text-center">
              MESSAGE TRANSMITTED SUCCESSFULLY!
            </div>
          )}
          
          <div className="mt-12 flex justify-center space-x-6">
            {['GitHub', 'Twitter', 'LinkedIn', 'Discord'].map((social) => (
              <a key={social} href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300 text-sm font-mono">
                [{social}]
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;