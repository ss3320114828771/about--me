// src/app/about/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 rgb-text">
          About Me
        </h1>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Profile Image */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-2xl overflow-hidden rgb-border">
                <Image 
                  src="/sajid.jpeg" 
                  alt="Hafiz Sajid Syed"
                  width={320}
                  height={320}
                  className="object-cover"
                />
              </div>
            </div>
            
            {/* Bio */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Hafiz Sajid Syed
              </h2>
              <p className="text-xl rgb-text mb-4">
                Agentic AI Expert & Web Developer
              </p>
              <p className="text-white/90 mb-6">
                With over 8 years of experience in artificial intelligence and web development, 
                I specialize in creating autonomous AI systems and stunning digital experiences.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-white/80">
                  <span className="text-2xl mr-3">📞</span>
                  <a href="tel:03084591993" className="hover:text-white">
                    0308-4591993
                  </a>
                </div>
                <div className="flex items-center text-white/80">
                  <span className="text-2xl mr-3">✉️</span>
                  <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="hover:text-white">
                    sajidsyedhafizsajidsyed@gmail.com
                  </a>
                </div>
                <div className="flex items-center text-white/80">
                  <span className="text-2xl mr-3">🌍</span>
                  <span>Worldwide (Remote)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}