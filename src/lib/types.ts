export interface ScenarioStep {
  prompt_en: string;
  prompt_ar: string;
  options_en: string[];
  options_ar: string[];
  correct: number;
  explanation_en: string;
  explanation_ar: string;
}

export interface Scenario {
  id: string;
  slug: string;
  category: string;
  difficulty: string;
  icon: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  steps: ScenarioStep[];
  max_score: number;
  created_at: string;
}

export interface Attempt {
  id: string;
  user_id: string;
  scenario_id: string;
  score: number;
  max_score: number;
  correct_count: number;
  total_steps: number;
  time_taken_ms: number;
  status: string;
  ai_feedback: AIFeedback | null;
  started_at: string;
  completed_at: string | null;
}

export interface AIFeedback {
  level: "beginner" | "intermediate" | "advanced";
  accuracy: number;
  avgResponseMs: number;
  strengths: string[];
  weaknesses: string[];
  recommendation_en: string;
  recommendation_ar: string;
  benchmarkPct: number;
}
