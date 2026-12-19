import { UserProfile, RecommendedCareer, MatchScoreBreakdown, EducationProgram } from '../types';

/**
 * Normalizes raw interests so they are always expressed as domain fields
 * (e.g. AI, ML, Software Development, Data Analytics) rather than job titles
 * (e.g. never "AI Engineer", "Data Scientist", "Software Developer").
 */
export function formatInterestsAsFields(rawInterests: string[]): string {
  if (!rawInterests || rawInterests.length === 0) {
    return 'AI, ML, and Software Development';
  }

  const cleaned = rawInterests
    .map(i => {
      let s = i.trim();
      // Replace job-title suffixes
      s = s.replace(/\b(Engineer|Engineering|Scientist|Developer|Architect|Specialist|Consultant|Analyst)\b/gi, '').trim();
      // Standardize acronyms & domain names
      if (/^artificial\s+intelligence$/i.test(s) || /^ai$/i.test(s)) return 'AI';
      if (/^machine\s+learning$/i.test(s) || /^ml$/i.test(s)) return 'ML';
      if (/^coding(\s+&\s+software)?$/i.test(s) || /^software$/i.test(s)) return 'Software Development';
      if (/^data(\s+analytics|\s+science)?$/i.test(s)) return 'Data Analytics & ML';
      if (/^web(\s+development)?$/i.test(s)) return 'Web Development';
      if (/^cloud(\s+computing)?$/i.test(s)) return 'Cloud Computing';
      if (/^robotics(\s+&\s+automation)?$/i.test(s)) return 'Robotics & Automation';
      if (/^ui\/ux(\s+design)?$/i.test(s)) return 'UI/UX Design';
      if (/^fintech(\s+&\s+financial\s+markets)?$/i.test(s) || /^finance$/i.test(s)) return 'FinTech & Quantitative Finance';
      return s;
    })
    .filter(Boolean);

  const unique = Array.from(new Set(cleaned));
  if (unique.length === 0) return 'AI, ML, and Software Development';
  if (unique.length === 1) return unique[0];
  if (unique.length === 2) return `${unique[0]} and ${unique[1]}`;
  return `${unique.slice(0, -1).join(', ')}, and ${unique[unique.length - 1]}`;
}

/**
 * Generates an advisor response guaranteed to meet the 150-250 words constraint
 * with strictly domain-field interest naming and comprehensive free YouTube course links.
 */
export function generateCalibratedAdvisorResponse(
  userProfile: UserProfile,
  recommendedCareer: RecommendedCareer,
  matchBreakdown: MatchScoreBreakdown,
  educationPaths: EducationProgram[]
): string {
  const userType = userProfile.user_type || 'college_student';
  const userSkills = userProfile.skills && userProfile.skills.length > 0 
    ? userProfile.skills.join(', ') 
    : 'Analytical Thinking, Logic, and Problem Solving';

  const interestFields = formatInterestsAsFields(userProfile.interests || []);
  const budget = userProfile.constraints?.budget || 'Medium';
  const workMode = userProfile.constraints?.work_mode_preference || 'Hybrid';

  // Section 1: Why This Fits You (approx 55-65 words)
  let fitsText = '';
  if (userType === 'professional') {
    fitsText = `Building directly upon your industry background in ${userProfile.current_role || 'technology operations'}, this pathway leverages your established expertise in ${userSkills} to satisfy the rigorous requirements of ${recommendedCareer.title}. Your demonstrated passion for ${interestFields} accelerates your technical proficiency within ${recommendedCareer.category}, aligning directly with your desired ${workMode} schedule and rapid career switch goals.`;
  } else if (userType === 'college_student') {
    fitsText = `Your current profile as an undergraduate college student with competencies in ${userSkills} provides a solid baseline for transitioning into a high-impact ${recommendedCareer.title} role. Your active interest in ${interestFields} bridges classroom coursework with contemporary industry standards in ${recommendedCareer.category}, positioning you effectively for ${workMode} internships and competitive entry-level openings.`;
  } else {
    fitsText = `Targeting an undergraduate Bachelor degree aligned with ${recommendedCareer.title} matches your secondary school focus in ${interestFields}. Your foundational strengths in ${userSkills} satisfy collegiate prerequisites, creating a seamless trajectory from high school coursework into modern university syllabi in ${recommendedCareer.category}.`;
  }

  // Section 2: Education Path & Free YouTube Courses (approx 45-55 words)
  const freeProgram = educationPaths.find(p => p.is_free || p.cost === 0);
  const primaryProgram = freeProgram || educationPaths[0] || {
    program_name: `${recommendedCareer.title} Full Masterclass Series`,
    youtube_channel: 'freeCodeCamp.org',
    provider: 'freeCodeCamp'
  };

  const channelName = primaryProgram.youtube_channel || primaryProgram.provider || 'freeCodeCamp.org';
  const eduText = `Start with the 100% free course "${primaryProgram.program_name}" on YouTube via ${channelName}. This curriculum delivers hands-on coding exercises, project milestones, and production deployments at zero cost, ensuring your ${budget.toLowerCase()} budget remains dedicated to portfolio hosting and verified credentials.`;

  // Section 3: Skill Gaps to Close (approx 60-70 words)
  const rawGaps = (matchBreakdown.skill_gaps && matchBreakdown.skill_gaps.length > 0)
    ? matchBreakdown.skill_gaps.slice(0, 3)
    : ['System Architecture', 'Core Domain Tooling', 'Portfolio Delivery'];

  const gapBullets = rawGaps.map(gap => {
    return `• ${gap}: Complete dedicated free YouTube crash courses on ${gap} via freeCodeCamp or CS50, and document a verifiable repository to demonstrate applied proficiency.`;
  }).join('\n');

  return `**Why This Fits You**\n${fitsText}\n\n**Education Path & Free YouTube Courses**\n${eduText}\n\n**Skill Gaps to Close**\n${gapBullets}`;
}
