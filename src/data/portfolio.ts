import rawPortfolio from './portfolio.json';

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  featured?: boolean;
  image: string;
  summary: string;
  problem: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  tools: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Internship';
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    firstName: string;
    role: string;
    subRole: string;
    age: number;
    hometown: string;
    location: string;
    phone: string;
    email: string;
    linkedinUrl: string;
    formspreeEndpoint: string;
    portraitUrl: string;
    aboutImageUrl: string;
    heroHeadline: string;
    heroBio: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    resumeSummary: string;
  };
  metrics: { value: string; label: string }[];
  capabilities: CapabilityItem[];
  projects: PortfolioProject[];
  skillCategories: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  leadership: LeadershipItem[];
}

export const defaultPortfolioData: PortfolioData = rawPortfolio as PortfolioData;
