// src/lib/data/skills.ts

export interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
  description: string;
  yearsOfExperience?: number;
  projects?: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    icon: '🤖',
    color: 'from-purple-600 to-pink-600',
    description: 'Building autonomous AI agents and multi-agent systems',
    skills: [
      { 
        name: 'Autonomous Agents', 
        level: 95, 
        color: 'from-red-500 to-yellow-500', 
        icon: '⚡', 
        description: 'Design and development of autonomous AI agents capable of complex decision-making',
        yearsOfExperience: 4,
        projects: 12
      },
      { 
        name: 'Multi-Agent Systems', 
        level: 90, 
        color: 'from-orange-500 to-red-500', 
        icon: '👥', 
        description: 'Coordinating multiple AI agents to solve complex problems collaboratively',
        yearsOfExperience: 3,
        projects: 8
      },
      { 
        name: 'LangChain', 
        level: 92, 
        color: 'from-green-500 to-blue-500', 
        icon: '🔗', 
        description: 'Orchestrating LLM chains and building complex AI workflows',
        yearsOfExperience: 2,
        projects: 15
      },
      { 
        name: 'CrewAI', 
        level: 88, 
        color: 'from-blue-500 to-purple-500', 
        icon: '👥', 
        description: 'Building role-playing autonomous AI agent teams',
        yearsOfExperience: 1.5,
        projects: 6
      },
      { 
        name: 'AutoGPT', 
        level: 85, 
        color: 'from-purple-500 to-pink-500', 
        icon: '🔄', 
        description: 'Implementing autonomous GPT agents for task automation',
        yearsOfExperience: 1.5,
        projects: 5
      },
      { 
        name: 'Reinforcement Learning', 
        level: 82, 
        color: 'from-yellow-500 to-orange-500', 
        icon: '🎯', 
        description: 'Training agents through reward-based learning',
        yearsOfExperience: 3,
        projects: 7
      }
    ]
  },
  {
    id: 'web-development',
    name: 'Web Development',
    icon: '💻',
    color: 'from-blue-600 to-cyan-600',
    description: 'Creating modern, responsive web applications',
    skills: [
      { 
        name: 'Next.js', 
        level: 95, 
        color: 'from-gray-700 to-gray-500', 
        icon: '▲', 
        description: 'React framework with SSR, SSG, and API routes',
        yearsOfExperience: 3,
        projects: 25
      },
      { 
        name: 'React', 
        level: 95, 
        color: 'from-cyan-500 to-blue-500', 
        icon: '⚛️', 
        description: 'Building interactive UIs with component-based architecture',
        yearsOfExperience: 5,
        projects: 35
      },
      { 
        name: 'TypeScript', 
        level: 92, 
        color: 'from-blue-600 to-blue-400', 
        icon: '📘', 
        description: 'Type-safe JavaScript development',
        yearsOfExperience: 4,
        projects: 30
      },
      { 
        name: 'Node.js', 
        level: 90, 
        color: 'from-green-700 to-green-500', 
        icon: '🟢', 
        description: 'Server-side JavaScript runtime',
        yearsOfExperience: 5,
        projects: 28
      },
      { 
        name: 'TailwindCSS', 
        level: 95, 
        color: 'from-cyan-400 to-blue-400', 
        icon: '🎨', 
        description: 'Utility-first CSS framework',
        yearsOfExperience: 3,
        projects: 32
      },
      { 
        name: 'Express.js', 
        level: 88, 
        color: 'from-gray-600 to-gray-400', 
        icon: '🚂', 
        description: 'Fast, unopinionated web framework',
        yearsOfExperience: 4,
        projects: 20
      }
    ]
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    icon: '🧠',
    color: 'from-green-600 to-emerald-600',
    description: 'Implementing ML models and algorithms',
    skills: [
      { 
        name: 'TensorFlow', 
        level: 88, 
        color: 'from-orange-600 to-yellow-500', 
        icon: '🔷', 
        description: 'Deep learning framework for production',
        yearsOfExperience: 4,
        projects: 15
      },
      { 
        name: 'PyTorch', 
        level: 85, 
        color: 'from-red-600 to-orange-500', 
        icon: '🔥', 
        description: 'Dynamic neural networks',
        yearsOfExperience: 3,
        projects: 12
      },
      { 
        name: 'Scikit-learn', 
        level: 87, 
        color: 'from-blue-500 to-cyan-400', 
        icon: '📊', 
        description: 'Classical ML algorithms',
        yearsOfExperience: 4,
        projects: 18
      },
      { 
        name: 'Computer Vision', 
        level: 82, 
        color: 'from-purple-600 to-pink-500', 
        icon: '👁️', 
        description: 'Image recognition and processing',
        yearsOfExperience: 3,
        projects: 10
      },
      { 
        name: 'NLP', 
        level: 89, 
        color: 'from-green-600 to-emerald-400', 
        icon: '📝', 
        description: 'Natural language processing',
        yearsOfExperience: 4,
        projects: 16
      },
      { 
        name: 'Hugging Face', 
        level: 86, 
        color: 'from-yellow-500 to-orange-500', 
        icon: '🤗', 
        description: 'State-of-the-art NLP models',
        yearsOfExperience: 2,
        projects: 9
      }
    ]
  },
  {
    id: 'tools-devops',
    name: 'Tools & DevOps',
    icon: '🛠️',
    color: 'from-orange-600 to-yellow-600',
    description: 'Development tools and infrastructure',
    skills: [
      { 
        name: 'Docker', 
        level: 85, 
        color: 'from-blue-600 to-cyan-500', 
        icon: '🐳', 
        description: 'Containerization platform',
        yearsOfExperience: 3,
        projects: 20
      },
      { 
        name: 'Kubernetes', 
        level: 80, 
        color: 'from-blue-700 to-indigo-600', 
        icon: '☸️', 
        description: 'Container orchestration',
        yearsOfExperience: 2,
        projects: 8
      },
      { 
        name: 'AWS', 
        level: 83, 
        color: 'from-yellow-600 to-orange-500', 
        icon: '☁️', 
        description: 'Cloud computing services',
        yearsOfExperience: 3,
        projects: 15
      },
      { 
        name: 'Git', 
        level: 95, 
        color: 'from-orange-600 to-red-500', 
        icon: '📦', 
        description: 'Version control system',
        yearsOfExperience: 6,
        projects: 50
      },
      { 
        name: 'MongoDB', 
        level: 88, 
        color: 'from-green-600 to-emerald-500', 
        icon: '🍃', 
        description: 'NoSQL database',
        yearsOfExperience: 4,
        projects: 22
      },
      { 
        name: 'PostgreSQL', 
        level: 85, 
        color: 'from-blue-600 to-indigo-500', 
        icon: '🐘', 
        description: 'Relational database',
        yearsOfExperience: 4,
        projects: 18
      },
      { 
        name: 'Redis', 
        level: 82, 
        color: 'from-red-600 to-red-400', 
        icon: '📡', 
        description: 'In-memory data store',
        yearsOfExperience: 3,
        projects: 12
      }
    ]
  }
];

// Get all skills flattened
export const getAllSkills = (): Skill[] => {
  return skillCategories.flatMap(category => category.skills);
};

// Get skills by category
export const getSkillsByCategory = (categoryId: string): Skill[] => {
  const category = skillCategories.find(c => c.id === categoryId);
  return category ? category.skills : [];
};

// Get top skills by level
export const getTopSkills = (limit: number = 10): Skill[] => {
  return getAllSkills()
    .sort((a, b) => b.level - a.level)
    .slice(0, limit);
};

// Get skills by experience
export const getSkillsByExperience = (minYears: number = 3): Skill[] => {
  return getAllSkills().filter(skill => (skill.yearsOfExperience || 0) >= minYears);
};

// Get category statistics
export const getCategoryStats = () => {
  return skillCategories.map(category => ({
    name: category.name,
    icon: category.icon,
    color: category.color,
    skillCount: category.skills.length,
    averageLevel: category.skills.reduce((acc, skill) => acc + skill.level, 0) / category.skills.length,
    totalProjects: category.skills.reduce((acc, skill) => acc + (skill.projects || 0), 0)
  }));
};

// Get overall statistics
export const getOverallStats = () => {
  const allSkills = getAllSkills();
  return {
    totalSkills: allSkills.length,
    averageLevel: allSkills.reduce((acc, skill) => acc + skill.level, 0) / allSkills.length,
    totalProjects: allSkills.reduce((acc, skill) => acc + (skill.projects || 0), 0),
    averageExperience: allSkills.reduce((acc, skill) => acc + (skill.yearsOfExperience || 0), 0) / allSkills.length,
    categories: skillCategories.length
  };
};

// Get skills by technology stack
export const getSkillsByStack = (stack: 'frontend' | 'backend' | 'ai' | 'devops') => {
  const stackMap = {
    frontend: ['React', 'Next.js', 'TypeScript', 'TailwindCSS'],
    backend: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Redis'],
    ai: ['TensorFlow', 'PyTorch', 'LangChain', 'CrewAI', 'Hugging Face'],
    devops: ['Docker', 'Kubernetes', 'AWS', 'Git']
  };
  
  const relevantSkills = stackMap[stack];
  return getAllSkills().filter(skill => relevantSkills.includes(skill.name));
};

// Get skill recommendations based on current trends
export const getTrendingSkills = (): string[] => {
  return [
    'LangChain',
    'CrewAI',
    'AutoGPT',
    'Hugging Face',
    'Next.js',
    'TypeScript',
    'Docker',
    'Kubernetes'
  ];
};

// Get skill mastery levels
export const getSkillMasteryLevels = () => {
  return {
    expert: getAllSkills().filter(s => s.level >= 90).map(s => s.name),
    advanced: getAllSkills().filter(s => s.level >= 80 && s.level < 90).map(s => s.name),
    intermediate: getAllSkills().filter(s => s.level >= 70 && s.level < 80).map(s => s.name),
    learning: getAllSkills().filter(s => s.level < 70).map(s => s.name)
  };
};

// Export individual skill categories for easy import
export const agenticAISkills = skillCategories.find(c => c.id === 'agentic-ai')!;
export const webDevSkills = skillCategories.find(c => c.id === 'web-development')!;
export const mlSkills = skillCategories.find(c => c.id === 'machine-learning')!;
export const devOpsSkills = skillCategories.find(c => c.id === 'tools-devops')!;

// Export all skills data
export default {
  categories: skillCategories,
  allSkills: getAllSkills(),
  topSkills: getTopSkills(),
  stats: getOverallStats(),
  categoryStats: getCategoryStats(),
  masteryLevels: getSkillMasteryLevels(),
  trendingSkills: getTrendingSkills()
};