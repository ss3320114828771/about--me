'use client';

import Image from 'next/image';
import Link from 'next/link';
import SocialLinks from '@/components/common/SocialLinks';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="rgb-text">Hafiz Sajid Syed</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4">
              Agentic AI Expert & Web Developer
            </p>
            <p className="text-white/70 mb-8">
              Creating intelligent, autonomous AI systems and stunning web experiences
            </p>
            
            <div className="mb-8 flex justify-center md:justify-start">
              <SocialLinks />
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link href="/projects" className="px-8 py-3 rgb-border rounded-lg text-white font-semibold hover:scale-105">
                View Projects
              </Link>
              <Link href="/contact" className="px-8 py-3 bg-white/10 rounded-lg text-white font-semibold hover:bg-white/20">
                Contact Me
              </Link>
            </div>
          </div>
          
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rgb-border rounded-full" />
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white/20">
                <Image
                  src="/sajid.jpg"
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
  );
}