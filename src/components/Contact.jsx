// components/Contact.jsx
import React, { useState } from 'react';

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      localStorage.setItem('contactForm', JSON.stringify(formData));
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let's Connect</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/40 to-white/10 mx-auto rounded-full"></div>
          <p className="text-white/60 mt-4">Have a project? Reach out — glassmorphic ideas welcome.</p>
        </div>

        <div className="glass-card p-6 md:p-10 max-w-2xl mx-auto">
          {submitted && (
            <div className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-400/40 text-green-200 text-center backdrop-blur-sm animate-in fade-in">
              ✨ Message saved to local storage! I'll get back soon.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/80 text-sm mb-2">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-5 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 focus:ring-1 focus:ring-white/30 transition backdrop-blur-sm" placeholder="Alex Morgan" />
            </div>
            <div>
              <label className="block text-white/80 text-sm mb-2">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-5 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition" placeholder="hello@glassmorph.com" />
            </div>
            <div>
              <label className="block text-white/80 text-sm mb-2">Your Message</label>
              <textarea rows={4} name="message" value={formData.message} onChange={handleChange} required className="w-full px-5 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition resize-none" placeholder="Tell me about your project..."></textarea>
            </div>
            <button type="submit" className="w-full py-4 glass-card text-white font-semibold hover:scale-[1.02] transition-all duration-300 text-lg backdrop-blur-md">
              Send Message ✨
            </button>
          </form>
          <div className="mt-8 pt-6 text-center text-white/40 text-sm border-t border-white/10">
            <p>📱 +1 (555) 123-4567  |  📧 studio@glassmorph.com</p>
            <div className="flex justify-center gap-6 mt-4 text-white/60">
              <span className="cursor-pointer hover:text-white transition">🐦 Twitter</span>
              <span className="cursor-pointer hover:text-white transition">📷 Instagram</span>
              <span className="cursor-pointer hover:text-white transition">💼 LinkedIn</span>
              <span className="cursor-pointer hover:text-white transition">🐙 GitHub</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;