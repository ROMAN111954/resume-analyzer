export interface SkillAnalysis {
  found: string[];
  missing: string[];
  score: number;
}

export interface ResumeAnalysis {
  overall_score: number;
  ats_score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  skills: SkillAnalysis;
  experience_level: string;
  keywords: string[];
  job_match_score: number | null;
  job_match_feedback: string | null;
  weak_bullets: string[];
}

export interface InterviewQuestion {
  question: string;
  category: string;
  tip: string;
}

export interface RewriteSuggestion {
  original: string;
  rewritten: string;
  improvement: string;
}

export interface HistoryEntry {
  id: string;
  filename: string;
  date: string;
  overall_score: number;
  result: ResumeAnalysis;
}
