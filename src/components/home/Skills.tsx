// src/components/home/Skills.tsx
'use client';

import { useState, useEffect } from 'react';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
  description: string;
}

interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [animatedSkills, setAnimatedSkills] = useState<{[key: string]: number}>({});
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillCategories: SkillCategory[] = [
    {
      name: 'Agentic AI',
      icon: '🤖',
      skills: [
        { name: 'Autonomous Agents', level: 95, color: 'from-red-500 to-yellow-500', icon: '⚡', description: 'Multi-agent systems and autonomous decision making' },
        { name: 'LangChain', level: 92, color: 'from-green-500 to-blue-500', icon: '🔗', description: 'LLM orchestration and chain development' },
        { name: 'CrewAI', level: 88, color: 'from-blue-500 to-purple-500', icon: '👥', description: 'Multi-agent collaboration frameworks' },
        { name: 'Reinforcement Learning', level: 85, color: 'from-purple-500 to-pink-500', icon: '🔄', description: 'Training agents through rewards' },
      ]
    },
    {
      name: 'Web Development',
      icon: '💻',
      skills: [
        { name: 'Next.js', level: 95, color: 'from-gray-700 to-gray-500', icon: '▲', description: 'React framework with SSR and SSG' },
        { name: 'React', level: 95, color: 'from-cyan-500 to-blue-500', icon: '⚛️', description: 'UI library for building interfaces' },
        { name: 'TypeScript', level: 92, color: 'from-blue-600 to-blue-400', icon: '📘', description: 'Typed JavaScript superset' },
        { name: 'Node.js', level: 90, color: 'from-green-700 to-green-500', icon: '🟢', description: 'JavaScript runtime environment' },
        { name: 'TailwindCSS', level: 95, color: 'from-cyan-400 to-blue-400', icon: '🎨', description: 'Utility-first CSS framework' },
      ]
    },
    {
      name: 'Machine Learning',
      icon: '🧠',
      skills: [
        { name: 'TensorFlow', level: 88, color: 'from-orange-600 to-yellow-500', icon: '🔷', description: 'Deep learning framework' },
        { name: 'PyTorch', level: 85, color: 'from-red-600 to-orange-500', icon: '🔥', description: 'Dynamic neural networks' },
        { name: 'Scikit-learn', level: 87, color: 'from-blue-500 to-cyan-400', icon: '📊', description: 'Classic ML algorithms' },
        { name: 'Computer Vision', level: 82, color: 'from-purple-600 to-pink-500', icon: '👁️', description: 'Image recognition and processing' },
        { name: 'NLP', level: 89, color: 'from-green-600 to-emerald-400', icon: '📝', description: 'Natural language processing' },
      ]
    },
    {
      name: 'Tools & DevOps',
      icon: '🛠️',
      skills: [
        { name: 'Docker', level: 85, color: 'from-blue-600 to-cyan-500', icon: '🐳', description: 'Containerization platform' },
        { name: 'Kubernetes', level: 80, color: 'from-blue-700 to-indigo-600', icon: '☸️', description: 'Container orchestration' },
        { name: 'AWS', level: 83, color: 'from-yellow-600 to-orange-500', icon: '☁️', description: 'Cloud computing services' },
        { name: 'Git', level: 95, color: 'from-orange-600 to-red-500', icon: '📦', description: 'Version control system' },
        { name: 'MongoDB', level: 88, color: 'from-green-600 to-emerald-500', icon: '🍃', description: 'NoSQL database' },
      ]
    }
  ];

  // Flatten all skills for "all" view
  const allSkills = skillCategories.flatMap(cat => cat.skills);

  // Get displayed skills based on active category
  const displayedSkills = activeCategory === 'all' 
    ? allSkills 
    : skillCategories.find(cat => cat.name === activeCategory)?.skills || [];

  // Animate skill levels on mount
  useEffect(() => {
    const initialAnimated: {[key: string]: number} = {};
    allSkills.forEach(skill => {
      initialAnimated[skill.name] = 0;
    });
    setAnimatedSkills(initialAnimated);

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      const newAnimated: {[key: string]: number} = {};
      allSkills.forEach(skill => {
        newAnimated[skill.name] = Math.floor(skill.level * progress);
      });
      
      setAnimatedSkills(newAnimated);

      if (step >= steps) {
        const finalAnimated: {[key: string]: number} = {};
        allSkills.forEach(skill => {
          finalAnimated[skill.name] = skill.level;
        });
        setAnimatedSkills(finalAnimated);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Category icons and colors
  const categoryColors = {
    'Agentic AI': 'from-red-500 to-purple-500',
    'Web Development': 'from-blue-500 to-cyan-500',
    'Machine Learning': 'from-green-500 to-emerald-500',
    'Tools & DevOps': 'from-orange-500 to-yellow-500',
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full mix-blend-screen filter blur-3xl animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${300 + Math.random() * 200}px`,
                height: `${300 + Math.random() * 200}px`,
                background: `linear-gradient(${Math.random() * 360}deg, #ff0000, #00ff00, #0000ff)`,
                opacity: 0.1,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="rgb-text">Technical</span>
            <span className="text-white"> Expertise</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Specialized in cutting-edge technologies across AI, web development, and cloud computing
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`group relative px-6 py-3 rounded-full transition-all duration-300 ${
              activeCategory === 'all'
                ? 'rgb-border text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span className="text-xl">🔮</span>
              <span className="font-semibold">All Skills</span>
            </span>
          </button>

          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`group relative px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category.name
                  ? 'rgb-border text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span className="text-xl">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
              </span>
              {activeCategory === category.name && (
                <span className={`absolute inset-0 rounded-full bg-gradient-to-r ${categoryColors[category.name as keyof typeof categoryColors]}/20 animate-pulse`}></span>
              )}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {displayedSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative"
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {/* Skill Card */}
              <div className="relative p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${skill.color} flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                      <span className="text-white text-2xl">{skill.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                      <p className="text-white/50 text-sm">{skill.description}</p>
                    </div>
                  </div>
                  <span className="text-3xl font-bold rgb-text">
                    {animatedSkills[skill.name] || 0}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-4 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    style={{ width: `${animatedSkills[skill.name] || 0}%` }}
                  >
                    {/* Animated Shine Effect */}
                    <div className="absolute top-0 right-0 w-20 h-full bg-white/20 transform -skew-x-30 animate-shine"></div>
                  </div>
                </div>

                {/* Skill Tags */}
                <div className="mt-4 flex gap-2">
                  <span className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/60">
                    Expert
                  </span>
                  <span className="px-2 py-1 text-xs bg-white/10 rounded-full text-white/60">
                    Production Ready
                  </span>
                </div>

                {/* Hover Detail Overlay */}
                {hoveredSkill === skill.name && (
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500/20 via-green-500/20 to-blue-500/20 rounded-xl blur-sm animate-pulse pointer-events-none"></div>
                )}
              </div>

              {/* Floating Animation on Hover */}
              {hoveredSkill === skill.name && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-white text-sm">✨</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-4 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
            <div className="text-3xl mb-2">🚀</div>
            <div className="text-2xl font-bold rgb-text">{skillCategories.length}</div>
            <div className="text-white/60">Core Domains</div>
          </div>
          <div className="text-center p-4 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl font-bold rgb-text">{allSkills.length}</div>
            <div className="text-white/60">Technologies</div>
          </div>
          <div className="text-center p-4 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold rgb-text">8+</div>
            <div className="text-white/60">Years Exp</div>
          </div>
          <div className="text-center p-4 rgb-border rounded-lg bg-black/40 backdrop-blur-sm">
            <div className="text-3xl mb-2">💡</div>
            <div className="text-2xl font-bold rgb-text">50+</div>
            <div className="text-white/60">Projects</div>
          </div>
        </div>

        {/* Skill Cloud / Tags */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-bold text-white mb-6">Technology Stack</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'TensorFlow', 'PyTorch', 'LangChain', 'Docker', 'Kubernetes', 'AWS', 'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL', 'REST API', 'Tailwind', 'Figma', 'Jest', 'Git'].map((tech, index) => (
              <span
                key={index}
                className="group relative px-4 py-2 rgb-border rounded-full text-white/80 text-sm hover:scale-110 hover:text-white transition-all cursor-default"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'pulse 2s ease-in-out infinite'
                }}
              >
                {tech}
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {Math.floor(70 + Math.random() * 25)}% proficiency
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Learning Path */}
        <div className="mt-16 p-8 rgb-border rounded-xl bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10">
          <h3 className="text-2xl font-bold text-white text-center mb-4">Continuous Learning</h3>
          <p className="text-white/70 text-center max-w-2xl mx-auto">
            Currently exploring: Multi-modal AI, Edge Computing, WebAssembly, and Advanced Agentic Systems
          </p>
          <div className="flex justify-center gap-4 mt-6">
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80">🤖 AutoGPT</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80">⚡ WebAssembly</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-white/80">🌐 Edge AI</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes shine {
          from {
            transform: translateX(-100%) skewX(-30deg);
          }
          to {
            transform: translateX(200%) skewX(-30deg);
          }
        }
        .animate-shine {
          animation: shine 2s infinite;
        }
      `}</style>
    </section>
  );
}