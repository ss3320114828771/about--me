// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: 'https://facebook.com/hafizsajidsyed', color: 'from-blue-600 to-blue-400' },
    { icon: '📱', name: 'WhatsApp', url: 'https://wa.me/923084591993', color: 'from-green-600 to-green-400' },
    { icon: '🐦', name: 'Twitter', url: 'https://twitter.com/hafizsajidsyed', color: 'from-blue-400 to-cyan-400' },
    { icon: '🔗', name: 'LinkedIn', url: 'https://linkedin.com/in/hafizsajidsyed', color: 'from-blue-700 to-blue-500' },
    { icon: '💻', name: 'GitHub', url: 'https://github.com/hafizsajidsyed', color: 'from-gray-800 to-gray-600' },
    { icon: '▲', name: 'Vercel', url: 'https://vercel.com/hafizsajidsyed', color: 'from-black to-gray-700' },
  ];

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Welcome Badge */}
              <div className="inline-block px-4 py-2 border-2 border-blue-500 rounded-full mb-6">
                <span className="text-white">👋 Welcome to my Portfolio</span>
              </div>

              {/* Name */}
              <h1 className="text-5xl md:text-7xl font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                  Hafiz Sajid
                </span>
                <span className="text-white"> Syed</span>
              </h1>
              
              {/* Title */}
              <p className="text-2xl md:text-3xl text-gray-300 mb-6">
                Agentic AI Expert & Web Developer
              </p>

              {/* Description */}
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                Creating intelligent, autonomous AI systems and stunning web experiences 
                that push the boundaries of what's possible.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <Link 
                  href="/projects" 
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
                >
                  View My Work
                </Link>
                
                <Link 
                  href="/contact" 
                  className="px-8 py-4 bg-gray-800 rounded-lg text-white font-semibold hover:bg-gray-700 transition-all"
                >
                  Let's Talk
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                  >
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center hover:scale-110 transition-all`}>
                      <span className="text-white text-2xl">{social.icon}</span>
                    </div>
                    <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-white bg-black/50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Content - Profile Image */}
            <div className="relative flex justify-center">
              <div className="relative w-80 h-80 md:w-96 md:h-96">
                {/* Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></div>
                
                {/* Image */}
                <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white/20 bg-gray-900">
                  <Image
                    src="/sajid.jpeg"
                    alt="Hafiz Sajid Syed"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '8+', label: 'Years Experience', icon: '⏳' },
              { value: '50+', label: 'Projects', icon: '🚀' },
              { value: '30+', label: 'Clients', icon: '👥' },
              { value: '24/7', label: 'Support', icon: '⚡' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 border border-gray-800 rounded-lg">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}