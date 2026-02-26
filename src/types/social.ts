// src/types/social.ts

// Simple social platform categories
export type SocialCategory = 'social' | 'professional' | 'coding';

// Main Social Link interface - simplified
export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  url: string;
  color: string;
  username: string;
  category?: SocialCategory;
  followers?: string;
}

// Contact information interface
export interface ContactInfo {
  phone: string;
  email: string;
  location: string;
}

// Quick contact method
export interface QuickContact {
  id: string;
  name: string;
  icon: string;
  value: string;
  url: string;
  color: string;
}

// Social stats - simplified
export interface SocialStats {
  totalPlatforms: number;
  totalFollowers: string;
  mostPopular: string;
}

// Simple share URLs
export interface ShareUrls {
  twitter: string;
  facebook: string;
  linkedin: string;
  whatsapp: string;
}

// Export everything
export type {
  SocialCategory as SocialCategoryType
};