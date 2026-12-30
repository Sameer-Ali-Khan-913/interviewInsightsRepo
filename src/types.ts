export type IndustryCategory = 
  | 'IT'
  | 'Non-IT'
  | 'Medical/Healthcare'
  | 'Government/PSU'
  | 'Core Engineering'
  | 'Finance/Banking'
  | 'Others';

export type Verdict = 'Worth Joining' | 'Not Worth Joining' | 'Mixed';

export type Outcome = 'Selected' | 'Not Selected' | 'Shortlisted' | 'In Process';

export interface InterviewRound {
  id: string;
  roundName: string;
  description: string;
  questionsAsked: string[];
}

export interface InterviewExperience {
  id: string;
  userId: string;
  userName?: string;
  companyName: string;
  role: string;
  industryCategory: IndustryCategory;
  candidateBackground: string;
  salary?: string; // e.g. "6.5 LPA", "12 LPA", "$120,000"
  interviewRounds: InterviewRound[];
  prepTips: string;
  difficultyRating: number; // 1 to 5
  outcome: Outcome;
  verdict: Verdict;
  benefits: string[];
  pros: string[];
  cons: string[];
  aiSummary?: string;
  isVerified: boolean;
  createdAt: string;
  helpfulCount?: number;
}

export interface User {
  id: string;
  username: string;
  name: string;
  token?: string;
}

export type AccentTheme = 'signal' | 'ocean' | 'aurora' | 'sunset' | 'emerald' | 'violet';
export type ThemeMode = 'light' | 'dark';

export type SortOption = 'recent' | 'helpful' | 'difficulty';

export interface FilterState {
  search: string;
  category: IndustryCategory | 'All';
  verdict: Verdict | 'All';
  outcome: Outcome | 'All';
  verifiedOnly: boolean;
  mySubmissions: boolean;
  sortBy: SortOption;
}

export interface PrepAssistantMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
