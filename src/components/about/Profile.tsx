// src/components/about/Profile.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface ProfileProps {
  name?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  imageSrc?: string;
  coverImageSrc?: string;
}

export default function Profile({ 
  name = "Hafiz Sajid Syed",
  title = "Agentic AI Expert & Web Developer",
  email = "sajidsyedhafizsajidsyed@gmail.com",
  phone = "0308-4591993",
  location = "Worldwide (Remote)",
  imageSrc = "/sajid.jpg",
  coverImageSrc = "/cover.jpg"
}: ProfileProps) {

  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'stats' | 'contact'>('about');

  const stats = [
    { label: 'Projects', value: '50+', icon: '🚀', color: 'from-blue-500 to-cyan-500' },
    { label: 'Clients', value: '30+', icon: '👥', color: 'from-green-500 to-emerald-500' },
    { label: 'Experience', value: '8+', icon: '⏳', color: 'from-purple-500 to-pink-500' },
    { label: 'Countries', value: '10+', icon: '🌍', color: 'from-yellow-500 to-orange-500' },
  ];

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: 'https://facebook.com/hafizsajidsyed', color: 'bg-blue-600', followers: '5.2K' },
    { icon: '📱', name: 'WhatsApp', url: 'https://wa.me/923084591993', color: 'bg-green-600', followers: '3.1K' },
    { icon: '🐦', name: 'Twitter', url: 'https://twitter.com/hafizsajidsyed', color: 'bg-blue-400', followers: '4.8K' },
    { icon: '🔗', name: 'LinkedIn', url: 'https://linkedin.com/in/hafizsajidsyed', color: 'bg-blue-700', followers: '7.3K' },
    { icon: '💻', name: 'GitHub', url: 'https://github.com/hafizsajidsyed', color: 'bg-gray-800', followers: '2.9K' },
    { icon: '▲', name: 'Vercel', url: 'https://vercel.com/hafizsajidsyed', color: 'bg-black', followers: '1.2K' },
  ];

  const recentActivity = [
    { action: 'Launched new AI project', time: '2 hours ago', icon: '🤖' },
    { action: 'Published blog post', time: '1 day ago', icon: '📝' },
    { action: 'Started new client project', time: '3 days ago', icon: '🚀' },
    { action: 'Updated portfolio', time: '1 week ago', icon: '✨' },
  ];

  const skills = [
    { name: 'Agentic AI', level: 95, color: 'from-red-500 to-yellow-500' },
    { name: 'Web Development', level: 95, color: 'from-green-500 to-blue-500' },
    { name: 'Machine Learning', level: 90, color: 'from-blue-500 to-purple-500' },
    { name: 'UI/UX Design', level: 85, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Cover Photo with Profile Overlay */}
      <div className="relative mb-20">
        {/* Cover Image */}
        <div className="h-64 md:h-80 rounded-t-2xl overflow-hidden rgb-border">
          {coverImageSrc ? (
            <Image
              src={coverImageSrc}
              alt="Profile Cover"
              width={1200}
              height={400}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500" />
          )}
        </div>

        {/* Profile Image */}
        <div className="absolute -bottom-16 left-8 md:left-12">
          <div className="relative w-32 h-32 md:w-40 md:h-40">
            {/* Animated Border */}
            <div className="absolute inset-0 rgb-border rounded-full animate-pulse"></div>
            
            {/* Image */}
            <div className="absolute inset-1 rounded-full overflow-hidden border-4 border-black">
              <Image
                src={imageSrc}
                alt={name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Status Indicator */}
            <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
          </div>
        </div>

        {/* Follow Button */}
        <div className="absolute bottom-4 right-8">
          <button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
              isFollowing 
                ? 'bg-white/20 text-white hover:bg-white/30' 
                : 'rgb-border text-white hover:scale-105'
            }`}
          >
            {isFollowing ? '✓ Following' : '+ Follow'}
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 md:px-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {name}
            </h1>
            <p className="text-xl rgb-text mb-2">{title}</p>
            <div className="flex items-center text-white/60 space-x-4">
              <span className="flex items-center">
                <span className="text-2xl mr-1">📍</span> {location}
              </span>
              <span className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Available for work
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-3 mt-4 md:mt-0">
            <Link
              href="/contact"
              className="px-6 py-2 rgb-border rounded-lg text-white hover:scale-105 transition-transform"
            >
              📧 Contact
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

        {/* Contact Info Pills */}
        <div className="flex flex-wrap gap-3 mb-6">
          <a href={`tel:${phone}`} className="flex items-center px-4 py-2 bg-white/5 rounded-full text-white/80 hover:bg-white/10 transition-all">
            <span className="mr-2">📞</span>
            {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center px-4 py-2 bg-white/5 rounded-full text-white/80 hover:bg-white/10 transition-all">
            <span className="mr-2">✉️</span>
            {email}
          </a>
          <div className="flex items-center px-4 py-2 bg-white/5 rounded-full text-white/80">
            <span className="mr-2">🌍</span>
            {location}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="px-4 md:px-8 mb-6 border-b border-white/10">
        <div className="flex space-x-8">
          {[
            { id: 'about', label: 'About', icon: '👤' },
            { id: 'stats', label: 'Statistics', icon: '📊' },
            { id: 'contact', label: 'Contact', icon: '📞' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-1 font-medium transition-all relative ${
                activeTab === tab.id 
                  ? 'rgb-text' 
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-blue-500"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 md:px-8">
        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full mr-3"></span>
                  About Me
                </h3>
                <p className="text-white/80 leading-relaxed">
                  With over 8 years of experience in artificial intelligence and web development, 
                  I specialize in creating autonomous AI systems and stunning digital experiences 
                  that push the boundaries of what's possible. My journey in tech has been driven 
                  by a passion for innovation and a commitment to excellence.
                </p>
              </div>

              {/* Skills */}
              <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full mr-3"></span>
                  Core Skills
                </h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-white">{skill.name}</span>
                        <span className="rgb-text">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <p className="text-white">{item.action}</p>
                        <p className="text-white/50 text-sm">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4">Languages</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-white/80 mb-1">
                      <span>English</span>
                      <span className="rgb-text">Fluent</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-11/12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-white/80 mb-1">
                      <span>Urdu</span>
                      <span className="rgb-text">Native</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-white/80 mb-1">
                      <span>Arabic</span>
                      <span className="rgb-text">Basic</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-6/12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm text-center hover:scale-105 transition-transform">
                  <div className={`text-4xl mb-2 inline-block p-3 rounded-full bg-gradient-to-r ${stat.color}`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold rgb-text mb-1">{stat.value}</div>
                  <div className="text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Social Stats */}
            <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4">Social Media Following</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-3 rounded-lg hover:scale-105 transition-transform group"
                  >
                    <div className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center mr-3`}>
                      <span className="text-white">{social.icon}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{social.name}</p>
                      <p className="text-white/60 text-sm">{social.followers} followers</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === 'contact' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Methods */}
            <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <a href={`tel:${phone}`} className="flex items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-green-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white text-2xl">📞</span>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Phone</p>
                    <p className="text-white font-semibold">{phone}</p>
                  </div>
                </a>
                
                <a href={`mailto:${email}`} className="flex items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white text-2xl">✉️</span>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Email</p>
                    <p className="text-white font-semibold break-all">{email}</p>
                  </div>
                </a>
                
                <div className="flex items-center p-4 bg-white/5 rounded-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-400 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white text-2xl">🌍</span>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Location</p>
                    <p className="text-white font-semibold">{location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="p-6 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4">Working Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <span className="text-white">Monday - Friday</span>
                  <span className="rgb-text">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <span className="text-white">Saturday</span>
                  <span className="rgb-text">10:00 - 16:00</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <span className="text-white">Sunday</span>
                  <span className="text-white/50">Closed</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-green-400 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Available for freelance work
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Quote */}
      <div className="mt-8 px-4 md:px-8">
        <div className="p-6 rgb-border rounded-lg bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10 text-center">
          <p className="text-lg text-white/90 italic">
            "Building the future with code, one intelligent system at a time"
          </p>
        </div>
      </div>
    </div>
  );
}