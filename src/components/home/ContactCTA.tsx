// src/components/home/ContactCTA.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactCTA() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  const quickActions = [
    { icon: '📞', label: 'Call Now', action: 'tel:03084591993', color: 'from-green-600 to-green-400' },
    { icon: '✉️', label: 'Email Me', action: 'mailto:sajidsyedhafizsajidsyed@gmail.com', color: 'from-blue-600 to-blue-400' },
    { icon: '📱', label: 'WhatsApp', action: 'https://wa.me/923084591993', color: 'from-green-500 to-green-300' },
    { icon: '💬', label: 'Live Chat', action: '#', color: 'from-purple-600 to-pink-500' },
  ];

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: 'https://facebook.com/hafizsajidsyed', color: 'bg-blue-600', followers: '5.2K' },
    { icon: '📱', name: 'WhatsApp', url: 'https://wa.me/923084591993', color: 'bg-green-600', followers: '3.1K' },
    { icon: '🐦', name: 'Twitter', url: 'https://twitter.com/hafizsajidsyed', color: 'bg-blue-400', followers: '4.8K' },
    { icon: '🔗', name: 'LinkedIn', url: 'https://linkedin.com/in/hafizsajidsyed', color: 'bg-blue-700', followers: '7.3K' },
    { icon: '💻', name: 'GitHub', url: 'https://github.com/hafizsajidsyed', color: 'bg-gray-800', followers: '2.9K' },
    { icon: '▲', name: 'Vercel', url: 'https://vercel.com/hafizsajidsyed', color: 'bg-black', followers: '1.2K' },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const contactInfo = [
    { icon: '📞', value: '0308-4591993', link: 'tel:03084591993' },
    { icon: '✉️', value: 'sajidsyedhafizsajidsyed@gmail.com', link: 'mailto:sajidsyedhafizsajidsyed@gmail.com' },
    { icon: '⏰', value: 'Mon-Fri, 9AM-6PM', link: null },
    { icon: '🌍', value: 'Worldwide (Remote)', link: null },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg opacity-10"></div>
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main CTA Card */}
        <div className="max-w-5xl mx-auto rgb-border rounded-3xl overflow-hidden bg-black/40 backdrop-blur-md">
          {/* Header with Gradient */}
          <div className="h-2 bg-gradient-to-r from-red-500 via-green-500 to-blue-500"></div>
          
          <div className="p-8 md:p-12">
            {/* Title Section */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="rgb-text">Ready to Start</span>
                <span className="text-white"> Your Project?</span>
              </h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto">
                Let's discuss how I can help you build amazing digital experiences 
                with cutting-edge AI and web technologies.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {quickActions.map((action, index) => (
                <a
                  key={index}
                  href={action.action}
                  target={action.action.startsWith('http') ? '_blank' : undefined}
                  rel={action.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group relative"
                  onMouseEnter={() => setHoveredIcon(action.label)}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <div className={`p-6 rounded-xl bg-gradient-to-r ${action.color} bg-opacity-20 hover:scale-105 transition-all duration-300 text-center`}>
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                      {action.icon}
                    </div>
                    <div className="text-white font-semibold">{action.label}</div>
                    
                    {/* Ripple Effect */}
                    {hoveredIcon === action.label && (
                      <span className="absolute inset-0 rounded-xl animate-ping bg-white opacity-20"></span>
                    )}
                  </div>
                </a>
              ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Left Column - Contact Form */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Send a Quick Message</h3>
                
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 bg-white/5 border-2 border-transparent rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none"
                    />
                  </div>
                  
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border-2 border-transparent rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none"
                      required
                    />
                  </div>
                  
                  <div className="relative">
                    <textarea
                      placeholder="Your Message"
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border-2 border-transparent rgb-border rounded-lg text-white placeholder-white/50 focus:outline-none resize-none"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-4 rgb-border rounded-lg text-white font-semibold hover:scale-105 transition-transform relative overflow-hidden group"
                  >
                    <span className="relative z-10">Send Message ✈️</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-red-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  </button>
                </form>

                {subscribed && (
                  <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center animate-bounce">
                    ✓ Message sent successfully! I'll get back to you soon.
                  </div>
                )}
              </div>

              {/* Right Column - Contact Info */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4">Contact Information</h3>
                
                {/* Contact Details */}
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all group">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-blue-500 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                        <span className="text-white text-xl">{info.icon}</span>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">
                          {info.icon === '📞' ? 'Phone' : info.icon === '✉️' ? 'Email' : info.icon === '⏰' ? 'Working Hours' : 'Location'}
                        </p>
                        {info.link ? (
                          <a href={info.link} className="text-white font-semibold hover:rgb-text">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Availability Status */}
                <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="relative mr-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    </div>
                    <div>
                      <p className="text-green-400 font-semibold">Available for Work</p>
                      <p className="text-white/60 text-sm">Typically replies within 1 hour</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Section */}
            <div className="border-t border-white/10 pt-8">
              <h3 className="text-xl font-bold text-white text-center mb-6">Connect With Me</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-center"
                  >
                    <div className={`w-16 h-16 mx-auto rounded-full ${social.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform rgb-border`}>
                      <span className="text-white text-2xl">{social.icon}</span>
                    </div>
                    <p className="text-white/80 text-sm font-semibold">{social.name}</p>
                    <p className="text-white/50 text-xs">{social.followers}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 text-center">
              <p className="text-white/60 mb-4">Prefer email? Drop me a line directly</p>
              <a
                href="mailto:sajidsyedhafizsajidsyed@gmail.com"
                className="inline-flex items-center text-white bg-white/10 px-6 py-3 rounded-full hover:bg-white/20 transition-all"
              >
                <span className="text-2xl mr-2">✉️</span>
                sajidsyedhafizsajidsyed@gmail.com
                <span className="ml-2">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Floating Contact Options */}
        <div className="fixed bottom-8 right-8 z-50 hidden md:block">
          <div className="relative group">
            {/* Main FAB */}
            <div className="w-16 h-16 rgb-border rounded-full bg-gradient-to-r from-red-500 to-blue-500 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform animate-pulse">
              <span className="text-white text-2xl">💬</span>
            </div>

            {/* Floating Menu */}
            <div className="absolute bottom-20 right-0 space-y-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
              <a
                href="https://wa.me/923084591993"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-12 h-12 bg-green-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="text-white text-xl">📱</span>
              </a>
              <a
                href="tel:03084591993"
                className="block w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="text-white text-xl">📞</span>
              </a>
              <a
                href="mailto:sajidsyedhafizsajidsyed@gmail.com"
                className="block w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="text-white text-xl">✉️</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Contact Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-white/10 p-3 md:hidden z-50">
          <div className="flex justify-around">
            <a href="tel:03084591993" className="flex flex-col items-center">
              <span className="text-2xl">📞</span>
              <span className="text-white/80 text-xs">Call</span>
            </a>
            <a href="https://wa.me/923084591993" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center">
              <span className="text-2xl">📱</span>
              <span className="text-white/80 text-xs">WhatsApp</span>
            </a>
            <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="flex flex-col items-center">
              <span className="text-2xl">✉️</span>
              <span className="text-white/80 text-xs">Email</span>
            </a>
            <Link href="/contact" className="flex flex-col items-center">
              <span className="text-2xl">📋</span>
              <span className="text-white/80 text-xs">Contact</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}