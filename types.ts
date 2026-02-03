
export interface CVProfile {
  name: string;
  email: string;
  skills: string[];
  experienceSummary: string;
  education: string;
  rawText: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  datePosted: string;
  url: string;
  description: string;
  relevanceScore: number; // 1 to 5
  matchReason: string;
  matchedSkills: string[];
  source: string;
  isNew?: boolean;
}

export type ViewState = 'landing' | 'onboarding' | 'dashboard' | 'settings';

export interface SearchConfig {
  frequency: 'daily' | 'weekly' | 'hourly';
  keywords: string[];
  locations: string[];
  lastRun: string | null;
}
