// src/components/home/FeaturedProjects.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Agentic AI System',
      description: 'Autonomous AI agent for business process automation using multi-agent coordination and reinforcement learning.',
      image: '/project1.jpg',
      category: 'AI',
      technologies: ['Python', 'TensorFlow', 'LangChain', 'CrewAI'],
      githubUrl: 'https://github.com/hafizsajidsyed/agentic-ai',
      liveUrl: 'https://agentic-ai.vercel.app',
      featured: true
    },
    {
      id: 2,
      title: 'AI E-Commerce Platform',
      description: 'Full-stack e-commerce solution with AI-powered product recommendations and personalized shopping experiences.',
      image: '/project2.jpg',
      category: 'Web',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'TensorFlow.js'],
      githubUrl: 'https://github.com/hafizsajidsyed/ecommerce-ai',
      liveUrl: 'https://ecommerce-ai.vercel.app',
      featured: true
    },
    {
      id: 3,
      title: 'Real-time Analytics Dashboard',
      description: 'Interactive dashboard with real-time data visualization and predictive analytics using WebSocket connections.',
      image: '/project3.jpg',
      category: 'Web',
      technologies: ['React', 'D3.js', 'WebSocket', 'Express'],
      githubUrl: 'https://github.com/hafizsajidsyed/analytics-dashboard',
      liveUrl: 'https://analytics-dashboard.vercel.app',
      featured: true
    },
    {
      id: 4,
      title: 'AI Chatbot Assistant',
      description: 'Intelligent customer service chatbot with NLP and context-aware responses for 24/7 automated support.',
      image: '/project4.jpg',
      category: 'AI',
      technologies: ['OpenAI', 'Express', 'Redis', 'Socket.io'],
      githubUrl: 'https://github.com/hafizsajidsyed/ai-chatbot',
      liveUrl: 'https://ai-chatbot.vercel.app',
      featured: false
    },
    {
      id: 5,
      title: 'Smart Task Manager',
      description: 'AI-powered task management app with priority prediction and automated scheduling.',
      image: '/project5.jpg',
      category: 'AI',
      technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow'],
      githubUrl: 'https://github.com/hafizsajidsyed/smart-tasks',
      liveUrl: 'https://smart-tasks.vercel.app',
      featured: false
    },
    {
      id: 6,
      title: 'Portfolio Generator',
      description: 'Automated portfolio website generator with AI content suggestions and customizable templates.',
      image: '/project6.jpg',
      category: 'Web',
      technologies: ['Next.js', 'TypeScript', 'Tailwind', 'OpenAI'],
      githubUrl: 'https://github.com/hafizsajidsyed/portfolio-gen',
      liveUrl: 'https://portfolio-gen.vercel.app',
      featured: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects', icon: '🔮' },
    { id: 'AI', label: 'AI Projects', icon: '🤖' },
    { id: 'Web', label: 'Web Development', icon: '💻' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects.filter(p => p.featured) 
    : projects.filter(p => p.category === activeFilter && p.featured);

  const categories = [...new Set(projects.map(p => p.category))];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg opacity-5"></div>
      
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="rgb-text">Featured</span>
            <span className="text-white"> Projects</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Exploring the intersection of AI and web development to create innovative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`group relative px-6 py-3 rounded-full transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'rgb-border text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span className="text-xl">{filter.icon}</span>
                <span className="font-semibold">{filter.label}</span>
              </span>
              {activeFilter === filter.id && (
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/20 to-blue-500/20 animate-pulse"></span>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Main Card */}
              <div className="relative rgb-border rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm h-full transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-r ${
                      project.category === 'AI' 
                        ? 'from-purple-600 to-pink-600' 
                        : 'from-blue-600 to-cyan-600'
                    }`} />
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rgb-border rounded-full bg-black/50 backdrop-blur-sm">
                    <span className="text-white text-sm">{project.category}</span>
                  </div>

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:rgb-text transition-all">
                    {project.title}
                  </h3>
                  <p className="text-white/70 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/80">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-4 py-2 rgb-border rounded-lg text-white text-sm hover:scale-105 transition-transform"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm hover:scale-105 transition-transform"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Hover Effect Overlay */}
                {hoveredId === project.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10 pointer-events-none animate-pulse"></div>
                )}
              </div>

              {/* Floating Elements on Hover */}
              {hoveredId === project.id && (
                <>
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-white text-xl">✨</span>
                  </div>
                  <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center animate-bounce delay-150">
                    <span className="text-white text-lg">⚡</span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: '50+', label: 'Projects Completed', icon: '🚀' },
            { value: '30+', label: 'Happy Clients', icon: '😊' },
            { value: '95%', label: 'Success Rate', icon: '📊' },
            { value: '24/7', label: 'Support', icon: '⚡' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold rgb-text">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="group inline-flex items-center px-8 py-4 rgb-border rounded-lg text-white font-semibold hover:scale-105 transition-transform relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              View All Projects
              <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></span>
          </Link>
        </div>

        {/* Technology Tags */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'TensorFlow', 'LangChain', 'MongoDB', 'Tailwind', 'Docker'].map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 rgb-border rounded-full text-white/80 text-sm hover:scale-110 hover:text-white transition-all cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom Decoration */}
        <div className="mt-12 h-1 w-24 mx-auto bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full"></div>
      </div>

      {/* Floating Navigation Dots */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 space-y-2 hidden lg:block">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rgb-border rounded-full animate-pulse"
            style={{ animationDelay: `${i * 0.5}s` }}
          ></div>
        ))}
      </div>
    </section>
  );
}