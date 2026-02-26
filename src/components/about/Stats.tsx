// src/components/about/Stats.tsx
'use client';

import { useState, useEffect } from 'react';

interface StatsProps {
  projects?: number;
  clients?: number;
  experience?: number;
  countries?: number;
  articles?: number;
  awards?: number;
  showDetailed?: boolean;
}

export default function Stats({ 
  projects = 50,
  clients = 30,
  experience = 8,
  countries = 10,
  articles = 25,
  awards = 12,
  showDetailed = true
}: StatsProps) {

  const [animatedProjects, setAnimatedProjects] = useState(0);
  const [animatedClients, setAnimatedClients] = useState(0);
  const [animatedExperience, setAnimatedExperience] = useState(0);
  const [animatedCountries, setAnimatedCountries] = useState(0);
  const [animatedArticles, setAnimatedArticles] = useState(0);
  const [animatedAwards, setAnimatedAwards] = useState(0);
  const [activePeriod, setActivePeriod] = useState<'month' | 'quarter' | 'year'>('year');

  useEffect(() => {
    // Animate numbers on load
    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setAnimatedProjects(Math.floor(projects * progress));
      setAnimatedClients(Math.floor(clients * progress));
      setAnimatedExperience(Math.floor(experience * progress));
      setAnimatedCountries(Math.floor(countries * progress));
      setAnimatedArticles(Math.floor(articles * progress));
      setAnimatedAwards(Math.floor(awards * progress));

      if (step >= steps) {
        setAnimatedProjects(projects);
        setAnimatedClients(clients);
        setAnimatedExperience(experience);
        setAnimatedCountries(countries);
        setAnimatedArticles(articles);
        setAnimatedAwards(awards);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [projects, clients, experience, countries, articles, awards]);

  const mainStats = [
    {
      id: 1,
      label: 'Projects Completed',
      value: animatedProjects,
      icon: '🚀',
      suffix: '+',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/20',
      description: 'Successfully delivered projects'
    },
    {
      id: 2,
      label: 'Happy Clients',
      value: animatedClients,
      icon: '👥',
      suffix: '+',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/20',
      description: 'Satisfied clients worldwide'
    },
    {
      id: 3,
      label: 'Years Experience',
      value: animatedExperience,
      icon: '⏳',
      suffix: '+',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/20',
      description: 'Industry experience'
    },
    {
      id: 4,
      label: 'Countries Served',
      value: animatedCountries,
      icon: '🌍',
      suffix: '+',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/20',
      description: 'Global reach'
    }
  ];

  const detailedStats = [
    {
      id: 5,
      label: 'Articles Published',
      value: animatedArticles,
      icon: '📝',
      suffix: '+',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/20',
      trend: '+15%',
      trendUp: true
    },
    {
      id: 6,
      label: 'Awards Received',
      value: animatedAwards,
      icon: '🏆',
      suffix: '',
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-500/20',
      trend: '+3',
      trendUp: true
    },
    {
      id: 7,
      label: 'Lines of Code',
      value: 500000,
      icon: '💻',
      suffix: 'K+',
      color: 'from-teal-500 to-green-500',
      bgColor: 'bg-teal-500/20',
      format: (val: number) => (val / 1000).toFixed(0) + 'K'
    },
    {
      id: 8,
      label: 'GitHub Stars',
      value: 234,
      icon: '⭐',
      suffix: '',
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-500/20',
      trend: '+45',
      trendUp: true
    }
  ];

  const monthlyStats = [
    { month: 'Jan', projects: 4, clients: 3 },
    { month: 'Feb', projects: 6, clients: 4 },
    { month: 'Mar', projects: 8, clients: 5 },
    { month: 'Apr', projects: 7, clients: 4 },
    { month: 'May', projects: 9, clients: 6 },
    { month: 'Jun', projects: 11, clients: 7 },
  ];

  const achievementBadges = [
    { name: 'AI Specialist', icon: '🤖', color: 'from-blue-600 to-purple-600' },
    { name: 'Top Rated', icon: '⭐', color: 'from-yellow-500 to-orange-500' },
    { name: 'Fast Delivery', icon: '⚡', color: 'from-green-500 to-teal-500' },
    { name: '24/7 Support', icon: '🔄', color: 'from-red-500 to-pink-500' },
    { name: 'Quality Assured', icon: '✅', color: 'from-emerald-500 to-green-500' },
    { name: 'Innovation', icon: '💡', color: 'from-purple-500 to-indigo-500' },
  ];

  const maxProjectValue = Math.max(...monthlyStats.map(s => s.projects));

  return (
    <div className="space-y-8">
      {/* Period Selector */}
      <div className="flex justify-center space-x-2 p-1 rgb-border rounded-lg max-w-xs mx-auto">
        {(['month', 'quarter', 'year'] as const).map((period) => (
          <button
            key={period}
            onClick={() => setActivePeriod(period)}
            className={`flex-1 px-4 py-2 rounded-md capitalize transition-all ${
              activePeriod === period
                ? 'bg-gradient-to-r from-red-500 to-blue-500 text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {mainStats.map((stat) => (
          <div
            key={stat.id}
            className="group relative p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm hover:scale-105 transition-all duration-300"
          >
            {/* Background Icon */}
            <div className="absolute right-3 top-3 text-6xl opacity-10 group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>

            {/* Icon */}
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}>
              <span className="text-3xl">{stat.icon}</span>
            </div>

            {/* Value */}
            <div className="text-3xl md:text-4xl font-bold rgb-text mb-1">
              {stat.value}
              {stat.suffix}
            </div>

            {/* Label */}
            <div className="text-white/80 font-medium mb-2">{stat.label}</div>

            {/* Description Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-black/90 text-white/90 text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {stat.description}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Stats */}
      {showDetailed && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column - Achievement Badges */}
          <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full mr-3"></span>
              Achievement Badges
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {achievementBadges.map((badge, index) => (
                <div
                  key={index}
                  className="group relative text-center p-3 rgb-border rounded-lg hover:scale-105 transition-transform"
                >
                  <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-r ${badge.color} flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                    <span className="text-2xl">{badge.icon}</span>
                  </div>
                  <div className="text-white/80 text-sm">{badge.name}</div>
                  
                  {/* Hover Detail */}
                  <div className="absolute inset-0 bg-black/90 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white/90 text-xs">Earned 2024</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Detailed Stats Grid */}
          <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full mr-3"></span>
              Additional Metrics
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {detailedStats.map((stat) => (
                <div key={stat.id} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{stat.icon}</span>
                    {'trend' in stat && (
                      <span className={`text-xs ${stat.trendUp ? 'text-green-400' : 'text-red-400'}`}>
                        {stat.trend}
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-bold text-white">
                    {stat.format ? stat.format(stat.value) : stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Performance Chart */}
      <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <span className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-3"></span>
          Monthly Performance ({activePeriod === 'month' ? 'Last 6 Months' : activePeriod === 'quarter' ? 'Quarterly' : 'Yearly'})
        </h3>

        {/* Bar Chart */}
        <div className="space-y-4">
          {monthlyStats.map((stat, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-white/70">{stat.month}</span>
                <span className="text-white">
                  <span className="rgb-text mr-2">{stat.projects} projects</span>
                  <span className="text-white/50">|</span>
                  <span className="text-green-400 ml-2">{stat.clients} clients</span>
                </span>
              </div>
              <div className="flex gap-1 h-8">
                {/* Projects Bar */}
                <div className="flex-1">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-l-lg transition-all duration-500"
                    style={{ width: `${(stat.projects / maxProjectValue) * 100}%` }}
                  />
                </div>
                {/* Clients Bar */}
                <div className="flex-1">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-r-lg transition-all duration-500"
                    style={{ width: `${(stat.clients / maxProjectValue) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-2"></div>
            <span className="text-white/70">Projects</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-2"></div>
            <span className="text-white/70">Clients</span>
          </div>
        </div>
      </div>

      {/* Success Rate */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm text-center">
          <div className="text-4xl mb-2">⭐</div>
          <div className="text-2xl font-bold rgb-text">98%</div>
          <div className="text-white/70">Client Satisfaction</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3">
            <div className="w-[98%] h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
          </div>
        </div>

        <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm text-center">
          <div className="text-4xl mb-2">⏱️</div>
          <div className="text-2xl font-bold rgb-text">100%</div>
          <div className="text-white/70">On-time Delivery</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3">
            <div className="w-full h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
          </div>
        </div>

        <div className="p-6 rgb-border rounded-xl bg-black/40 backdrop-blur-sm text-center">
          <div className="text-4xl mb-2">🔄</div>
          <div className="text-2xl font-bold rgb-text">95%</div>
          <div className="text-white/70">Repeat Clients</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-3">
            <div className="w-[95%] h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Footer Stats Summary */}
      <div className="p-4 rgb-border rounded-lg bg-gradient-to-r from-red-500/10 via-green-500/10 to-blue-500/10">
        <div className="flex flex-wrap justify-between items-center text-sm">
          <div className="text-white/70">
            <span className="font-bold text-white mr-2">Total Impact:</span>
            {projects}+ projects delivered to {clients}+ clients across {countries}+ countries
          </div>
          <div className="rgb-text font-semibold">
            Last updated: {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}