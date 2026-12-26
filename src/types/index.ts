export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
  workingHours: string;
  socials: {
    instagram: string;
  };
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  domain: string;
  foundedYear: number;
  stats: {
    label: string;
    value: string;
  }[];
  values: {
    title: string;
    description: string;
  }[];
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  icon: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  startingPrice: string;
  featured: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  sections?: {
    heading: string;
    body?: string;
    bullets?: string[];
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  ctaLabel?: string;
  relatedLinks?: {
    label: string;
    href: string;
  }[];
}

export interface Industry {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  featured: boolean;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  liveUrl?: string;
  featured: boolean;
  year: number;
  accentColor: string;
}

export interface LiveDemo {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  previewUrl: string;
  status: "Interactive" | "Case Study" | "Sandbox";
  highlights: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  readTime: string;
  tags: string[];
  featured: boolean;
}

export interface FAQ {
  id: string;
  category: "General" | "Pricing & Timeline" | "Technology" | "Support";
  question: string;
  answer: string;
}

