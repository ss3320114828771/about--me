// src/app/testimonials/page.tsx
'use client';

import Link from 'next/link';
import { testimonialsData } from '@/lib/data/testimonils';

export default function TestimonialsPage() {
  // Stats calculate karein
  const totalTestimonials = testimonialsData.length;
  const averageRating = '5.0';
  const totalProjects = '50+';
  const totalClients = '30+';

  // Function to show stars
  const renderStars = () => {
    return '★★★★★';
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header with padding for navbar */}
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          
          {/* Page Title */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
                Client
              </span>
              <span className="text-white"> Testimonials</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              What my clients say about working with me
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            <div className="text-center p-6 border border-gray-800 rounded-lg bg-gray-900/50">
              <div className="text-4xl mb-2 text-blue-500">📋</div>
              <div className="text-3xl font-bold text-blue-500">{totalTestimonials}</div>
              <div className="text-gray-400">Testimonials</div>
            </div>
            
            <div className="text-center p-6 border border-gray-800 rounded-lg bg-gray-900/50">
              <div className="text-4xl mb-2 text-blue-500">⭐</div>
              <div className="text-3xl font-bold text-blue-500">{averageRating}</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            
            <div className="text-center p-6 border border-gray-800 rounded-lg bg-gray-900/50">
              <div className="text-4xl mb-2 text-blue-500">🚀</div>
              <div className="text-3xl font-bold text-blue-500">{totalProjects}</div>
              <div className="text-gray-400">Projects</div>
            </div>
            
            <div className="text-center p-6 border border-gray-800 rounded-lg bg-gray-900/50">
              <div className="text-4xl mb-2 text-blue-500">👥</div>
              <div className="text-3xl font-bold text-blue-500">{totalClients}</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {testimonialsData.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="p-8 border border-gray-800 rounded-lg bg-gray-900/50 hover:border-blue-500/50 transition-all duration-300"
              >
                {/* Rating Stars */}
                <div className="text-yellow-500 text-2xl mb-4">
                  {renderStars()}
                </div>

                {/* Testimonial Content */}
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author Information */}
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-400">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-blue-400 text-sm bg-blue-900/50 px-3 py-1 rounded-full">
                      {testimonial.project}
                    </span>
                    <p className="text-gray-500 text-sm mt-2">{testimonial.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="text-center mt-16 p-12 border border-gray-800 rounded-lg bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <h3 className="text-3xl text-white font-bold mb-4">
              Ready to start your project?
            </h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Let's discuss how I can help you build amazing digital experiences with cutting-edge AI and web technologies.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
              >
                Contact Me
              </Link>
              
              <a
                href="https://wa.me/923084591993"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 rounded-lg text-white font-semibold hover:scale-105 transition-transform"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Quick Contact Info */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-gray-400">
              <a href="tel:03084591993" className="hover:text-white transition-colors">
                📞 0308-4591993
              </a>
              <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="hover:text-white transition-colors">
                ✉️ sajidsyedhafizsajidsyed@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}