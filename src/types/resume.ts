export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  skills: string[];
  education: Education[];
  experience: WorkExperience[];
  projects: Project[];
  summary: string;
}

export type TemplateType = 'classic' | 'modern' | 'minimal';

export const defaultResumeData: ResumeData = {
  fullName: '',
  email: '',
  phone: '',
  skills: [],
  education: [],
  experience: [],
  projects: [],
  summary: '',
};
