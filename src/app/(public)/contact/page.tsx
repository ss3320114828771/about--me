// src/app/contact/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: 'https://facebook.com/hafizsajidsyed', color: 'from-blue-600 to-blue-400' },
    { name: 'WhatsApp', icon: '📱', url: 'https://wa.me/923084591993', color: 'from-green-600 to-green-400' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/hafizsajidsyed', color: 'from-blue-400 to-cyan-400' },
    { name: 'LinkedIn', icon: '🔗', url: 'https://linkedin.com/in/hafizsajidsyed', color: 'from-blue-700 to-blue-500' },
    { name: 'GitHub', icon: '💻', url: 'https://github.com/hafizsajidsyed', color: 'from-gray-800 to-gray-600' },
    { name: 'Vercel', icon: '▲', url: 'https://vercel.com/hafizsajidsyed', color: 'from-black to-gray-700' },
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 rgb-text">
          Contact Me
        </h1>
        <p className="text-white/70 text-center mb-16 max-w-2xl mx-auto">
          Have a project in mind? Let's discuss how I can help you build something amazing.
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="rgb-border rounded-2xl p-8 bg-black/40">
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none"
                required
              />
              
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none"
                required
              />
              
              <textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-white/10 rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none"
                required
              />
              
              <button
                type="submit"
                className="w-full py-4 rgb-border rounded-lg text-white font-semibold hover:scale-105 transition-transform"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Social Links */}
          <div className="space-y-6">
            <div className="rgb-border rounded-2xl p-8 bg-black/40">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Info</h2>
              
              <div className="space-y-4">
                <a href="tel:03084591993" className="flex items-center text-white/80 hover:text-white">
                  <span className="text-2xl mr-3">📞</span>
                  0308-4591993
                </a>
                <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="flex items-center text-white/80 hover:text-white">
                  <span className="text-2xl mr-3">✉️</span>
                  sajidsyedhafizsajidsyed@gmail.com
                </a>
                <div className="flex items-center text-white/80">
                  <span className="text-2xl mr-3">🌍</span>
                  Worldwide (Remote)
                </div>
              </div>
            </div>

            <div className="rgb-border rounded-2xl p-8 bg-black/40">
              <h2 className="text-2xl font-bold text-white mb-6">Social Links</h2>
              
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center group"
                  >
                    <div className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                      <span className="text-white text-2xl">{social.icon}</span>
                    </div>
                    <span className="text-white/80 text-sm">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}