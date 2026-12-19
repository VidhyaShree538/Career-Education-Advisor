import React, { useState, useEffect, useMemo } from 'react';
import { EducationProgram, SuggestedVideo, SyllabusModule, UserType } from '../types';
import { GLOBAL_FREE_COURSES_DIRECTORY } from '../data/careersAndEducation';
import { getDegreeAndBranchRecommendationForCareer } from '../data/bachelorDegreesData';
import { 
  BookOpen, 
  Clock, 
  Laptop, 
  Sparkles, 
  ExternalLink, 
  Youtube, 
  Play, 
  CheckCircle2, 
  ChevronDown,
  ChevronUp,
  Film,
  Search,
  BookMarked,
  Tag,
  GraduationCap,
  Info,
  X,
  Award,
  FileText,
  Check,
  Calendar,
  Layers
} from 'lucide-react';

interface EducationPathCardProps {
  programs: EducationProgram[];
  userType?: UserType;
  careerTitle?: string;
  userInterests?: string[];
  onViewDegreeDetail?: (degreeId: string) => void;
}

export const EducationPathCard: React.FC<EducationPathCardProps> = ({ 
  programs,
  userType,
  careerTitle,
  userInterests,
  onViewDegreeDetail
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'free' | 'paid' | 'global_directory'>('all');
  
  // High school degree & branch recommendation for the chosen career (only after interests selected)
  const studentDegreeBranchRec = useMemo(() => {
    if (userType === 'school_student' && userInterests && userInterests.length > 0 && careerTitle) {
      return getDegreeAndBranchRecommendationForCareer(careerTitle, userInterests);
    }
    return null;
  }, [userType, careerTitle, userInterests]);

  
  // State for active video playback per program (program index -> suggested video or main video)
  const [activePlayingVideo, setActivePlayingVideo] = useState<{
    programIdx: number;
    video: SuggestedVideo;
  } | null>(null);

  // Selected program for syllabus modal viewer
  const [selectedSyllabusProgram, setSelectedSyllabusProgram] = useState<EducationProgram | null>(null);

  // Close syllabus modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSyllabusProgram(null);
      }
    };
    if (selectedSyllabusProgram) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSyllabusProgram]);

  // Helper to extract or construct rich structured syllabus modules
  const getProgramModules = (program: EducationProgram): SyllabusModule[] => {
    if (program.detailed_syllabus && program.detailed_syllabus.length > 0) {
      return program.detailed_syllabus;
    }
    const highlights = program.syllabus_highlights || [];
    return [
      {
        module_number: 1,
        title: "Module 1: Foundations & Environment Setup",
        duration_weeks: "Weeks 1–2",
        description: `Core technical terminology, developer tooling setup, and prerequisite baseline concepts for ${program.program_name}.`,
        topics: [
          highlights[0] || "Foundational principles and syntax",
          "Environment configuration & command line tooling",
          "Fundamental problem solving patterns"
        ],
        key_project: "Starter setup exercise and development environment verification"
      },
      {
        module_number: 2,
        title: "Module 2: Applied Techniques & Frameworks",
        duration_weeks: "Weeks 3–4",
        description: "Hands-on implementation of core algorithms, component patterns, and intermediate features.",
        topics: [
          highlights[1] || "Intermediate algorithms and data structures",
          "API integration and state architecture",
          "Best practice design patterns"
        ],
        key_project: "Applied mini-project addressing realistic requirements"
      },
      {
        module_number: 3,
        title: "Module 3: Advanced Optimization & Production Standards",
        duration_weeks: "Weeks 5–6",
        description: "Quality assurance, unit testing, performance tuning, and defensive error containment.",
        topics: [
          highlights[2] || "Performance profiling and latency reduction",
          "Automated testing and code coverage",
          "Security, authentication & enterprise conventions"
        ],
        key_project: "Production-ready feature with automated test suite"
      },
      {
        module_number: 4,
        title: "Module 4: Capstone Portfolio Project & Deployment",
        duration_weeks: "Weeks 7–8",
        description: "End-to-end integration of all skills into a job-ready public portfolio deliverable.",
        topics: [
          highlights[3] || "Architecture documentation and system diagramming",
          "Continuous delivery and cloud deployment",
          "Portfolio case study and technical interview preparation"
        ],
        key_project: program.capstone_project || `End-to-end Capstone Portfolio Showcase for ${program.program_name}`
      }
    ];
  };

  // Search query for global free courses directory
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('All');
  
  // Toggle for showing suggested video playlist accordion
  const [expandedPlaylists, setExpandedPlaylists] = useState<Record<number, boolean>>({});

  const togglePlaylist = (idx: number) => {
    setExpandedPlaylists(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const freeCount = programs.filter(p => p.cost === 0 || p.is_free).length;

  const filteredPrograms = programs.filter(p => {
    const isFree = p.cost === 0 || p.is_free;
    if (filterMode === 'free') return isFree;
    if (filterMode === 'paid') return !isFree;
    return true;
  });

  const filteredGlobalCourses = GLOBAL_FREE_COURSES_DIRECTORY.filter(course => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.provider_or_channel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.topics_covered.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel = levelFilter === 'All' || course.level === levelFilter;

    return matchesSearch && matchesLevel;
  });

  return (
    <div id="education-pathways-card" className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm space-y-5 border border-slate-200">
      
      {/* High School Student: Bachelor's Degree & Branch Recommendation for Chosen Career */}
      {studentDegreeBranchRec && (
        <div className="bg-gradient-to-br from-indigo-50/80 via-white to-sky-50/50 border-2 border-indigo-500/30 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-700 font-mono">
                  School Student Guided Recommendation
                </span>
                <h4 className="text-base sm:text-lg font-bold font-serif-display text-slate-900">
                  Recommended Undergraduate Degree & College Branch for <span className="text-indigo-600">{careerTitle}</span>
                </h4>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
              Grade 9–12 College Roadmap
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left: Degree info */}
            <div className="space-y-3 bg-white p-4 rounded-xl border border-indigo-100 shadow-2xs">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  1. Target Undergraduate Degree
                </span>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {studentDegreeBranchRec.recommended_degree_full}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs">
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
                    {studentDegreeBranchRec.recommended_degree}
                  </span>
                  <span className="text-slate-500 font-medium">
                    Duration: {studentDegreeBranchRec.degree_duration}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>11th/12th Stream Eligibility:</span>
                </div>
                <p className="pl-5 text-slate-600">
                  {studentDegreeBranchRec.stream_prerequisite}
                </p>
              </div>

              <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <Award className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Top Entrance Exams:</span>
                </div>
                <div className="flex flex-wrap gap-1 pl-5">
                  {studentDegreeBranchRec.entrance_exams.map((exam, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                      {exam}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Branch & Syllabi */}
            <div className="space-y-3 bg-white p-4 rounded-xl border border-indigo-100 shadow-2xs">
              <div>
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
                  2. Recommended College Branch / Major
                </span>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {studentDegreeBranchRec.recommended_branch.branch_name}
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {studentDegreeBranchRec.recommended_branch.tagline}
                </p>
              </div>

              <div className="text-xs space-y-1.5 pt-2 border-t border-slate-100">
                <span className="font-semibold text-slate-800 block">Core 4-Year College Subjects:</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {studentDegreeBranchRec.core_college_subjects.slice(0, 4).map((subj, idx) => (
                    <div key={idx} className="p-1.5 rounded bg-slate-50 border border-slate-100 text-[11px] text-slate-700 truncate">
                      • {subj}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-xs space-y-1 pt-2 border-t border-slate-100">
                <span className="font-semibold text-slate-800 block">Alternative Branches for {careerTitle}:</span>
                <div className="flex flex-wrap gap-1.5">
                  {studentDegreeBranchRec.alternative_branches.map((alt, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-50 text-indigo-700 border border-slate-200">
                      {alt.degree_type} in {alt.branch_name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header with Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shadow-xs">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-serif-display flex items-center gap-2">
              Free Courses & Video Lecture Pathways
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Curated 100% free YouTube video lectures, university OpenCourseWare, and structured credentials with zero tuition
          </p>
        </div>

        {/* Filter Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto text-xs">
          <button
            id="filter-all-paths"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterMode === 'all'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Recommended ({programs.length})
          </button>

          <button
            id="filter-free-courses"
            onClick={() => setFilterMode('free')}
            className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-all ${
              filterMode === 'free'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            <Youtube className="w-3.5 h-3.5 text-red-500" />
            <span>100% Free Courses ({freeCount})</span>
          </button>

          <button
            id="filter-paid-paths"
            onClick={() => setFilterMode('paid')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterMode === 'paid'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Certificates & Degrees
          </button>

          <button
            id="filter-global-directory"
            onClick={() => setFilterMode('global_directory')}
            className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-all ${
              filterMode === 'global_directory'
                ? 'bg-sky-600 text-white shadow-xs font-semibold'
                : 'text-sky-700 hover:bg-sky-50'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Free Courses Library ({GLOBAL_FREE_COURSES_DIRECTORY.length})</span>
          </button>
        </div>
      </div>

      {/* Global Free Courses Directory View */}
      {filterMode === 'global_directory' && (
        <div id="global-free-directory-section" className="space-y-4 pt-1 animate-fade-in">
          <div className="bg-sky-50/50 border border-sky-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-sky-950">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                <strong>Curated Top-Tier Free Courses Directory:</strong> 100% free high-yield courses from Harvard, MIT, Stanford, Andrej Karpathy, freeCodeCamp, and industry leaders.
              </span>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="search-free-courses-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search free courses by topic (e.g. Python, SQL, React, GPT, Docker, Algorithms)..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            <div className="flex items-center gap-1.5 self-start sm:self-auto text-xs">
              <span className="text-slate-500 text-[11px] font-medium">Level:</span>
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <button
                  key={lvl}
                  id={`level-filter-${lvl.toLowerCase()}`}
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    levelFilter === lvl
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Directory Courses List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlobalCourses.length === 0 ? (
              <div className="col-span-2 text-center py-8 text-xs text-slate-400">
                No free courses matching "{searchQuery}". Try a different search term.
              </div>
            ) : (
              filteredGlobalCourses.map((course) => (
                <div
                  key={course.id}
                  id={`global-course-${course.id}`}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        <Sparkles className="w-3 h-3 text-indigo-600" />
                        100% FREE COURSE
                      </span>

                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {course.level}
                      </span>
                    </div>

                    <h4 className="font-serif-display font-bold text-slate-900 text-sm mb-1">
                      {course.title}
                    </h4>

                    <p className="text-[11px] text-slate-500 mb-2">
                      Provider / Instructor: <strong className="text-slate-800">{course.provider_or_channel}</strong>
                    </p>

                    <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                      {course.description}
                    </p>

                    {/* Topics covered */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {course.topics_covered.map((topic, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 bg-slate-50 text-slate-600 text-[10px] font-mono rounded border border-slate-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                      <Clock className="w-3 h-3 text-indigo-600" />
                      <span>~{course.duration_hours} hrs content</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {course.youtube_url && (
                        <a
                          href={course.youtube_url}
                          target="_blank"
                          rel="noreferrer"
                          id={`watch-youtube-${course.id}`}
                          className="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold flex items-center gap-1 transition-colors shadow-xs"
                        >
                          <Youtube className="w-3 h-3 text-red-600" />
                          <span>Watch Video</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}

                      <a
                        href={course.direct_url}
                        target="_blank"
                        rel="noreferrer"
                        id={`visit-website-${course.id}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold flex items-center gap-1 transition-colors shadow-xs"
                      >
                        <span>Course Portal</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Program Cards Grid (Career-Matched Education Programs) */}
      {filterMode !== 'global_directory' && (
        <div className="space-y-4">
          {filteredPrograms.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No courses found for this filter.
            </div>
          ) : (
            filteredPrograms.map((program, idx) => {
              const isFree = program.cost === 0 || program.is_free;
              const hasSuggestedVideos = program.suggested_videos && program.suggested_videos.length > 0;
              const isPlaylistOpen = expandedPlaylists[idx] ?? false;
              const isPlayingThisProgram = activePlayingVideo?.programIdx === idx;

              return (
                <div
                  key={idx}
                  id={`program-card-${idx}`}
                  className={`p-5 rounded-2xl border transition-all relative flex flex-col justify-between ${
                    isFree
                      ? 'bg-indigo-50/20 border-indigo-200 hover:border-indigo-300 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <div>
                    {/* Top Line: Badges & Cost */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        {isFree ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-xs">
                            <Sparkles className="w-3 h-3 text-indigo-600" />
                            100% FREE COURSE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            {program.badge || 'Paid Program'}
                          </span>
                        )}

                        {program.youtube_channel && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-md">
                            <Youtube className="w-3 h-3 text-red-600" />
                            Instructor / Channel: {program.youtube_channel}
                          </span>
                        )}

                        {hasSuggestedVideos && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
                            <Film className="w-3 h-3 text-sky-600" />
                            {program.suggested_videos?.length} Suggested Video Lectures
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {isFree ? (
                          <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800 font-mono font-bold text-xs border border-indigo-200">
                            $0 Free
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 font-mono font-bold text-xs border border-slate-200">
                            ${program.cost.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Course Title */}
                    <h4 className="font-serif-display font-bold text-slate-900 text-base mb-1.5 leading-snug">
                      {program.program_name}
                    </h4>

                    {/* Provider & Tradeoff */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                      <span>Provider: <strong className="text-slate-800">{program.provider}</strong></span>
                      <span>•</span>
                      <span>Type: <strong className="text-slate-700">{program.type}</strong></span>
                      {program.tradeoff && (
                        <>
                          <span>•</span>
                          <span className="text-amber-800 font-medium">{program.tradeoff}</span>
                        </>
                      )}
                    </div>

                    {/* Syllabus / Highlights if available */}
                    {program.syllabus_highlights && program.syllabus_highlights.length > 0 && (
                      <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200 mb-3.5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Key Topics & Modules Covered
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedSyllabusProgram(program)}
                            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>Open Full Syllabus</span>
                            <ChevronDown className="w-3 h-3 -rotate-90" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                          {program.syllabus_highlights.map((item, hIdx) => (
                            <div key={hIdx} className="flex items-start gap-1.5">
                              <span className="text-indigo-600 font-bold">•</span>
                              <span className="text-[11px] leading-tight text-slate-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggested Videos Accordion / List */}
                    {hasSuggestedVideos && (
                      <div className="mb-4">
                        <button
                          type="button"
                          id={`toggle-playlist-${idx}`}
                          onClick={() => togglePlaylist(idx)}
                          className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <Film className="w-3.5 h-3.5 text-indigo-600" />
                            <span>
                              Suggested Video Lessons & Lectures ({program.suggested_videos?.length} Videos)
                            </span>
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-normal">
                            <span>{isPlaylistOpen ? 'Collapse Playlist' : 'Explore All Suggested Videos'}</span>
                            {isPlaylistOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </div>
                        </button>

                        {isPlaylistOpen && (
                          <div className="mt-2.5 space-y-2 pl-1 animate-fade-in">
                            {program.suggested_videos?.map((vid, vIdx) => {
                              const isThisVideoPlaying = 
                                activePlayingVideo?.programIdx === idx && 
                                activePlayingVideo.video.title === vid.title;

                              return (
                                <div
                                  key={vIdx}
                                  id={`suggested-video-${idx}-${vIdx}`}
                                  className={`p-3 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                    isThisVideoPlaying
                                      ? 'bg-indigo-50 border-indigo-300 shadow-xs'
                                      : 'bg-white border-slate-200 hover:border-slate-300'
                                  }`}
                                >
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-mono text-[10px] font-bold text-slate-400">
                                        Video #{vIdx + 1}
                                      </span>
                                      <h5 className="text-xs font-bold text-slate-900 leading-snug">
                                        {vid.title}
                                      </h5>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                      <span className="flex items-center gap-1 text-red-600 font-semibold">
                                        <Youtube className="w-3 h-3" /> {vid.channel}
                                      </span>
                                      <span>•</span>
                                      <span className="flex items-center gap-1 font-mono text-slate-600">
                                        <Clock className="w-3 h-3 text-indigo-500" /> {vid.duration}
                                      </span>
                                    </div>

                                    {vid.topics && vid.topics.length > 0 && (
                                      <div className="flex flex-wrap gap-1 pt-1">
                                        {vid.topics.map((top, topIdx) => (
                                          <span
                                            key={topIdx}
                                            className="px-1.5 py-0.2 bg-slate-100 text-slate-600 text-[10px] font-mono rounded"
                                          >
                                            {top}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                                    {vid.video_embed_id && (
                                      <button
                                        type="button"
                                        id={`play-inline-video-${idx}-${vIdx}`}
                                        onClick={() => {
                                          if (isThisVideoPlaying) {
                                            setActivePlayingVideo(null);
                                          } else {
                                            setActivePlayingVideo({ programIdx: idx, video: vid });
                                          }
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs ${
                                          isThisVideoPlaying
                                            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                                            : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                                        }`}
                                      >
                                        <Play className="w-3 h-3 fill-current" />
                                        <span>{isThisVideoPlaying ? 'Close Video' : 'Play Here'}</span>
                                      </button>
                                    )}

                                    <a
                                      href={vid.youtube_url}
                                      target="_blank"
                                      rel="noreferrer"
                                      id={`watch-yt-external-${idx}-${vIdx}`}
                                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition-colors border border-slate-200"
                                      title="Open in YouTube"
                                    >
                                      <ExternalLink className="w-3 h-3 text-slate-600" />
                                      <span>YouTube</span>
                                    </a>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Row: Duration, Mode & YouTube / External Links */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 text-slate-500">
                      <div className="flex items-center gap-1 font-mono" title="Estimated Duration">
                        <Clock className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{program.duration_months} {program.duration_months === 1 ? 'month' : 'months'}</span>
                      </div>

                      <div className="flex items-center gap-1 font-mono" title="Learning Mode">
                        <Laptop className="w-3.5 h-3.5 text-sky-600" />
                        <span>{program.mode}</span>
                      </div>
                    </div>

                    {/* Links & Video Player Triggers */}
                    <div className="flex flex-wrap items-center gap-2">
                      {program.video_embed_id && (
                        <button
                          type="button"
                          id={`preview-tutorial-btn-${idx}`}
                          onClick={() => {
                            if (isPlayingThisProgram && activePlayingVideo.video.video_embed_id === program.video_embed_id) {
                              setActivePlayingVideo(null);
                            } else {
                              setActivePlayingVideo({
                                programIdx: idx,
                                video: {
                                  title: program.program_name,
                                  youtube_url: program.youtube_url || '',
                                  video_embed_id: program.video_embed_id,
                                  channel: program.youtube_channel || program.provider,
                                  duration: 'Full Masterclass'
                                }
                              });
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                        >
                          <Play className="w-3 h-3 fill-current text-red-600" />
                          <span>{isPlayingThisProgram ? 'Hide Video' : 'Preview Tutorial'}</span>
                          {isPlayingThisProgram ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      )}

                      {program.youtube_url && (
                        <a
                          href={program.youtube_url}
                          target="_blank"
                          rel="noreferrer"
                          id={`watch-full-yt-btn-${idx}`}
                          className="px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all hover:scale-105"
                        >
                          <Youtube className="w-3.5 h-3.5" />
                          <span>Watch on YouTube</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      {program.free_course_url && (
                        <a
                          href={program.free_course_url}
                          target="_blank"
                          rel="noreferrer"
                          id={`course-website-btn-${idx}`}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors shadow-xs"
                        >
                          <ExternalLink className="w-3 h-3 text-indigo-600" />
                          <span>Course Website</span>
                        </a>
                      )}

                      {/* View Syllabus Button - Clickable on ALL programs */}
                      <button
                        type="button"
                        id={`view-syllabus-btn-${idx}`}
                        onClick={() => setSelectedSyllabusProgram(program)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                        title="Click to view full weekly syllabus, module topics & projects"
                      >
                        <BookMarked className="w-3.5 h-3.5 text-indigo-600" />
                        <span>View Syllabus</span>
                      </button>

                      {/* View Degree Page Button */}
                      {onViewDegreeDetail && (
                        <button
                          type="button"
                          onClick={() => onViewDegreeDetail(program.program_name || program.title || 'deg_btech')}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                          title="View degree details page"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>View Degree Page →</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Embedded Video Player when active for this program */}
                  {isPlayingThisProgram && activePlayingVideo?.video.video_embed_id && (
                    <div id={`video-player-container-${idx}`} className="mt-4 pt-3 border-t border-slate-200 animate-fade-in">
                      <div className="bg-slate-900 text-white px-3 py-2 rounded-t-xl flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <Play className="w-3.5 h-3.5 text-red-500 fill-current shrink-0" />
                          <span className="font-semibold truncate">
                            Playing: {activePlayingVideo.video.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActivePlayingVideo(null)}
                          className="text-slate-400 hover:text-white text-xs px-2 py-0.5 rounded bg-slate-800"
                        >
                          Close Player
                        </button>
                      </div>

                      <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-b-xl border border-slate-800 shadow-md bg-black">
                        <iframe
                          className="absolute top-0 left-0 w-full h-full"
                          src={`https://www.youtube.com/embed/${activePlayingVideo.video.video_embed_id}?autoplay=1`}
                          title={activePlayingVideo.video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 mt-2 px-1 gap-2">
                        <span>Streaming directly from YouTube: <strong>{activePlayingVideo.video.channel}</strong> ({activePlayingVideo.video.duration})</span>
                        <a
                          href={activePlayingVideo.video.youtube_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-red-600 hover:underline flex items-center gap-1 font-medium"
                        >
                          Open in Full YouTube Tab <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Interactive Syllabus Viewer Modal */}
      {selectedSyllabusProgram && (
        <div
          id="syllabus-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
          onClick={() => setSelectedSyllabusProgram(null)}
        >
          <div
            id="syllabus-modal-container"
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    selectedSyllabusProgram.cost === 0 || selectedSyllabusProgram.is_free
                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                    <BookOpen className="w-3 h-3 text-indigo-600" />
                    {selectedSyllabusProgram.cost === 0 || selectedSyllabusProgram.is_free
                      ? '100% Free Course'
                      : selectedSyllabusProgram.badge || 'Program Syllabus'}
                  </span>
                  <span className="text-xs text-slate-500">•</span>
                  <span className="text-xs font-medium text-slate-600">
                    {selectedSyllabusProgram.provider}
                  </span>
                </div>

                <h3 className="font-serif-display font-bold text-slate-900 text-lg sm:text-xl leading-snug">
                  {selectedSyllabusProgram.program_name}
                </h3>
              </div>

              <button
                type="button"
                id="close-syllabus-modal-btn"
                onClick={() => setSelectedSyllabusProgram(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                title="Close Syllabus (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50 border-b border-slate-100 text-xs">
              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-slate-200">
                <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Duration</div>
                  <div className="font-bold text-slate-800">{selectedSyllabusProgram.duration_months} Months</div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-slate-200">
                <Laptop className="w-4 h-4 text-sky-600 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Format</div>
                  <div className="font-bold text-slate-800">{selectedSyllabusProgram.mode}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-slate-200">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Tuition</div>
                  <div className="font-bold text-slate-800 font-mono">
                    {selectedSyllabusProgram.cost === 0 || selectedSyllabusProgram.is_free
                      ? '$0 Free'
                      : `$${selectedSyllabusProgram.cost.toLocaleString()}`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-slate-200">
                <Award className="w-4 h-4 text-purple-600 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Type</div>
                  <div className="font-bold text-slate-800 truncate">{selectedSyllabusProgram.type}</div>
                </div>
              </div>
            </div>

            {/* Modal Body - Scrollable */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-slate-800">
              {/* Prerequisites & Overview */}
              <div className="bg-indigo-50/30 rounded-xl p-4 border border-indigo-100 space-y-2">
                <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-indigo-600" /> Prerequisites & Target Readiness
                </h4>
                {selectedSyllabusProgram.prerequisites && selectedSyllabusProgram.prerequisites.length > 0 ? (
                  <ul className="space-y-1 text-xs text-slate-700">
                    {selectedSyllabusProgram.prerequisites.map((prereq, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{prereq}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-600">
                    Open to all skill levels. No strict prerequisites required. Starting from fundamental principles with guided exercises.
                  </p>
                )}
              </div>

              {/* Modules List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif-display font-bold text-slate-900 text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-600" /> Detailed Weekly Curriculum & Syllabus Breakdown
                  </h4>
                  <span className="text-[11px] font-mono text-slate-500">
                    {getProgramModules(selectedSyllabusProgram).length} Structured Modules
                  </span>
                </div>

                <div className="space-y-3">
                  {getProgramModules(selectedSyllabusProgram).map((mod, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-200 transition-all space-y-2.5 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-800 font-bold text-xs flex items-center justify-center font-mono">
                            {mod.module_number}
                          </span>
                          <h5 className="font-bold text-slate-900 text-sm">
                            {mod.title}
                          </h5>
                        </div>

                        {mod.duration_weeks && (
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {mod.duration_weeks}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {mod.description}
                      </p>

                      {/* Topics */}
                      {mod.topics && mod.topics.length > 0 && (
                        <div>
                          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                            Topics Explored
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {mod.topics.map((top, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-mono border border-slate-200"
                              >
                                {top}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Key Project / Milestone */}
                      {mod.key_project && (
                        <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-indigo-900 bg-indigo-50/50 p-2 rounded-lg border border-indigo-100">
                          <Award className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-indigo-950">Hands-on Milestone: </span>
                            <span>{mod.key_project}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Capstone Project Section */}
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-1.5">
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" /> Capstone Portfolio Deliverable
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {selectedSyllabusProgram.capstone_project || 
                    `Comprehensive end-to-end practical project synthesizing all ${selectedSyllabusProgram.program_name} modules to demonstrate production competence to recruiters.`}
                </p>
              </div>

              {/* Suggested Video Playlist if attached */}
              {selectedSyllabusProgram.suggested_videos && selectedSyllabusProgram.suggested_videos.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-indigo-600" /> Attached Video Lectures ({selectedSyllabusProgram.suggested_videos.length})
                  </h4>
                  <div className="space-y-1.5">
                    {selectedSyllabusProgram.suggested_videos.map((vid, vidIdx) => (
                      <div
                        key={vidIdx}
                        className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between text-xs gap-3"
                      >
                        <div className="space-y-0.5 truncate">
                          <div className="font-semibold text-slate-900 truncate">
                            {vid.title}
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {vid.channel} • {vid.duration}
                          </div>
                        </div>

                        <a
                          href={vid.youtube_url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-semibold text-[11px] flex items-center gap-1 shrink-0 transition-colors shadow-2xs"
                        >
                          <Youtube className="w-3 h-3" />
                          <span>Watch</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                id="dismiss-syllabus-modal-btn"
                onClick={() => setSelectedSyllabusProgram(null)}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold border border-slate-200 transition-colors cursor-pointer shadow-2xs"
              >
                Close Syllabus
              </button>

              <div className="flex items-center gap-2">
                {selectedSyllabusProgram.youtube_url && (
                  <a
                    href={selectedSyllabusProgram.youtube_url}
                    target="_blank"
                    rel="noreferrer"
                    id="modal-watch-youtube-btn"
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch Lectures on YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {(selectedSyllabusProgram.free_course_url || selectedSyllabusProgram.enrollment_url) && (
                  <a
                    href={selectedSyllabusProgram.free_course_url || selectedSyllabusProgram.enrollment_url}
                    target="_blank"
                    rel="noreferrer"
                    id="modal-course-website-btn"
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    <span>Go to Course Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
