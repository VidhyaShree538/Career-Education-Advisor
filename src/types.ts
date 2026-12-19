export type UserType = "school_student" | "college_student" | "professional";

export type BudgetLevel = "Low" | "Medium" | "High";
export type WorkMode = "Remote" | "Offline" | "Hybrid" | "Flexible";
export type GrowthOutlook = "High" | "Moderate" | "Stable" | "Variable";

export interface RIASECScores {
  R: number; // Realistic
  I: number; // Investigative
  A: number; // Artistic
  S: number; // Social
  E: number; // Enterprising
  C: number; // Conventional
}

export interface UserConstraints {
  budget: BudgetLevel;
  location: string;
  timeline: string; // e.g. "6 months", "1 year", "2 years"
  work_mode_preference: WorkMode;
}

export interface UserProfile {
  user_id: string;
  name?: string;
  age?: number;
  user_type: UserType;
  education_level: string;
  skills: string[];
  interests: string[];
  stream?: string; // High school academic stream (e.g. "Science (PCM)", "Commerce with Math")
  riasec_scores: RIASECScores;
  constraints: UserConstraints;
  current_role: string | null;
}

export interface RecommendedCareer {
  career_id: string;
  title: string;
  category: string;
  required_skills: string[];
  riasec_tags: string[];
  min_education_level: string;
  salary_range: {
    low: number;
    high: number;
    currency: string;
  };
  growth_outlook: GrowthOutlook;
  description: string;
}

export interface MatchScoreBreakdown {
  skill_overlap: number; // 0 - 1
  interest_match: number; // 0 - 1
  feasibility: number; // 0 - 1
  market_demand: number; // 0 - 1
  matched_skills: string[];
  skill_gaps: string[];
  overall_score?: number;
}

export interface SuggestedVideo {
  title: string;
  youtube_url: string;
  video_embed_id?: string;
  channel: string;
  duration: string;
  topics?: string[];
}

export interface SyllabusModule {
  module_number: number;
  title: string;
  duration_weeks?: string;
  description: string;
  topics: string[];
  key_project?: string;
}

export interface EducationProgram {
  program_name: string;
  provider: string;
  type: string; // e.g. "Online Certificate", "Degree", "Bootcamp", "Self-paced", "Free YouTube Masterclass"
  duration_months: number;
  cost: number;
  mode: string; // "Online" | "On-Campus" | "Hybrid"
  tradeoff?: string; // e.g. "Faster but costlier" vs "Slower but flexible"
  is_free?: boolean;
  youtube_url?: string;
  youtube_channel?: string;
  video_embed_id?: string;
  free_course_url?: string;
  badge?: string;
  syllabus_highlights?: string[];
  suggested_videos?: SuggestedVideo[];
  detailed_syllabus?: SyllabusModule[];
  prerequisites?: string[];
  capstone_project?: string;
  enrollment_url?: string;
}

export interface FreeCourseResource {
  id: string;
  title: string;
  provider_or_channel: string;
  platform: 'YouTube' | 'freeCodeCamp' | 'Harvard CS50' | 'MIT OpenCourseWare' | 'Coursera (Audit)' | 'Kaggle' | 'Other';
  youtube_url?: string;
  video_embed_id?: string;
  direct_url: string;
  duration_hours?: number;
  topics_covered: string[];
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  is_100_percent_free: boolean;
  certification_available: boolean;
  description: string;
}

export interface AdvisorPayload {
  user_profile: UserProfile;
  recommended_career: RecommendedCareer;
  match_score_breakdown: MatchScoreBreakdown;
  education_paths: EducationProgram[];
}
