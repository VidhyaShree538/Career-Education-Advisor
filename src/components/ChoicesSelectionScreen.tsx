import React, { useState, useMemo, useEffect } from 'react';
import { 
  Compass, 
  Sparkles, 
  Check, 
  Plus, 
  X, 
  ArrowRight, 
  BookOpen, 
  Brain, 
  Code, 
  Database, 
  Palette, 
  Shield, 
  Cpu, 
  Briefcase, 
  TrendingUp, 
  SlidersHorizontal,
  GraduationCap,
  Laptop,
  Coins,
  LogOut,
  Zap,
  ChevronRight,
  Info,
  Layers,
  CheckCircle2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { UserProfile, UserType } from '../types';
import { 
  SCHOOL_INTEREST_OPTIONS, 
  STREAM_PRESETS,
  getInterestsForStream,
  rankBachelorBranchesForInterests,
  rankDegreesForInterests,
  DegreeMatchResult,
  getDegreeAndBranchRecommendationForCareer,
  CareerDegreeBranchRecommendation,
  getRecommendationForInterests,
  InterestDegreeBranchRecommendation,
  rankCareersForStudent,
  StudentRankedCareer
} from '../data/bachelorDegreesData';

interface ChoicesSelectionScreenProps {
  initialProfile: UserProfile;
  onSubmitChoices: (updatedProfile: UserProfile) => void;
  onLogout: () => void;
  onSelectDegreeDetail?: (degreeId: string) => void;
}

// Popular domain options (for professionals / college students)
const DOMAIN_OPTIONS = [
  { id: 'ai_ml', title: 'AI & Machine Learning', icon: Brain, description: 'Neural networks, LLMs, Computer Vision & MLOps' },
  { id: 'swe_cloud', title: 'Software & Cloud Engineering', icon: Code, description: 'Full-stack applications, scalable APIs & DevOps' },
  { id: 'data_analytics', title: 'Data Science & Analytics', icon: Database, description: 'SQL pipelines, business insights & predictive models' },
  { id: 'ui_ux', title: 'UI/UX & Product Design', icon: Palette, description: 'User research, wireframing & interactive interfaces' },
  { id: 'cybersecurity', title: 'Cybersecurity & Systems', icon: Shield, description: 'Network protection, ethical hacking & compliance' },
  { id: 'robotics_iot', title: 'Robotics & Embedded Systems', icon: Cpu, description: 'Firmware, microcontrollers & sensor integrations' },
  { id: 'product_mgmt', title: 'Product & Tech Management', icon: Briefcase, description: 'Agile sprints, roadmap planning & team delivery' },
  { id: 'growth_marketing', title: 'Digital Marketing & Growth', icon: TrendingUp, description: 'SEO, data-driven campaigns & brand strategy' },
];

// Curated skills library grouped by domains
const SKILL_CATEGORIES = [
  {
    category: 'Programming & Tech',
    skills: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Git', 'Cloud Computing', 'Docker', 'Kubernetes', 'Algorithms', 'System Design']
  },
  {
    category: 'Data & Artificial Intelligence',
    skills: ['Machine Learning', 'Data Analysis', 'Deep Learning', 'Statistics', 'PyTorch', 'Data Visualization', 'ETL', 'Natural Language Processing', 'Big Data', 'Excel']
  },
  {
    category: 'Design, Product & Soft Skills',
    skills: ['UI/UX', 'Graphic Design', 'User Research', 'Prototyping', 'Adobe Creative Suite', 'Project Management', 'Agile', 'Communication', 'Problem Solving', 'Critical Thinking', 'Risk Analysis']
  }
];

// Curated interest topics (domain fields like AI, ML, Software Development rather than job titles)
const INTEREST_OPTIONS = [
  'AI',
  'ML',
  'Software Development',
  'Data Analytics & Statistics',
  'Web Development',
  'Cloud Computing',
  'Cybersecurity',
  'Mobile App Development',
  'UI/UX Design',
  'Robotics & Automation',
  'Game Development',
  'FinTech & Financial Markets',
  'DevOps & Infrastructure',
  'Biotechnology & HealthTech',
  'Clean Energy & Sustainability',
  'Product Strategy & Management'
];

export const ChoicesSelectionScreen: React.FC<ChoicesSelectionScreenProps> = ({
  initialProfile,
  onSubmitChoices,
  onLogout,
  onSelectDegreeDetail
}) => {
  const [name, setName] = useState(initialProfile.name || 'Explorer');
  const [userType, setUserType] = useState<UserType>(initialProfile.user_type || 'school_student');
  const [educationLevel, setEducationLevel] = useState<string>(initialProfile.education_level || (initialProfile.user_type === 'school_student' ? "High School" : "Bachelor's Degree"));
  const [currentRole, setCurrentRole] = useState<string>(initialProfile.current_role || '');
  
  // Selected Skills State - CLEAN DEFAULT: no hardcoded skills unless passed from user
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    initialProfile.skills.length > 0 ? initialProfile.skills : []
  );
  const [customSkillInput, setCustomSkillInput] = useState('');

  // Selected Interests State - CLEAN DEFAULT: no hardcoded interests unless passed from user
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    initialProfile.interests.length > 0 ? initialProfile.interests : []
  );
  const [customInterestInput, setCustomInterestInput] = useState('');

  // Selected Domains State - ZERO BOXES TICKED BY DEFAULT!
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);

  // Budget & Preferences
  const [budget, setBudget] = useState<'Low' | 'Medium' | 'High'>(initialProfile.constraints.budget || 'Medium');
  const [workMode, setWorkMode] = useState<'Remote' | 'Offline' | 'Hybrid' | 'Flexible'>(initialProfile.constraints.work_mode_preference || 'Hybrid');
  const [timeline, setTimeline] = useState<string>(initialProfile.constraints.timeline || '1 year');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Student Flow: Chosen Target Career for Degree & Branch Recommendation
  const [chosenCareerTitle, setChosenCareerTitle] = useState<string>('Software Engineer');
  const [studentStream, setStudentStream] = useState<string>(initialProfile.stream || 'All Streams');
  const [streamFilterMode, setStreamFilterMode] = useState<'stream_only' | 'all'>('stream_only');

  // Filter interests dynamically to only related fields when a stream is chosen
  const visibleSchoolInterests = useMemo(() => {
    if (studentStream && studentStream !== 'All Streams' && streamFilterMode === 'stream_only') {
      return getInterestsForStream(studentStream);
    }
    return SCHOOL_INTEREST_OPTIONS;
  }, [studentStream, streamFilterMode]);

  // Step 2 Careers for Student strictly ranked with highest match score first
  const studentRankedCareers: StudentRankedCareer[] = useMemo(() => {
    return rankCareersForStudent(selectedInterests, studentStream);
  }, [selectedInterests, studentStream]);

  // Keep chosenCareerTitle aligned to the highest-matching career when stream/interests change if not selected
  useEffect(() => {
    if (studentRankedCareers.length > 0) {
      const exists = studentRankedCareers.some(c => c.title === chosenCareerTitle);
      if (!exists) {
        setChosenCareerTitle(studentRankedCareers[0].title);
      }
    }
  }, [studentRankedCareers, chosenCareerTitle]);

  // Recommendation for chosen career
  const careerDegreeBranchRec: CareerDegreeBranchRecommendation = useMemo(() => {
    return getDegreeAndBranchRecommendationForCareer(chosenCareerTitle, selectedInterests);
  }, [chosenCareerTitle, selectedInterests]);

  // Direct Degree & Branch recommendation for school student based purely on selected interests and stream
  const studentInterestRec: InterestDegreeBranchRecommendation | null = useMemo(() => {
    if (selectedInterests.length === 0 && studentStream === 'All Streams') return null;
    return getRecommendationForInterests(selectedInterests, studentStream);
  }, [selectedInterests, studentStream]);

  // Selected Degree in Student Step 2 for drill-down
  const [selectedDegreeId, setSelectedDegreeId] = useState<string>('all');

  // Step 2 for Students: Degrees ranked for interests
  const studentRankedDegrees: DegreeMatchResult[] = useMemo(() => {
    return rankDegreesForInterests(selectedInterests, studentStream);
  }, [selectedInterests, studentStream]);

  const activeDegreeMatch = useMemo(() => {
    if (selectedDegreeId === 'all') return null;
    return studentRankedDegrees.find(d => d.degree.id === selectedDegreeId) || null;
  }, [studentRankedDegrees, selectedDegreeId]);

  // Step 3 for Students: Branches filtered by selected degree or all
  const studentRankedBranches = useMemo(() => {
    const degFilter = activeDegreeMatch ? activeDegreeMatch.degree.degree_type : undefined;
    return rankBachelorBranchesForInterests(selectedInterests, studentStream, degFilter);
  }, [selectedInterests, studentStream, activeDegreeMatch]);

  // Handle stream selection: filters related fields immediately and syncs careers/degrees strictly to the stream
  const handleSelectStudentStream = (stream: string) => {
    setStudentStream(stream);
    setStreamFilterMode('stream_only');
    setSelectedDegreeId('all');

    if (stream !== 'All Streams') {
      // Remove any previously selected interests that do NOT belong to this stream
      const validForStream = getInterestsForStream(stream).map(o => o.label);
      setSelectedInterests(prev => prev.filter(i => validForStream.includes(i)));

      // Switch default chosenCareerTitle to the premier career of the selected stream
      const streamDefaultCareer: Record<string, string> = {
        'Science (PCM)': 'Software Engineer',
        'Science (PCB)': 'Physician / Medical Doctor',
        'Commerce with Math': 'FinTech Specialist / Analyst',
        'Arts / Humanities': 'Corporate Lawyer / Legal Tech'
      };
      if (streamDefaultCareer[stream]) {
        setChosenCareerTitle(streamDefaultCareer[stream]);
      }
    }
  };

  // Toggle Skill
  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  // Add Custom Skill
  const handleAddCustomSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customSkillInput.trim();
    if (clean && !selectedSkills.includes(clean)) {
      setSelectedSkills([...selectedSkills, clean]);
      setCustomSkillInput('');
    }
  };

  // Toggle Interest
  const toggleInterest = (interest: string) => {
    setValidationError(null);
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  // Add Custom Interest
  const handleAddCustomInterest = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInterestInput.trim();
    if (clean && !selectedInterests.includes(clean)) {
      setValidationError(null);
      setSelectedInterests([...selectedInterests, clean]);
      setCustomInterestInput('');
    }
  };

  // Toggle Domain (NO domains pre-selected)
  const toggleDomain = (domainId: string) => {
    if (selectedDomains.includes(domainId)) {
      setSelectedDomains(selectedDomains.filter(d => d !== domainId));
    } else {
      setSelectedDomains([...selectedDomains, domainId]);
    }
  };

  // Quick Preset Profiles
  const applyPreset = (presetType: 'ai_data' | 'swe' | 'design' | 'management' | 'school_tech' | 'school_design' | 'school_business' | 'school_bio' | 'school_law') => {
    if (presetType === 'ai_data') {
      setUserType('professional');
      setSelectedSkills(['Python', 'Data Analysis', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization']);
      setSelectedInterests(['AI', 'ML', 'Data Analytics', 'Generative AI']);
      setSelectedDomains(['ai_ml', 'data_analytics']);
    } else if (presetType === 'swe') {
      setUserType('professional');
      setSelectedSkills(['Java', 'JavaScript', 'TypeScript', 'Git', 'Cloud Computing', 'System Design', 'Algorithms']);
      setSelectedInterests(['Software Development', 'Cloud Computing', 'Web Development']);
      setSelectedDomains(['swe_cloud', 'cybersecurity']);
    } else if (presetType === 'design') {
      setUserType('professional');
      setSelectedSkills(['UI/UX', 'Graphic Design', 'User Research', 'Prototyping', 'Adobe Creative Suite', 'Communication']);
      setSelectedInterests(['UI/UX Design', 'Product Strategy', 'Creative Design']);
      setSelectedDomains(['ui_ux', 'product_mgmt']);
    } else if (presetType === 'management') {
      setUserType('professional');
      setSelectedSkills(['Project Management', 'Agile', 'Communication', 'Risk Analysis', 'Problem Solving']);
      setSelectedInterests(['Product Strategy', 'Digital Marketing', 'Business Management']);
      setSelectedDomains(['product_mgmt', 'growth_marketing']);
    } else if (presetType === 'school_tech') {
      setUserType('school_student');
      setSelectedSkills(['Problem Solving', 'Algorithms', 'Logic']);
      setSelectedInterests(['Coding & Software', 'Mathematics & Logic', 'Artificial Intelligence & Robotics']);
      setSelectedDomains([]);
      setEducationLevel('High School');
    } else if (presetType === 'school_design') {
      setUserType('school_student');
      setSelectedSkills(['Visual Arts', 'Creativity', 'User Thinking']);
      setSelectedInterests(['UI/UX & Visual Design', 'Game Dev & 3D Animation', 'Psychology & Human Behavior']);
      setSelectedDomains([]);
      setEducationLevel('High School');
    } else if (presetType === 'school_business') {
      setUserType('school_student');
      setSelectedSkills(['Financial Literacy', 'Problem Solving', 'Communication']);
      setSelectedInterests(['Business & Finance', 'Economics & Market Trends', 'Mathematics & Logic']);
      setSelectedDomains([]);
      setEducationLevel('High School');
    } else if (presetType === 'school_bio') {
      setUserType('school_student');
      setSelectedSkills(['Scientific Method', 'Critical Thinking', 'Biology & Genetics']);
      setSelectedInterests(['Biology & Medicine', 'Biotechnology & Life Sciences', 'Chemistry & Nanotechnology']);
      setSelectedDomains([]);
      setEducationLevel('High School');
    } else if (presetType === 'school_law') {
      setUserType('school_student');
      setSelectedSkills(['Public Speaking', 'Critical Thinking', 'Argumentation']);
      setSelectedInterests(['Law, Debate & Governance', 'Psychology & Human Behavior', 'Media, Writing & Journalism']);
      setSelectedDomains([]);
      setEducationLevel('High School');
    }
  };

  // Submit and calculate recommendations
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // School students MUST choose at least 1 interest before getting recommendations
    if (userType === 'school_student' && selectedInterests.length === 0) {
      setValidationError('Please select at least one school interest or favorite subject in Step 1 before generating recommendations.');
      // Scroll to Step 1 smoothly
      window.scrollTo({ top: 300, behavior: 'smooth' });
      return;
    }

    // Map skills/interests to RIASEC profile approximation
    const skillsText = selectedSkills.join(' ').toLowerCase();
    const interestsText = selectedInterests.join(' ').toLowerCase();
    
    const rScore = (skillsText.includes('hardware') || skillsText.includes('c++') || skillsText.includes('cloud') || skillsText.includes('embedded') || interestsText.includes('robotics')) ? 8 : 5;
    const iScore = (skillsText.includes('python') || skillsText.includes('data') || skillsText.includes('machine learning') || interestsText.includes('science') || interestsText.includes('math') || interestsText.includes('biology')) ? 9 : 6;
    const aScore = (skillsText.includes('design') || skillsText.includes('ui') || interestsText.includes('creative') || interestsText.includes('art') || interestsText.includes('design')) ? 8 : 4;
    const sScore = (skillsText.includes('communication') || skillsText.includes('teaching') || interestsText.includes('psychology') || interestsText.includes('medicine')) ? 8 : 5;
    const eScore = (skillsText.includes('management') || skillsText.includes('leadership') || interestsText.includes('business') || interestsText.includes('finance')) ? 8 : 5;
    const cScore = (skillsText.includes('sql') || skillsText.includes('statistics') || skillsText.includes('logic') || interestsText.includes('math')) ? 8 : 6;

    const updatedProfile: UserProfile = {
      ...initialProfile,
      name: name.trim() || initialProfile.name,
      user_type: userType,
      education_level: educationLevel,
      current_role: currentRole.trim() || null,
      skills: selectedSkills.length > 0 ? selectedSkills : ['Problem Solving', 'Critical Thinking'],
      interests: selectedInterests.length > 0 ? selectedInterests : ['Continuous Learning', 'Technology'],
      stream: userType === 'school_student' ? studentStream : initialProfile.stream,
      riasec_scores: { R: rScore, I: iScore, A: aScore, S: sScore, E: eScore, C: cScore },
      constraints: {
        budget,
        location: workMode === 'Remote' ? 'Remote' : 'Remote / Hybrid',
        timeline,
        work_mode_preference: workMode
      }
    };

    onSubmitChoices(updatedProfile);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 md:p-8 font-sans relative">
      
      {/* Top ambient background light effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-indigo-100/60 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between pb-6 border-b border-slate-200 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Career & Education Advisor
            </h1>
            <p className="text-xs text-slate-500">
              Career & Education Guidance Engine
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold text-slate-800 block">{name}</span>
            <span className="text-[10px] text-slate-400 capitalize">{userType.replace('_', ' ')}</span>
          </div>
          <button
            onClick={onLogout}
            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Form Content */}
      <main className="max-w-5xl mx-auto w-full py-6 relative z-10">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Hero Banner with Role Presets */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/20 tracking-wider uppercase inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-300" /> Interactive Profile Setup
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-white">
                  {userType === 'school_student' 
                    ? 'School Student Bachelor Degree & Branch Selection Flow' 
                    : 'Configure Your Skills, Interests & Career Targets'}
                </h2>
                <p className="text-xs sm:text-sm text-indigo-200 max-w-2xl leading-relaxed">
                  {userType === 'school_student'
                    ? 'For students: We first ask your interests and favorite subjects, then provide degree suggestions, and then branch recommendations with full syllabi.'
                    : 'Zero pre-ticked defaults. Select your exact domains, skills, and interests to generate personalized career trajectories and free courses.'}
                </p>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[11px] text-indigo-300 font-semibold self-center mr-1">
                  Try Sample:
                </span>
                {userType === 'school_student' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => applyPreset('school_tech')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      Tech / Engineering
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('school_bio')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      Medical / Bio
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('school_business')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      Business & Finance
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('school_design')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      Design / Creative
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => applyPreset('swe')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      Software Eng
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('ai_data')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      AI / Data
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('design')}
                      className="px-2.5 py-1 rounded-lg bg-indigo-800/60 hover:bg-indigo-700 text-indigo-100 text-xs font-medium border border-indigo-500/30 transition-colors cursor-pointer"
                    >
                      UI/UX Design
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Validation Error Alert Banner */}
          {validationError && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{validationError}</span>
              </div>
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="text-amber-700 hover:text-amber-900 cursor-pointer font-bold px-2 py-0.5 rounded hover:bg-amber-100"
              >
                ✕
              </button>
            </div>
          )}

          {/* SECTION 1: EDUCATION & STAGE SELECTION */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
              <h3 className="font-serif-display text-lg font-bold text-slate-900">
                1. Your Academic Stage & Background
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                  Are you a student or professional?
                </label>
                <select
                  value={userType}
                  onChange={(e) => {
                    const next = e.target.value as UserType;
                    setUserType(next);
                    setValidationError(null);
                    if (next === 'school_student') {
                      setEducationLevel('High School');
                      setSelectedDomains([]);
                      setSelectedInterests([]);
                      setStudentStream('All Streams');
                    }
                  }}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white font-medium"
                >
                  <option value="school_student">School Student (Grade 9–12 / High School)</option>
                  <option value="college_student">College / University Student</option>
                  <option value="professional">Working Professional / Career Switcher</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                  Highest Education Level
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white font-medium"
                >
                  <option value="High School">High School (Grade 9–12)</option>
                  <option value="Associate's Degree">Associate's Degree</option>
                  <option value="Bachelor's Degree">Bachelor's Degree</option>
                  <option value="Master's Degree">Master's Degree</option>
                  <option value="Doctorate">Doctorate / Ph.D.</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                  {userType === 'school_student' 
                    ? 'Current Stream / School Subjects' 
                    : userType === 'professional' 
                    ? 'Current Job Title / Field' 
                    : 'College Major / Field'}
                </label>
                <input
                  type="text"
                  placeholder={userType === 'school_student' ? "e.g. Science PCM, Commerce, Bio-Math" : "e.g. Computer Science, Sales, Analyst"}
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BRANCHED WORKFLOW: SCHOOL STUDENT vs COLLEGE/PROFESSIONAL                 */}
          {/* ========================================================================= */}

          {userType === 'school_student' ? (
            /* STUDENT SPECIFIC WORKFLOW: Interest First -> Degree Suggestion -> Branch Suggestion */
            <div className="space-y-6">
              
              {/* STEP 1: ASK THEIR INTERESTS FIRST */}
              <div className="bg-white rounded-2xl border border-indigo-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between border-b border-indigo-100 pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      Step 1
                    </span>
                    <h3 className="font-serif-display text-lg font-bold text-slate-900">
                      What Are Your School Interests & Favorite Subjects?
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 font-bold">
                    {selectedInterests.length} Interests Chosen
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Click on the subjects and topics you enjoy (zero pre-checked). We calculate matching undergraduate degrees and college branches dynamically from your selections.
                </p>

                {/* Custom Interest Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add custom interest (e.g. Space Exploration, Robotics, Biotechnology, Forensic Science)..."
                    value={customInterestInput}
                    onChange={(e) => setCustomInterestInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomInterest(e);
                      }
                    }}
                    className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomInterest}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Interest</span>
                  </button>
                </div>

                {/* 11th/12th Stream Selection */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <span>🎓 Select Your 11th / 12th Stream:</span>
                      <span className="text-[10px] text-indigo-600 font-normal">(Instant stream-based recommendations)</span>
                    </span>
                    {studentStream !== 'All Streams' && (
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        ✓ {studentStream} Active
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
                    {[
                      { id: 'Science (PCM)', label: 'Science (PCM)', desc: 'Math, Physics, Tech' },
                      { id: 'Science (PCB)', label: 'Science (PCB)', desc: 'Bio, Chem, Health' },
                      { id: 'Commerce with Math', label: 'Commerce w/ Math', desc: 'Finance, Econ, Stats' },
                      { id: 'Arts / Humanities', label: 'Arts / Humanities', desc: 'Law, Design, Psych' },
                      { id: 'All Streams', label: 'All Streams', desc: 'Cross-Disciplinary' }
                    ].map(streamItem => {
                      const isStreamActive = studentStream === streamItem.id;
                      return (
                        <button
                          key={streamItem.id}
                          type="button"
                          onClick={() => handleSelectStudentStream(streamItem.id)}
                          className={`p-2 rounded-xl text-left transition-all cursor-pointer border ${
                            isStreamActive
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm ring-2 ring-indigo-600/20'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <div className={`font-bold text-xs truncate ${isStreamActive ? 'text-white' : 'text-slate-900'}`}>
                            {streamItem.label}
                          </div>
                          <div className={`text-[10px] truncate ${isStreamActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                            {streamItem.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Stream Alignment & Fields Counter Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {studentStream !== 'All Streams' && streamFilterMode === 'stream_only'
                          ? `Showing ${visibleSchoolInterests.length} fields related to ${studentStream}`
                          : `Showing all ${SCHOOL_INTEREST_OPTIONS.length} fields`}
                      </span>
                      {selectedInterests.length > 0 ? (
                        <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                          {selectedInterests.length} selected
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500">
                          (0 selected – choose subjects you like)
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {studentStream !== 'All Streams' && (
                        <button
                          type="button"
                          onClick={() => setStreamFilterMode(prev => prev === 'stream_only' ? 'all' : 'stream_only')}
                          className="text-[11px] font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50/80 hover:bg-indigo-100 px-2.5 py-1 rounded-lg border border-indigo-200 cursor-pointer transition-colors"
                        >
                          {streamFilterMode === 'stream_only' ? 'Show All 15 Fields' : `Show Only ${studentStream} Fields`}
                        </button>
                      )}
                      {selectedInterests.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedInterests([])}
                          className="text-[11px] font-medium text-slate-500 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 px-2 py-1 rounded-lg border border-slate-200 cursor-pointer transition-colors"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Clickable Interest Chips - Filtered strictly to related fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                  {visibleSchoolInterests.map((opt) => {
                    const isSelected = selectedInterests.includes(opt.label);
                    const isStreamAligned = studentStream !== 'All Streams' && opt.suitableStreams.some(s => s.toLowerCase() === studentStream.toLowerCase());
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleInterest(opt.label)}
                        className={`p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-500 shadow-xs ring-1 ring-indigo-500/20'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-xs font-bold truncate ${
                              isSelected ? 'text-indigo-950' : 'text-slate-800'
                            }`}>
                              {opt.label}
                            </span>
                            {opt.streamBadge && (
                              <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold shrink-0 ${
                                isStreamAligned 
                                  ? 'bg-emerald-100 text-emerald-800 font-bold' 
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {opt.streamBadge}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500 block truncate">
                            {opt.description}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Added Interests for School Student */}
                {selectedInterests.filter(i => !SCHOOL_INTEREST_OPTIONS.some(o => o.label === i)).length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    {selectedInterests.filter(i => !SCHOOL_INTEREST_OPTIONS.some(o => o.label === i)).map((customI) => (
                      <span
                        key={customI}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white flex items-center gap-1.5 border border-indigo-600 shadow-xs"
                      >
                        <Check className="w-3 h-3" />
                        <span>{customI}</span>
                        <X
                          className="w-3 h-3 ml-1 cursor-pointer hover:text-rose-200"
                          onClick={() => toggleInterest(customI)}
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* AFTER INTERESTS ARE SELECTED: FIRST LIST OUT CAREERS RANKED BY MATCH */}
              {selectedInterests.length === 0 ? (
                <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-dashed border-indigo-200 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-xs">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 font-serif-display">
                    Select Your School Interests Above to View Recommendations
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                    {studentStream !== 'All Streams' ? (
                      <>
                        You have selected <strong className="text-indigo-700">{studentStream}</strong>. Please select your favorite subjects in {studentStream} above (e.g. <em>Mathematics & Logic</em>, <em>Coding & Software</em>).
                      </>
                    ) : (
                      <>
                        Pick your 11th/12th stream or click on your favorite school subjects in Step 1 above.
                      </>
                    )}
                    <br />
                    <span className="font-semibold text-indigo-700 mt-1 block">
                      Career matches and undergraduate degree recommendations will only appear after you choose your interests.
                    </span>
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* STEP 2: SELECT YOUR TARGET CAREER FIRST (Ranked by Match Score) */}
                  <div className="bg-white rounded-2xl border border-indigo-200 p-5 sm:p-6 shadow-sm space-y-4 animate-fade-in">
                    <div className="flex flex-wrap items-center justify-between border-b border-indigo-100 pb-3 gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                          Step 2
                        </span>
                        <h3 className="font-serif-display text-lg font-bold text-slate-900">
                          Select Your Target Career (Ranked by Match Score)
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                        Highest Match Listed First
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      First select the career that inspires you most from the ranked list below. Once you select a career, our system will generate the exact undergraduate Bachelor's Degree and College Branch pathway specifically tailored for that career.
                    </p>

                    {/* Ranked Career Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {studentRankedCareers.map((c, idx) => {
                        const isSelected = chosenCareerTitle === c.title;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setChosenCareerTitle(c.title)}
                            className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 relative ${
                              isSelected
                                ? 'bg-indigo-50/90 border-indigo-600 ring-2 ring-indigo-500/30 shadow-md'
                                : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-xs'
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl">{c.icon}</span>
                                  <div>
                                    <h4 className="font-serif-display font-bold text-sm text-slate-900 leading-tight">
                                      {c.title}
                                    </h4>
                                    <span className="text-[10px] font-medium text-slate-500">
                                      {c.category}
                                    </span>
                                  </div>
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold shrink-0 ${
                                  idx === 0
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-extrabold'
                                    : c.matchScore >= 90
                                    ? 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                                }`}>
                                  {c.matchScore}% Match
                                </span>
                              </div>

                              <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                                {c.tagline}
                              </p>
                            </div>

                            <div className="pt-2 border-t border-slate-100 space-y-2">
                              {c.matchingTags.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {c.matchingTags.map((tag, tIdx) => (
                                    <span key={tIdx} className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                                      ✓ {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                              
                              <div className="flex items-center justify-between pt-1">
                                <span className="text-[10px] text-emerald-700 font-semibold font-mono">
                                  {c.avg_starting_salary}
                                </span>
                                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                                  isSelected
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-50'
                                }`}>
                                  {isSelected ? '✓ Selected' : 'Click to Select'}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 3: THEN ONLY SHOW DEGREE & COLLEGE BRANCH RECOMMENDATION FOR THE SELECTED CAREER */}
                  {careerDegreeBranchRec && (
                    <div className="bg-white rounded-2xl border border-emerald-200 p-5 sm:p-6 shadow-sm space-y-5 animate-fade-in">
                      <div className="flex flex-wrap items-center justify-between border-b border-emerald-100 pb-3 gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                            Step 3
                          </span>
                          <h3 className="font-serif-display text-lg font-bold text-slate-900">
                            Tailored Degree & College Branch for: <span className="text-indigo-600">{chosenCareerTitle}</span>
                          </h3>
                        </div>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Career-Specific Pathway
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Left: Recommended Degree */}
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1">
                              <GraduationCap className="w-4 h-4" /> Recommended Undergraduate Degree
                            </span>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Top Degree Fit
                            </span>
                          </div>
                          <div 
                            onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerDegreeBranchRec.recommended_degree)}
                            className="text-base font-bold text-slate-900 font-serif-display hover:text-indigo-600 transition-colors cursor-pointer"
                            title="Click to view degree detail page"
                          >
                            {careerDegreeBranchRec.recommended_degree_full}
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerDegreeBranchRec.recommended_degree)}
                              className="px-2 py-0.5 rounded font-bold bg-indigo-100 hover:bg-indigo-200 text-indigo-800 transition-colors cursor-pointer flex items-center gap-1"
                            >
                              <GraduationCap className="w-3.5 h-3.5" />
                              <span>{careerDegreeBranchRec.recommended_degree}</span>
                            </button>
                            <span className="text-slate-600 font-medium">
                              Duration: {careerDegreeBranchRec.degree_duration}
                            </span>
                          </div>

                          {/* ACTION BUTTON TO VIEW FULL DETAIL PAGE */}
                          <button
                            type="button"
                            onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerDegreeBranchRec.recommended_degree)}
                            className="w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>View Full Degree Details Page →</span>
                          </button>

                          <p className="text-xs text-indigo-900 bg-indigo-50/70 p-2.5 rounded-lg border border-indigo-100 leading-relaxed">
                            {careerDegreeBranchRec.why_this_degree_fits_career}
                          </p>

                          <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                            <span className="font-semibold text-slate-800 block">Stream Prerequisite:</span>
                            <p className="text-slate-600 font-medium">
                              {careerDegreeBranchRec.stream_prerequisite}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                            <span className="font-semibold text-slate-800 block">Entrance Exams to Target:</span>
                            <div className="flex flex-wrap gap-1">
                              {careerDegreeBranchRec.entrance_exams.map((exam, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-white text-slate-700 border border-slate-200">
                                  {exam}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right: Recommended College Branch */}
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                              <Layers className="w-4 h-4" /> Recommended College Branch / Major
                            </span>
                            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Specialized Major
                            </span>
                          </div>
                          <div className="text-base font-bold text-slate-900 font-serif-display">
                            {careerDegreeBranchRec.recommended_branch.branch_name}
                          </div>
                          <p className="text-xs text-slate-600">
                            {careerDegreeBranchRec.recommended_branch.tagline}
                          </p>

                          <div className="pt-2 border-t border-slate-200 text-xs space-y-1.5">
                            <span className="font-semibold text-slate-800 block">Core 4-Year College Subjects:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {careerDegreeBranchRec.core_college_subjects.slice(0, 4).map((subj, idx) => (
                                <div key={idx} className="p-1.5 rounded bg-white border border-slate-200 text-[11px] text-slate-700 truncate">
                                  • {subj}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                            <span className="font-semibold text-slate-800 block">Career Horizons Unlocked:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {careerDegreeBranchRec.recommended_branch.top_career_outcomes.slice(0, 2).map((co, idx) => (
                                <div key={idx} className="p-1.5 rounded bg-white border border-slate-200 text-[11px]">
                                  <span className="font-bold text-slate-900 block truncate">{co.title}</span>
                                  <span className="text-emerald-700 font-mono text-[10px]">{co.avg_starting_salary}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {careerDegreeBranchRec.alternative_branches.length > 0 && (
                            <div className="pt-2 border-t border-slate-200 text-xs space-y-1">
                              <span className="font-semibold text-slate-800 block">Alternative Pathways (Click to view details):</span>
                              <div className="flex flex-wrap gap-1">
                                {careerDegreeBranchRec.alternative_branches.map((alt, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(alt.degree_type)}
                                    className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white hover:bg-indigo-50 hover:text-indigo-800 text-indigo-700 border border-slate-200 transition-colors cursor-pointer flex items-center gap-1"
                                    title={`View ${alt.degree_type} details`}
                                  >
                                    <span>{alt.degree_type} - {alt.branch_name}</span>
                                    <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          ) : (
            /* PROFESSIONAL / COLLEGE STUDENT WORKFLOW: Domain Focus, Skills & Passions */
            <div className="space-y-6">

              {/* SECTION 2: DOMAIN FOCUS AREAS (Zero pre-ticked!) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-serif-display text-lg font-bold text-slate-900">
                      2. Select Domain Focus Areas
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 font-bold">
                    {selectedDomains.length} Selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {DOMAIN_OPTIONS.map((domain) => {
                    const isSelected = selectedDomains.includes(domain.id);
                    const IconComponent = domain.icon;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => toggleDomain(domain.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 relative cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-50/80 border-indigo-500 shadow-sm ring-1 ring-indigo-500/20'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                          }`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          {isSelected && (
                            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div>
                          <h4 className="font-serif-display font-bold text-xs text-slate-900 mb-0.5">
                            {domain.title}
                          </h4>
                          <p className="text-[10px] text-slate-500 leading-tight">
                            {domain.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 3: SKILLS SELECTION */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-serif-display text-lg font-bold text-slate-900">
                      3. Select Your Existing or Target Skills
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 font-bold">
                    {selectedSkills.length} Skills Chosen
                  </span>
                </div>

                {/* Custom Skill Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a skill (e.g. Next.js, PyTorch, Swift, Financial Modeling)..."
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomSkill(e);
                      }
                    }}
                    className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomSkill}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Skill</span>
                  </button>
                </div>

                {/* Grouped Skills Matrix */}
                <div className="space-y-3 pt-2">
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        {cat.category}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill) => {
                          const isSelected = selectedSkills.includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => toggleSkill(skill)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                                isSelected
                                  ? 'bg-indigo-600 text-white shadow-xs border border-indigo-600 scale-[1.02]'
                                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="w-3 h-3 text-white" />
                              ) : (
                                <Plus className="w-3 h-3 text-slate-400" />
                              )}
                              <span>{skill}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Custom Added Skills */}
                  {selectedSkills.filter(s => !SKILL_CATEGORIES.some(c => c.skills.includes(s))).length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        Custom Added Skills
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {selectedSkills.filter(s => !SKILL_CATEGORIES.some(c => c.skills.includes(s))).map((customS) => (
                          <span
                            key={customS}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white flex items-center gap-1.5 border border-indigo-600 shadow-xs"
                          >
                            <Check className="w-3 h-3" />
                            <span>{customS}</span>
                            <X
                              className="w-3 h-3 ml-1 cursor-pointer hover:text-rose-200"
                              onClick={() => toggleSkill(customS)}
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION 4: PASSIONS & PERSONAL INTERESTS */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-serif-display text-lg font-bold text-slate-900">
                      4. Select Your Passions & Subject Interests
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200 font-bold">
                    {selectedInterests.length} Interests Active
                  </span>
                </div>

                {/* Custom Interest Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add custom interest (e.g. Quantitative Finance, Generative Art)..."
                    value={customInterestInput}
                    onChange={(e) => setCustomInterestInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomInterest(e);
                      }
                    }}
                    className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomInterest}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {INTEREST_OPTIONS.map((interest) => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-xs border border-indigo-600 scale-[1.02]'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {isSelected ? (
                          <Check className="w-3 h-3 text-white" />
                        ) : (
                          <Plus className="w-3 h-3 text-slate-400" />
                        )}
                        <span>{interest}</span>
                      </button>
                    );
                  })}

                  {selectedInterests.filter(i => !INTEREST_OPTIONS.includes(i)).map((customI) => (
                    <span
                      key={customI}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white flex items-center gap-1.5 border border-indigo-600 shadow-xs"
                    >
                      <Check className="w-3 h-3" />
                      <span>{customI}</span>
                      <X
                        className="w-3 h-3 ml-1 cursor-pointer hover:text-rose-200"
                        onClick={() => toggleInterest(customI)}
                      />
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* SECTION: BUDGET & PREFERENCES (Only for College Students & Working Professionals) */}
          {userType !== 'school_student' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Coins className="w-5 h-5 text-indigo-600" />
                <h3 className="font-serif-display text-lg font-bold text-slate-900">
                  Preferences & Constraints
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Education Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  >
                    <option value="Low">Low (&lt; $5,000 / 100% Free YouTube & Open Courses)</option>
                    <option value="Medium">Medium ($5,000 - $25,000)</option>
                    <option value="High">High (&gt; $25,000 / Degree & Private College)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Study / Work Mode Preference
                  </label>
                  <select
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  >
                    <option value="Hybrid">Hybrid (Campus + Online)</option>
                    <option value="Remote">100% Online Learning</option>
                    <option value="Offline">On-Campus / College Labs</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                    Target Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  >
                    <option value="6 months">Next 6 Months (Immediate)</option>
                    <option value="1 year">1 Year (College Entrance / Admissions)</option>
                    <option value="2 years">2+ Years (Graduation & Long-Term Roadmap)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* SUBMIT BUTTON BAR */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div className="text-center sm:text-left">
              <h4 className="font-serif-display font-bold text-slate-900 text-sm">
                {userType === 'school_student' 
                  ? 'Ready to View Your Recommended Degree & College Branch?' 
                  : 'Ready to Calculate Your Career Matches & Free Courses?'}
              </h4>
              <p className="text-xs text-slate-500">
                {userType === 'school_student' 
                  ? `${studentStream !== 'All Streams' ? studentStream : 'High School Stream'} • ${selectedInterests.length} subjects selected • Degree & Branch Pathways Ready`
                  : `${selectedSkills.length} skills • ${selectedInterests.length} passions • ${educationLevel}`}
              </p>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
            >
              <span>{userType === 'school_student' ? 'View Degree & Branch Recommendations' : 'Calculate Matches & Generate AI Plan'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </main>

      {/* Footer Branding */}
      <footer className="max-w-5xl mx-auto w-full text-center text-xs text-slate-400 pt-6 border-t border-slate-200 relative z-10 font-mono">
        Career & Education Advisor • Guidance Engine
      </footer>

    </div>
  );
};
