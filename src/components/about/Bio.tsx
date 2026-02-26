// src/components/about/Bio.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface BioProps {
  name?: string;
  title?: string;
  description?: string;
  email?: string;
  phone?: string;
  location?: string;
  imageSrc?: string;
}

export default function Bio({
  name = "Hafiz Sajid Syed",
  title = "Agentic AI Expert & Web Developer",
  description = "With over 8 years of experience in artificial intelligence and web development, I specialize in creating autonomous AI systems and stunning digital experiences that push the boundaries of what's possible. My journey in tech has been driven by a passion for innovation and a commitment to excellence.",
  email = "sajidsyedhafizsajidsyed@gmail.com",
  phone = "0308-4591993",
  location = "Worldwide (Remote)",
  imageSrc = "/sajid.jpg"
}: BioProps) {

  const [isExpanded, setIsExpanded] = useState(false);

  const fullDescription = description;
  const shortDescription = description.length > 200 
    ? description.substring(0, 200) + '...' 
    : description;

  const achievements = [
    { year: '2024', achievement: 'Launched 5+ Agentic AI Systems' },
    { year: '2023', achievement: 'Completed 20+ Web Development Projects' },
    { year: '2022', achievement: 'AI Implementation Specialist Certification' },
    { year: '2021', achievement: 'Started AI Research & Development' },
  ];

  const interests = [
    { icon: '🤖', name: 'AI Research' },
    { icon: '📱', name: 'App Development' },
    { icon: '🎨', name: 'UI/UX Design' },
    { icon: '📚', name: 'Teaching' },
    { icon: '🌍', name: 'Travel' },
    { icon: '🎮', name: 'Gaming' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Main Bio Card */}
      <div className="rgb-border rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm mb-8">
        {/* Header with Gradient */}
        <div className="h-32 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 relative">
          <div className="absolute -bottom-16 left-8">
            <div className="relative w-32 h-32 rounded-full rgb-border overflow-hidden border-4 border-black">
              <Image
                src={imageSrc}
                alt={name}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-20 p-8">
          <div className="flex flex-wrap justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {name}
              </h1>
              <p className="text-xl rgb-text mb-2">{title}</p>
              <div className="flex items-center text-white/60">
                <span className="mr-4">📍 {location}</span>
                <span>⏳ Available for work</span>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-3 mt-4 md:mt-0">
              <Link
                href="/contact"
                className="px-6 py-2 rgb-border rounded-lg text-white hover:scale-105 transition-transform"
              >
                Contact Me
              </Link>
              <a
                href="/resume.pdf"
                download
                className="px-6 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-all"
              >
                📄 Resume
              </a>
            </div>
          </div>

          {/* Contact Info Strip */}
          <div className="flex flex-wrap gap-6 p-4 rgb-border rounded-lg mb-6">
            <a href={`tel:${phone}`} className="flex items-center text-white/80 hover:text-white">
              <span className="text-2xl mr-2">📞</span>
              {phone}
            </a>
            <a href={`mailto:${email}`} className="flex items-center text-white/80 hover:text-white">
              <span className="text-2xl mr-2">✉️</span>
              {email}
            </a>
            <div className="flex items-center text-white/80">
              <span className="text-2xl mr-2">🌍</span>
              {location}
            </div>
          </div>

          {/* Bio Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full mr-3"></span>
              About Me
            </h2>
            <div className="text-white/80 leading-relaxed">
              <p className="mb-4">
                {isExpanded ? fullDescription : shortDescription}
              </p>
              {description.length > 200 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="rgb-text font-semibold hover:underline"
                >
                  {isExpanded ? 'Show less' : 'Read more'}
                </button>
              )}
            </div>
          </div>

          {/* Key Achievements Timeline */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full mr-3"></span>
              Key Achievements
            </h2>
            <div className="space-y-4">
              {achievements.map((item, index) => (
                <div key={index} className="flex items-start group">
                  <div className="w-20 text-rgb-text font-bold">{item.year}</div>
                  <div className="flex-1 ml-4 p-3 rgb-border rounded-lg group-hover:scale-105 transition-transform">
                    <p className="text-white">{item.achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests/Hobbies */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-3"></span>
              Interests & Hobbies
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {interests.map((item, index) => (
                <div
                  key={index}
                  className="text-center p-3 rgb-border rounded-lg hover:scale-110 transition-transform"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-white/80 text-sm">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Work Philosophy */}
        <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-3 flex items-center">
            <span className="text-2xl mr-2">💭</span>
            Philosophy
          </h3>
          <p className="text-white/70">
            "Innovation is not just about technology, it's about solving real problems and making a difference."
          </p>
        </div>

        {/* Work Style */}
        <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-3 flex items-center">
            <span className="text-2xl mr-2">⚡</span>
            Work Style
          </h3>
          <ul className="text-white/70 space-y-2">
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Agile Methodology
            </li>
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Clean Code
            </li>
            <li className="flex items-center">
              <span className="text-green-400 mr-2">✓</span> Client-Focused
            </li>
          </ul>
        </div>

        {/* Languages */}
        <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-3 flex items-center">
            <span className="text-2xl mr-2">🗣️</span>
            Languages
          </h3>
          <ul className="space-y-2">
            <li className="flex justify-between text-white/70">
              <span>English</span>
              <span className="rgb-text">Fluent</span>
            </li>
            <li className="flex justify-between text-white/70">
              <span>Urdu</span>
              <span className="rgb-text">Native</span>
            </li>
            <li className="flex justify-between text-white/70">
              <span>Arabic</span>
              <span className="rgb-text">Basic</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quote Section */}
      <div className="mt-8 p-8 rgb-border rounded-lg bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10 text-center">
        <p className="text-xl text-white/90 italic mb-2">
          "Transforming ideas into intelligent solutions through code and creativity"
        </p>
        <p className="rgb-text font-semibold">- Hafiz Sajid Syed</p>
      </div>
    </div>
  );
}