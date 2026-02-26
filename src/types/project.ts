// src/types/project.ts

// Technology interface
export interface Technology {
  name: string;
  icon?: string;
  category?: 'frontend' | 'backend' | 'database' | 'devops' | 'ai' | 'testing';
  proficiency?: number;
}

// Project status enum
export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'on-hold';

// Project category enum
export type ProjectCategory = 'AI' | 'Web Development' | 'Machine Learning' | 'Mobile App' | 'DevOps' | 'Research';

// Project interface
export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  fullDescription?: string;
  image: string;
  images?: string[];
  category: ProjectCategory;
  technologies: Technology[] | string[];
  features?: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  featured: boolean;
  status: ProjectStatus;
  completionDate?: string;
  startDate?: string;
  client?: string;
  role?: string;
  teamSize?: number;
  duration?: string;
  challenges?: string[];
  solutions?: string[];
  outcomes?: string[];
  testimonial?: {
    text: string;
    author: string;
    role: string;
  };
  links?: {
    github?: string;
    live?: string;
    demo?: string;
    docs?: string;
    caseStudy?: string;
  };
  metrics?: {
    performance?: number;
    accessibility?: number;
    seo?: number;
    bestPractices?: number;
    users?: number;
    revenue?: string;
    uptime?: string;
  };
  tags?: string[];
  order?: number;
}

// Project summary for listings
export interface ProjectSummary {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: ProjectCategory;
  technologies: string[];
  featured: boolean;
  status: ProjectStatus;
}

// Project filter options
export interface ProjectFilters {
  category?: ProjectCategory;
  status?: ProjectStatus;
  featured?: boolean;
  technology?: string;
  search?: string;
  year?: number;
}

// Project statistics
export interface ProjectStats {
  total: number;
  featured: number;
  inProgress: number;
  completed: number;
  byCategory: Record<ProjectCategory, number>;
  byTechnology: Record<string, number>;
  byYear: Record<number, number>;
  averageTeamSize: number;
  totalClients: number;
}

// Project sort options
export type ProjectSortField = 'title' | 'date' | 'order' | 'category';
export type SortDirection = 'asc' | 'desc';

export interface ProjectSortOptions {
  field: ProjectSortField;
  direction: SortDirection;
}

// Technology statistics
export interface TechnologyStats {
  name: string;
  count: number;
  projects: ProjectSummary[];
  category?: string;
  proficiency?: number;
}

// Project timeline event
export interface ProjectTimelineEvent {
  date: string;
  title: string;
  description: string;
  type: 'milestone' | 'release' | 'update' | 'challenge';
  projectId: number;
  projectName: string;
}

// Project recommendation
export interface ProjectRecommendation {
  projectId: number;
  score: number;
  reason: string;
}

// Project with related projects
export interface ProjectWithRelated extends Project {
  relatedProjects?: ProjectSummary[];
}

// Project creation input
export interface CreateProjectInput {
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  featured?: boolean;
  status?: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
}

// Project update input
export interface UpdateProjectInput extends Partial<CreateProjectInput> {
  id: number;
}

// Project response from API
export interface ProjectResponse {
  success: boolean;
  data?: Project | Project[];
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Project category with metadata
export interface ProjectCategoryInfo {
  name: ProjectCategory;
  icon: string;
  description: string;
  color: string;
  count?: number;
}

// Technology category
export interface TechnologyCategory {
  name: string;
  icon: string;
  technologies: string[];
  color: string;
}

// Export all project types
export type {
  
  
  
};