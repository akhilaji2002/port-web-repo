/**
 * Shared Type Definitions for Akhil Aji's Portfolio
 */

export type ProjectCategory = 'java' | 'uiux' | 'video' | 'all';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'java' | 'uiux' | 'video';
  tech: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  highlights: string[];
  year: string;
}

export type SkillCategoryType = 
  | 'Technical Expertise'
  | 'Creative & Design Tools'
  | 'AI Video Tools'
  | 'Video Editing Software'
  | 'Social Media & Analytics';

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: SkillCategoryType;
  iconName: string; // Lucide icon lookup
  color: string; // Tailwind color class e.g. 'text-brand-cyan' or '#06b6d4'
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl: string;
  rating: number;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  type: 'dev' | 'design' | 'video';
}
