// src/app/projects/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

export default function ProjectsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Agentic AI System',
      description: 'Autonomous AI agent for business automation',
      image: '/p2.jpeg',
      technologies: ['Python', 'TensorFlow', 'LangChain'],
      githubUrl: 'https://github.com/hafizsajidsyed/agentic-ai',
      liveUrl: 'https://agentic-ai.vercel.app'
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce with AI recommendations',
      image: '/p3.jpeg',
      technologies: ['Next.js', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/hafizsajidsyed/ecommerce',
      liveUrl: 'https://ecommerce-ai.vercel.app'
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Real-time analytics with visualizations',
      image: '/p4.jpeg',
      technologies: ['React', 'D3.js', 'WebSocket'],
      githubUrl: 'https://github.com/hafizsajidsyed/analytics',
      liveUrl: 'https://analytics.vercel.app'
    }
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
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 rgb-text">
          My Projects
        </h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div key={project.id} className="rgb-border rounded-xl overflow-hidden bg-black/40 hover:scale-105 transition-all">
              <div className="relative h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-white/70 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/80">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 rgb-border rounded-lg text-white text-sm"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-sm"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}