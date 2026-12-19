import { UserProfile, RecommendedCareer, MatchScoreBreakdown, EducationProgram } from '../types';
import { CAREERS_DATABASE, getEducationProgramsForCareer } from '../data/careersAndEducation';

const INTEREST_KEYWORD_MAP: Record<string, string[]> = {
  // Domain/Field style interests (AI, ML, Software Development, etc.)
  "AI": ["ai", "artificial intelligence", "deep learning", "neural", "robotics", "nlp", "automation", "pytorch", "machine learning"],
  "ML": ["machine learning", "ml", "deep learning", "pytorch", "scikit", "tensorflow", "algorithms", "predictive", "data science"],
  "Software Development": ["software", "developer", "engineering", "coding", "full stack", "backend", "front-end", "python", "java", "algorithms", "git", "web"],
  "Data Analytics & Statistics": ["data", "analytics", "statistics", "sql", "tableau", "bi", "pandas", "data scientist", "analyst"],
  "Data Analytics": ["data", "analytics", "statistics", "sql", "tableau", "bi", "pandas", "visualization"],
  "Web Development": ["web", "front-end", "backend", "full stack", "javascript", "react", "html", "css", "node", "api"],
  "Cloud Computing": ["cloud", "aws", "gcp", "azure", "devops", "docker", "kubernetes", "infrastructure"],
  "Cybersecurity": ["security", "cyber", "network", "firewall", "ethical hacking", "penetration", "compliance"],
  "Mobile App Development": ["mobile", "ios", "android", "swift", "kotlin", "flutter", "react native"],
  "UI/UX Design": ["ux", "ui", "design", "wireframes", "prototyping", "user research", "figma", "graphic", "creative", "product"],
  "Robotics & Automation": ["robotics", "automation", "sensors", "actuators", "ros", "mechatronics", "embedded"],
  "Game Development": ["game", "unreal", "unity", "3d", "graphics", "c#", "c++", "animation", "gameplay"],
  "FinTech & Financial Markets": ["fintech", "finance", "markets", "blockchain", "crypto", "trading", "banking"],
  "DevOps & Infrastructure": ["devops", "ci/cd", "cloud", "docker", "kubernetes", "infrastructure", "linux"],
  "Biotechnology & HealthTech": ["biotech", "genomics", "dna", "clinical", "health", "pharma", "medicine"],
  "Clean Energy & Sustainability": ["solar", "energy", "renewable", "clean", "sustainable", "climate", "grid"],
  "Product Strategy & Management": ["product", "strategy", "roadmap", "agile", "scrum", "management", "user research"],

  // School/Academic Subjects & Legacy mappings
  "Business & Finance": ["finance", "financial", "accounting", "valuation", "excel", "investment", "banking", "commerce", "business", "fintech", "market"],
  "Economics & Market Trends": ["economics", "market", "pricing", "trade", "econometrics", "strategy", "finance", "analyst", "business"],
  "Mathematics & Logic": ["statistics", "data", "math", "calculus", "quantitative", "algorithms", "modeling", "analyst", "logic"],
  "Coding & Software": ["software", "developer", "engineering", "coding", "full stack", "backend", "front-end", "python", "java", "algorithms", "git"],
  "Artificial Intelligence & Robotics": ["ai", "machine learning", "deep learning", "neural", "robotics", "nlp", "automation", "embedded", "pytorch"],
  "Physics & Astronomy": ["physics", "hardware", "iot", "mechanics", "embedded", "engineering", "space", "systems"],
  "UI/UX & Visual Design": ["ux", "ui", "design", "wireframes", "prototyping", "user research", "figma", "graphic", "creative", "product"],
  "Game Dev & 3D Animation": ["game", "graphics", "3d", "animation", "interactive", "virtual", "storytelling", "engine", "design"],
  "Biology & Medicine": ["biotech", "medicine", "clinical", "genetics", "biostatistics", "healthcare", "bioinformatics", "life sciences", "pharma"],
  "Biotechnology & Life Sciences": ["biotech", "biostatistics", "dna", "genetics", "laboratory", "clinical", "bioinformatics", "pharma"],
  "Chemistry & Pharmacology": ["chemistry", "materials", "biotech", "laboratory", "pharmacology", "medicine", "formulation"],
  "Healthcare & Clinical Diagnostics": ["clinical", "diagnostics", "hospital", "patient", "medical", "physician", "pathology", "anatomy"],
  "Ecology & Wildlife Conservation": ["ecology", "wildlife", "conservation", "biodiversity", "environment", "ecosystem"],
  "Mathematics & Applied Statistics": ["statistics", "quantitative", "actuarial", "econometrics", "analytics", "probability", "modeling", "math"],
  "Accounting, Taxation & Audit": ["accounting", "audit", "taxation", "ca", "tax", "balance sheet", "ifrs", "financial statements"],
  "Entrepreneurship & Business Strategy": ["strategy", "startup", "venture", "management", "business", "commercial", "enterprise"],
  "Electronics & Circuit Hardware": ["semiconductor", "vlsi", "microcontroller", "embedded", "circuits", "hardware", "iot", "electronics"],
  "Sociology & International Relations": ["sociology", "diplomacy", "international", "policy", "governance", "human rights", "social"],
  "Psychology & Human Behavior": ["ux", "psychology", "user research", "behavior", "cognitive", "human", "management", "communication"],
  "Law, Debate & Governance": ["governance", "legal", "policy", "compliance", "contracts", "regulation", "ethics", "cybersecurity", "risk"],
  "Media, Writing & Journalism": ["content", "media", "writing", "communication", "marketing", "copywriting", "digital", "storytelling"],
  "Environmental & Clean Energy": ["energy", "environment", "clean", "sustainable", "climate", "systems", "engineering"]
};

const STREAM_CAREER_ALIGNMENT: Record<string, { preferredCategories: string[]; excludedCategories: string[] }> = {
  'Commerce with Math': {
    preferredCategories: ['Finance & Analytics', 'Business & Management', 'Banking & Finance', 'Accounting & Audit'],
    excludedCategories: ['Hardware & IoT', 'Hardware & Engineering', 'Software Engineering', 'Infrastructure', 'Academia & Biotech', 'Medicine & Healthcare']
  },
  'Science (PCB)': {
    preferredCategories: ['Medicine & Healthcare', 'Medicine & Life Sciences', 'Academia & Biotech', 'Genetics & Biotech'],
    excludedCategories: ['Hardware & IoT', 'Hardware & Engineering', 'Infrastructure', 'Software Engineering', 'Finance & Analytics', 'Business & Management']
  },
  'Science (PCM)': {
    preferredCategories: ['Software Engineering', 'Data & AI', 'AI & Research', 'Hardware & IoT', 'Hardware & Engineering', 'Infrastructure', 'Security & IT', 'Clean Tech & Energy'],
    excludedCategories: ['Academia & Biotech', 'Medicine & Healthcare', 'Finance & Analytics', 'Business & Management']
  },
  'Arts / Humanities': {
    preferredCategories: ['Design & Product', 'Design & Interaction', 'Law & Governance', 'Psychology & Mental Health', 'Media & Communications'],
    excludedCategories: ['Hardware & IoT', 'Hardware & Engineering', 'Infrastructure', 'Academia & Biotech', 'Software Engineering', 'Finance & Analytics']
  }
};

export function calculateMatchBreakdown(user: UserProfile, career: RecommendedCareer): MatchScoreBreakdown {
  const userSkillsLower = (user.skills || []).map(s => s.toLowerCase());
  const requiredSkills = career.required_skills;
  
  const matched_skills: string[] = [];
  const skill_gaps: string[] = [];

  requiredSkills.forEach(reqSkill => {
    const isMatched = userSkillsLower.some(uSkill => 
      uSkill.includes(reqSkill.toLowerCase()) || reqSkill.toLowerCase().includes(uSkill)
    );
    if (isMatched) {
      matched_skills.push(reqSkill);
    } else {
      skill_gaps.push(reqSkill);
    }
  });

  // Semantic Interest match calculation
  const careerFullText = `${career.title} ${career.category} ${career.description} ${career.required_skills.join(' ')}`.toLowerCase();
  
  let keywordHits = 0;
  let totalKeywordsChecked = 0;

  (user.interests || []).forEach(interest => {
    const interestClean = interest.toLowerCase().trim();
    if (careerFullText.includes(interestClean)) {
      keywordHits += 3;
    }
    const kws = INTEREST_KEYWORD_MAP[interest];
    if (kws) {
      kws.forEach(kw => {
        totalKeywordsChecked++;
        if (careerFullText.includes(kw)) keywordHits += 1;
      });
    } else {
      interestClean.split(/\s+/).forEach(word => {
        if (word.length > 3) {
          totalKeywordsChecked++;
          if (careerFullText.includes(word)) keywordHits += 1;
        }
      });
    }
  });

  const semanticInterestScore = totalKeywordsChecked > 0 ? Math.min(1, (keywordHits / Math.min(totalKeywordsChecked, 10)) * 1.25) : 0.35;
  
  // RIASEC Tag alignment
  let riasecAlignment = 0;
  if (career.riasec_tags && user.riasec_scores) {
    let sumScore = 0;
    career.riasec_tags.forEach(tag => {
      const scoreKey = tag as keyof typeof user.riasec_scores;
      if (user.riasec_scores[scoreKey] !== undefined) {
        sumScore += user.riasec_scores[scoreKey] / 10;
      }
    });
    riasecAlignment = career.riasec_tags.length > 0 ? sumScore / career.riasec_tags.length : 0.5;
  }

  const interest_match = Math.min(1, Math.max(0.1, (semanticInterestScore * 0.75) + (riasecAlignment * 0.25)));

  // Stream Alignment & Eligibility
  let streamBonus = 0;
  if (user.stream && STREAM_CAREER_ALIGNMENT[user.stream]) {
    const alignment = STREAM_CAREER_ALIGNMENT[user.stream];
    if (alignment.preferredCategories.includes(career.category)) {
      streamBonus += 0.25;
    }
    if (alignment.excludedCategories.includes(career.category)) {
      streamBonus -= 0.40;
    }
  }

  // Feasibility calculation
  let feasibility = 0.85; // baseline
  feasibility += streamBonus;
  
  // Budget impact
  if (user.constraints?.budget === "Low") {
    feasibility -= 0.15;
  }
  
  // Education gap
  if (career.min_education_level.includes("Master's") && (user.education_level || '').includes("High School")) {
    feasibility -= 0.25;
  } else if (career.min_education_level.includes("Master's") && (user.education_level || '').includes("Bachelor's")) {
    feasibility -= 0.05;
  } else if (career.min_education_level.includes("PhD") && !(user.education_level || '').includes("PhD")) {
    feasibility -= 0.35;
  }

  // Skill gap impact (only if user has already entered skills)
  if (user.skills && user.skills.length > 0 && skill_gaps.length >= 3) {
    feasibility -= 0.15;
  }

  feasibility = Math.min(1, Math.max(0.15, feasibility));

  // Market demand score
  let market_demand = 0.8;
  if (career.growth_outlook === "High") market_demand = 0.95;
  else if (career.growth_outlook === "Moderate") market_demand = 0.80;
  else if (career.growth_outlook === "Stable") market_demand = 0.75;
  else if (career.growth_outlook === "Variable") market_demand = 0.60;

  // For school students whose skill profiles are starting fresh, interest match & stream suitability drive score
  let skill_overlap: number;
  if (requiredSkills.length > 0) {
    if (!user.skills || user.skills.length === 0) {
      skill_overlap = parseFloat((interest_match * 0.85).toFixed(2));
    } else {
      skill_overlap = matched_skills.length / requiredSkills.length;
    }
  } else {
    skill_overlap = 0.5;
  }

  let overall_score: number;
  if (user.user_type === 'school_student') {
    overall_score = parseFloat(
      (skill_overlap * 0.15 + interest_match * 0.50 + feasibility * 0.25 + market_demand * 0.10).toFixed(2)
    );
  } else {
    overall_score = parseFloat(
      (skill_overlap * 0.35 + interest_match * 0.25 + feasibility * 0.25 + market_demand * 0.15).toFixed(2)
    );
  }

  return {
    skill_overlap: parseFloat(skill_overlap.toFixed(2)),
    interest_match: parseFloat(interest_match.toFixed(2)),
    feasibility: parseFloat(feasibility.toFixed(2)),
    market_demand: parseFloat(market_demand.toFixed(2)),
    matched_skills,
    skill_gaps,
    overall_score
  };
}

export function getTopCareerMatches(user: UserProfile, topN: number = 3): { career: RecommendedCareer; breakdown: MatchScoreBreakdown; educationPaths: EducationProgram[] }[] {
  const careerEntries = Object.values(CAREERS_DATABASE);
  
  const matches = careerEntries.map(career => {
    const breakdown = calculateMatchBreakdown(user, career);
    const educationPaths = getEducationProgramsForCareer(career.title, user.constraints.budget);
    return { career, breakdown, educationPaths };
  });

  matches.sort((a, b) => (b.breakdown.overall_score || 0) - (a.breakdown.overall_score || 0));

  return matches.slice(0, topN);
}
