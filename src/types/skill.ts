// src/types/skill.ts

// Simple skill proficiency levels
export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

// Simple skill categories
export type SkillCategory = 
  | 'Agentic AI'
  | 'Web Development'
  | 'Machine Learning'
  | 'Tools & DevOps';

// Main Skill interface - simplified
export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  color: string;
  icon: string;
  description: string;
  category: SkillCategory;
  yearsOfExperience?: number;
  projects?: number;
}

// Skill Category info - simplified
export interface SkillCategoryInfo {
  name: SkillCategory;
  icon: string;
  color: string;
  description: string;
}

// Simple skill group
export interface SkillGroup {
  name: string;
  icon: string;
  color: string;
  skills: Skill[];
}

// Simple stats
export interface SkillStats {
  totalSkills: number;
  averageLevel: number;
  totalProjects: number;
  byCategory: Record<SkillCategory, number>;
}

// Simple filters
export interface SkillFilters {
  category?: SkillCategory;
  search?: string;
  minLevel?: number;
}

// Export everything
export type {
  SkillCategory as SkillCategoryType
};