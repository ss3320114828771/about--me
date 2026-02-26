// src/components/common/Navbar.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  if (!mounted) {
    return <div className="h-20 bg-black/50"></div>; // Placeholder
  }

  return (
    <nav className="fixed top-[72px] left-0 right-0 z-40 py-4 bg-black/50 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden rgb-border">
              <Image
                src="/sajid.jpeg"
                alt="Hafiz Sajid"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-lg font-bold rgb-text hidden md:block">
              Hafiz Sajid
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 rgb-border rounded-lg text-white font-medium hover:scale-105 transition-all"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rgb-border rounded-lg flex items-center justify-center"
          >
            <span className="text-white text-2xl">{isOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 p-4 rgb-border rounded-lg bg-black/90">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 rgb-border rounded-lg text-white text-center"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}