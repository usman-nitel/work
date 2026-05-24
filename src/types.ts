export interface CaseStudy {
  challenge: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  timeline: string;
  role: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  image: string;
  tags: string[];
  caseStudy: CaseStudy;
  demoUrl?: string;
  githubUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string; // Anti-bot honeypot field
}

export interface ContactResponse {
  success: boolean;
  message: string;
  errors?: { [key: string]: string };
}
