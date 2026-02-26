// src/lib/data/social.ts

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  url: string;
  color: string;
  username: string;
  followers?: string;
  category?: 'social' | 'professional' | 'coding';
  secondaryUrl?: string;
  description?: string;
}

export interface ContactInfo {
  phone: string;
  phoneFull: string;
  email: string;
  location: string;
  timezone: string;
  workingHours: string;
  responseTime: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '📘',
    url: 'https://facebook.com/hafizsajidsyed',
    color: 'from-blue-600 to-blue-400',
    username: '@hafizsajidsyed',
    followers: '5.2K',
    category: 'social',
    description: 'Connect with me on Facebook for updates and tech discussions'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: '📱',
    url: 'https://wa.me/923084591993',
    color: 'from-green-600 to-green-400',
    username: '+92 308 4591993',
    followers: '3.1K',
    category: 'social',
    secondaryUrl: 'https://wa.me/923084591993?text=Hi%20Hafiz%2C%20I%20saw%20your%20portfolio...',
    description: 'Quickest way to reach me for urgent queries'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: '🐦',
    url: 'https://twitter.com/hafizsajidsyed',
    color: 'from-blue-400 to-cyan-400',
    username: '@hafizsajidsyed',
    followers: '4.8K',
    category: 'social',
    description: 'Follow me for tech tweets and AI updates'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '🔗',
    url: 'https://linkedin.com/in/hafizsajidsyed',
    color: 'from-blue-700 to-blue-500',
    username: 'in/hafizsajidsyed',
    followers: '7.3K',
    category: 'professional',
    description: 'Professional network and career updates'
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: '💻',
    url: 'https://github.com/hafizsajidsyed',
    color: 'from-gray-800 to-gray-600',
    username: '@hafizsajidsyed',
    followers: '2.9K',
    category: 'coding',
    secondaryUrl: 'https://github.com/hafizsajidsyed?tab=repositories',
    description: 'Open source projects and code samples'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    icon: '▲',
    url: 'https://vercel.com/hafizsajidsyed',
    color: 'from-black to-gray-700',
    username: 'vercel/hafizsajidsyed',
    followers: '1.2K',
    category: 'coding',
    description: 'Deployed projects and live demos'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📷',
    url: 'https://instagram.com/hafizsajidsyed',
    color: 'from-purple-600 to-pink-600',
    username: '@hafizsajidsyed',
    followers: '3.4K',
    category: 'social',
    description: 'Behind the scenes and personal moments'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '▶️',
    url: 'https://youtube.com/@hafizsajidsyed',
    color: 'from-red-600 to-red-500',
    username: '@hafizsajidsyed',
    followers: '2.1K',
    category: 'professional',
    description: 'Tutorials and tech talks'
  },
  {
    id: 'medium',
    name: 'Medium',
    icon: '📝',
    url: 'https://medium.com/@hafizsajidsyed',
    color: 'from-gray-800 to-gray-600',
    username: '@hafizsajidsyed',
    followers: '1.8K',
    category: 'professional',
    description: 'Technical articles and blog posts'
  },
  {
    id: 'devto',
    name: 'Dev.to',
    icon: '👨‍💻',
    url: 'https://dev.to/hafizsajidsyed',
    color: 'from-gray-900 to-gray-700',
    username: '@hafizsajidsyed',
    followers: '1.5K',
    category: 'coding',
    description: 'Developer community articles'
  },
  {
    id: 'stackoverflow',
    name: 'Stack Overflow',
    icon: '📚',
    url: 'https://stackoverflow.com/users/hafizsajidsyed',
    color: 'from-orange-600 to-orange-400',
    username: 'hafizsajidsyed',
    followers: '1.2K',
    category: 'coding',
    description: 'Q&A and community help'
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: '💬',
    url: 'https://discord.gg/hafizsajidsyed',
    color: 'from-indigo-600 to-purple-600',
    username: 'hafizsajidsyed#1234',
    followers: '2.3K',
    category: 'social',
    description: 'Join my dev community'
  }
];

export const contactInfo: ContactInfo = {
  phone: '0308-4591993',
  phoneFull: '+923084591993',
  email: 'sajidsyedhafizsajidsyed@gmail.com',
  location: 'Worldwide (Remote)',
  timezone: 'PKT (UTC+5)',
  workingHours: 'Monday - Friday, 9:00 AM - 6:00 PM PKT',
  responseTime: 'Within 24 hours'
};

// Grouped by category
export const socialLinksByCategory = {
  social: socialLinks.filter(link => link.category === 'social'),
  professional: socialLinks.filter(link => link.category === 'professional'),
  coding: socialLinks.filter(link => link.category === 'coding')
};

// Primary social links (most important)
export const primarySocialLinks = socialLinks.filter(link => 
  ['facebook', 'whatsapp', 'twitter', 'linkedin', 'github', 'vercel'].includes(link.id)
);

// Secondary social links
export const secondarySocialLinks = socialLinks.filter(link => 
  !['facebook', 'whatsapp', 'twitter', 'linkedin', 'github', 'vercel'].includes(link.id)
);

// Get social link by ID
export const getSocialLinkById = (id: string): SocialLink | undefined => {
  return socialLinks.find(link => link.id === id);
};

// Get social links by category
export const getSocialLinksByCategory = (category: 'social' | 'professional' | 'coding'): SocialLink[] => {
  return socialLinks.filter(link => link.category === category);
};

// Get total followers count
export const getTotalFollowers = (): number => {
  return socialLinks.reduce((total, link) => {
    const followers = link.followers ? parseInt(link.followers.replace('K', '')) * 1000 : 0;
    return total + followers;
  }, 0);
};

// Get formatted total followers
export const getFormattedTotalFollowers = (): string => {
  const total = getTotalFollowers();
  if (total >= 1000000) {
    return (total / 1000000).toFixed(1) + 'M';
  } else if (total >= 1000) {
    return (total / 1000).toFixed(1) + 'K';
  }
  return total.toString();
};

// Get most popular platform (by followers)
export const getMostPopularPlatform = (): SocialLink => {
  return socialLinks.reduce((prev, current) => {
    const prevFollowers = prev.followers ? parseInt(prev.followers.replace('K', '')) : 0;
    const currentFollowers = current.followers ? parseInt(current.followers.replace('K', '')) : 0;
    return (prevFollowers > currentFollowers) ? prev : current;
  });
};

// Get quick contact methods (phone, email, whatsapp)
export const quickContactMethods = [
  {
    id: 'phone',
    name: 'Phone',
    icon: '📞',
    value: contactInfo.phone,
    url: `tel:${contactInfo.phoneFull}`,
    color: 'from-green-600 to-green-400'
  },
  {
    id: 'email',
    name: 'Email',
    icon: '✉️',
    value: contactInfo.email,
    url: `mailto:${contactInfo.email}`,
    color: 'from-blue-600 to-blue-400'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: '📱',
    value: '+92 308 4591993',
    url: 'https://wa.me/923084591993',
    color: 'from-green-500 to-green-400'
  }
];

// Social media statistics
export const socialStats = {
  totalPlatforms: socialLinks.length,
  totalFollowers: getFormattedTotalFollowers(),
  mostPopular: getMostPopularPlatform().name,
  categories: {
    social: socialLinksByCategory.social.length,
    professional: socialLinksByCategory.professional.length,
    coding: socialLinksByCategory.coding.length
  }
};

// Share messages for different platforms
export const shareMessages = {
  twitter: 'Check out Hafiz Sajid Syed\'s amazing portfolio! 🚀',
  facebook: 'Discover the work of Hafiz Sajid Syed - Agentic AI Expert & Web Developer',
  linkedin: 'I highly recommend checking out Hafiz Sajid Syed\'s portfolio. Great work in AI and web development!',
  whatsapp: 'Hey! Check out this awesome portfolio: https://hafizsajid.vercel.app'
};

// Generate share URLs
export const getShareUrls = (url: string = 'https://hafizsajid.vercel.app') => ({
  twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessages.twitter)}&url=${encodeURIComponent(url)}`,
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  whatsapp: `https://wa.me/?text=${encodeURIComponent(shareMessages.whatsapp + ' ' + url)}`
});

// Export all data
export default {
  links: socialLinks,
  primaryLinks: primarySocialLinks,
  secondaryLinks: secondarySocialLinks,
  byCategory: socialLinksByCategory,
  contact: contactInfo,
  quickContact: quickContactMethods,
  stats: socialStats,
  shareUrls: getShareUrls(),
  getById: getSocialLinkById,
  getByCategory: getSocialLinksByCategory
};