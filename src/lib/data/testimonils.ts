// src/lib/data/testimonials.ts

export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart',
    content: 'Hafiz is an exceptional developer. His expertise in AI transformed our business processes completely. The autonomous system he built saved us countless hours and improved our efficiency by 300%.',
    rating: 5,
    project: 'Agentic AI System',
    date: 'January 2024'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'CTO',
    company: 'InnovateLabs',
    content: 'Working with Hafiz was a game-changer. His web development skills are top-notch and his AI knowledge is unmatched. He delivered our e-commerce platform ahead of schedule with exceptional quality.',
    rating: 5,
    project: 'E-Commerce Platform',
    date: 'December 2023'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Product Manager',
    company: 'FutureTech',
    content: 'The most dedicated professional I have ever worked with. He not only met but exceeded our expectations. His ability to understand complex requirements and deliver elegant solutions is remarkable.',
    rating: 5,
    project: 'Analytics Dashboard',
    date: 'November 2023'
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Founder',
    company: 'StartUp Vision',
    content: 'Hafiz built our AI chatbot from scratch and it exceeded all expectations. Our customer satisfaction scores have increased by 40% since implementation. Highly recommended!',
    rating: 5,
    project: 'AI Chatbot',
    date: 'October 2023'
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    role: 'Marketing Director',
    company: 'Growth Hackers Inc',
    content: 'The analytics dashboard Hafiz created gives us insights we never had before. His attention to detail and understanding of our needs was impressive. Will definitely work with him again.',
    rating: 5,
    project: 'Analytics Dashboard',
    date: 'September 2023'
  },
  {
    id: 6,
    name: 'Ahmed Hassan',
    role: 'Technical Lead',
    company: 'Digital Solutions ME',
    content: 'Hafiz knowledge of AI and machine learning is outstanding. He helped us implement a recommendation system that increased our sales by 25%. A true expert in his field.',
    rating: 5,
    project: 'AI Recommendation System',
    date: 'August 2023'
  }
];

// Extra utility functions agar chahiyein to
export const getFeaturedTestimonials = () => {
  return testimonialsData.slice(0, 3); // Pehle 3 testimonials
};

export const getTestimonialsByProject = (projectType: string) => {
  return testimonialsData.filter(t => t.project === projectType);
};

export const getStats = () => {
  return {
    total: testimonialsData.length,
    averageRating: '5.0',
    projects: '50+',
    clients: '30+',
    countries: '10+'
  };
};