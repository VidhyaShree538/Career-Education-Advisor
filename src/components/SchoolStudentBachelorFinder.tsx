import React, { useState, useMemo, useEffect } from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  BookOpen, 
  Check, 
  ExternalLink, 
  Layers, 
  Clock, 
  TrendingUp, 
  Award, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  SlidersHorizontal, 
  Briefcase,
  FileText,
  Lightbulb,
  Bookmark,
  BookmarkCheck,
  Trash2,
  Database
} from 'lucide-react';
import { 
  BachelorBranch, 
  BachelorDegree,
  SCHOOL_INTEREST_OPTIONS, 
  getInterestsForStream,
  getRecommendationForInterests,
  InterestDegreeBranchRecommendation,
  rankCareersForStudent,
  getDegreeAndBranchRecommendationForCareer,
  StudentRankedCareer,
  CareerDegreeBranchRecommendation,
  BACHELOR_DEGREES_DATABASE
} from '../data/bachelorDegreesData';
import { UserProfile } from '../types';

interface SchoolStudentBachelorFinderProps {
  userProfile: UserProfile;
  onUpdateInterests: (interests: string[]) => void;
  onOpenChoicesModal?: () => void;
  onUpdateStream?: (stream: string) => void;
  onSelectDegreeDetail?: (degreeId: string) => void;
}

const STREAM_FILTERS = [
  { id: 'Science (PCM)', label: 'Science (PCM)', desc: 'Math, Physics, Tech' },
  { id: 'Science (PCB)', label: 'Science (PCB)', desc: 'Bio, Chem, Health' },
  { id: 'Commerce with Math', label: 'Commerce w/ Math', desc: 'Finance, Econ, Stats' },
  { id: 'Arts / Humanities', label: 'Arts / Humanities', desc: 'Law, Design, Psych' },
  { id: 'All Streams', label: 'All Streams', desc: 'Cross-Disciplinary' }
];

export const SchoolStudentBachelorFinder: React.FC<SchoolStudentBachelorFinderProps> = ({
  userProfile,
  onUpdateInterests,
  onOpenChoicesModal,
  onUpdateStream,
  onSelectDegreeDetail
}) => {
  // High school stream filter
  const [selectedStream, setSelectedStream] = useState<string>(userProfile.stream || 'All Streams');
  const [filterMode, setFilterMode] = useState<'stream_only' | 'all'>('stream_only');

  // Keep selectedStream in sync if userProfile.stream updates externally
  React.useEffect(() => {
    if (userProfile.stream) {
      setSelectedStream(userProfile.stream);
    }
  }, [userProfile.stream]);
  
  // Custom interest input field
  const [customInterest, setCustomInterest] = useState('');

  // Selected Branch for deep dive syllabus modal
  const [selectedBranchForModal, setSelectedBranchForModal] = useState<BachelorBranch | null>(null);

  // Saved Degrees in SQLite database.db
  const [savedDegrees, setSavedDegrees] = useState<any[]>([]);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [saveStatusMsg, setSaveStatusMsg] = useState<string | null>(null);

  // Fetch saved degrees from SQLite on mount or when user_id updates
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await fetch(`/api/user/saved-degrees/${userProfile.user_id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.savedDegrees) {
            setSavedDegrees(data.savedDegrees);
          }
        }
      } catch (err) {
        console.error('Failed to load saved degrees:', err);
      }
    };
    fetchSaved();
  }, [userProfile.user_id]);

  // Save degree bookmark to SQLite (database.db)
  const handleSaveDegree = async (degreeId: string, degreeTitle: string, branchName?: string) => {
    try {
      const res = await fetch('/api/user/saved-degrees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userProfile.user_id,
          degreeId,
          degreeTitle,
          branchName: branchName || null,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSavedDegrees(prev => {
          if (prev.some(d => d.degreeId === degreeId && d.branchName === (branchName || null))) {
            return prev;
          }
          return [...prev, data.savedDegree || { degreeId, degreeTitle, branchName, savedAt: new Date().toISOString() }];
        });
        setSaveStatusMsg(`Saved "${degreeTitle}" to SQLite (database.db)!`);
        setTimeout(() => setSaveStatusMsg(null), 3000);
      }
    } catch (err) {
      console.error('Failed to save degree:', err);
    }
  };

  // Remove degree bookmark from SQLite (database.db)
  const handleRemoveDegree = async (degreeId: string) => {
    try {
      const res = await fetch('/api/user/saved-degrees', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userProfile.user_id,
          degreeId,
        }),
      });
      if (res.ok) {
        setSavedDegrees(prev => prev.filter(d => d.degreeId !== degreeId));
      }
    } catch (err) {
      console.error('Failed to delete degree:', err);
    }
  };

  // Active interests (starts empty or from profile, zero pre-checked defaults)
  const currentInterests = useMemo(() => {
    return userProfile.interests || [];
  }, [userProfile.interests]);

  // Filter interests dynamically to only related fields when a stream is selected
  const visibleInterests = useMemo(() => {
    if (selectedStream && selectedStream !== 'All Streams' && filterMode === 'stream_only') {
      return getInterestsForStream(selectedStream);
    }
    return SCHOOL_INTEREST_OPTIONS;
  }, [selectedStream, filterMode]);

  // Handle toggling an interest chip
  const handleToggleInterest = (interestLabel: string) => {
    let updated: string[];
    if (currentInterests.includes(interestLabel)) {
      updated = currentInterests.filter(i => i !== interestLabel);
    } else {
      updated = [...currentInterests, interestLabel];
    }
    onUpdateInterests(updated);
  };

  // Handle stream selection: filters related fields immediately and clears incompatible interests
  const handleSelectStream = (stream: string) => {
    setSelectedStream(stream);
    setFilterMode('stream_only');
    if (stream !== 'All Streams') {
      const validLabels = getInterestsForStream(stream).map(o => o.label);
      onUpdateInterests(currentInterests.filter(i => validLabels.includes(i)));
    }
    if (onUpdateStream) {
      onUpdateStream(stream);
    }
  };

  // Add custom interest
  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInterest.trim();
    if (clean && !currentInterests.includes(clean)) {
      onUpdateInterests([...currentInterests, clean]);
      setCustomInterest('');
    }
  };

  // Clear all interests
  const handleClearAllInterests = () => {
    onUpdateInterests([]);
  };

  // Selected Career Title for deep-dive degree and branch recommendation
  const [selectedCareerTitle, setSelectedCareerTitle] = useState<string>('Software Engineer');

  // Step 2 Careers: Ranked strictly by match percentage (highest match first)
  const rankedCareers: StudentRankedCareer[] = useMemo(() => {
    return rankCareersForStudent(currentInterests, selectedStream);
  }, [currentInterests, selectedStream]);

  // Keep selectedCareerTitle in sync with the top match when stream or interests change
  useEffect(() => {
    if (rankedCareers.length > 0) {
      const exists = rankedCareers.some(c => c.title === selectedCareerTitle);
      if (!exists) {
        setSelectedCareerTitle(rankedCareers[0].title);
      }
    }
  }, [rankedCareers, selectedCareerTitle]);

  // Career-specific Degree & Branch recommendation
  const careerRecommendation: CareerDegreeBranchRecommendation = useMemo(() => {
    return getDegreeAndBranchRecommendationForCareer(selectedCareerTitle, currentInterests);
  }, [selectedCareerTitle, currentInterests]);

  return (
    <section 
      id="school-student-bachelor-finder"
      className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden"
    >
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 tracking-wide uppercase">
                <GraduationCap className="w-3.5 h-3.5" /> High School Degree & Branch Guide
              </span>
              <span className="text-xs text-indigo-300">Grade 9–12 Academic Pathways</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-display tracking-tight text-white">
              Personalized Degree & Branch Recommendations
            </h2>
            <p className="text-xs sm:text-sm text-indigo-200 leading-relaxed">
              Select your favorite school subjects and interests. Once selected, we automatically analyze accredited universities to recommend the ideal undergraduate Degree and College Branch for you.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {currentInterests.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllInterests}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-200 hover:text-white font-medium text-xs transition-colors cursor-pointer border border-white/10"
              >
                Reset Interests
              </button>
            )}

            {onOpenChoicesModal && (
              <button
                type="button"
                onClick={onOpenChoicesModal}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs flex items-center gap-2 border border-white/20 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Survey Settings</span>
              </button>
            )}

            {/* Saved Degrees in SQLite button */}
            <button
              type="button"
              onClick={() => setShowSavedModal(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 hover:text-white font-medium text-xs flex items-center gap-1.5 border border-amber-400/30 transition-colors cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-amber-300" />
              <span>Saved Degrees ({savedDegrees.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Save Status Notification Toast */}
      {saveStatusMsg && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 flex items-center justify-between shadow-sm animate-fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{saveStatusMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setSaveStatusMsg(null)}
            className="text-emerald-100 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* STEP 1: ASK THEIR INTERESTS FIRST                                         */}
      {/* ========================================================================= */}
      <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/70 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                Step 1
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 font-serif-display">
                What Are Your School Interests & Favorite Subjects?
              </h3>
            </div>
            <p className="text-xs text-slate-600">
              Select one or more topics you enjoy. Your degree and college branch recommendations will be generated automatically below.
            </p>
          </div>

          <div className="text-xs font-medium font-mono">
            {currentInterests.length === 0 ? (
              <span className="text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 font-medium">
                0 Interests Selected (Pick below)
              </span>
            ) : (
              <span className="text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200 font-bold">
                {currentInterests.length} Interests Active
              </span>
            )}
          </div>
        </div>

        {/* High school stream filter buttons at the top of Step 1 */}
        <div className="space-y-1.5 pb-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">
              🎓 Select Your 11th / 12th Stream:
            </span>
            {selectedStream !== 'All Streams' && (
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                ✓ {selectedStream} Active
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
            {STREAM_FILTERS.map((s) => {
              const isSelected = selectedStream === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectStream(s.id)}
                  className={`p-2 rounded-xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-bold shadow-xs ring-2 ring-indigo-200 border-indigo-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className={`font-bold text-xs truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {s.label}
                  </div>
                  <div className={`text-[10px] truncate ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                    {s.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter status and toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/70">
          <span className="text-xs font-semibold text-slate-700">
            {selectedStream !== 'All Streams' && filterMode === 'stream_only'
              ? `Showing ${visibleInterests.length} fields related to ${selectedStream}`
              : `Showing all ${SCHOOL_INTEREST_OPTIONS.length} fields`}
          </span>

          <div className="flex items-center gap-2">
            {selectedStream !== 'All Streams' && (
              <button
                type="button"
                onClick={() => setFilterMode(prev => prev === 'stream_only' ? 'all' : 'stream_only')}
                className="text-[11px] font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-md border border-indigo-200 cursor-pointer"
              >
                {filterMode === 'stream_only' ? 'Show All 15 Fields' : `Show Only ${selectedStream} Fields`}
              </button>
            )}
            {currentInterests.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllInterests}
                className="text-[11px] font-medium text-slate-500 hover:text-rose-600 px-2 py-0.5 rounded-md hover:bg-rose-50 cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Clickable Interest Chips (None ticked by default, filtered strictly to stream) */}
        <div className="flex flex-wrap gap-2">
          {visibleInterests.map((opt) => {
            const isSelected = currentInterests.includes(opt.label);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleToggleInterest(opt.label)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs scale-[1.02] ring-2 ring-indigo-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
                title={opt.description}
              >
                <div className={`w-4 h-4 rounded flex items-center justify-center ${
                  isSelected ? 'bg-white/20 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Custom Interest Input & Active Custom Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-200/70">
          <form onSubmit={handleAddCustom} className="flex gap-2 w-full sm:w-auto max-w-md">
            <input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="Add your own interest (e.g. Game Engines, Space Science)..."
              className="flex-1 sm:w-72 px-3 py-1.5 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={!customInterest.trim()}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Add Interest
            </button>
          </form>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CASE A: ZERO INTERESTS SELECTED - INSTRUCT STUDENT TO PICK INTERESTS      */}
      {/* DO NOT SHOW RECOMMENDATIONS BEFORE CHOOSING INTERESTS!                     */}
      {/* ========================================================================= */}
      {currentInterests.length === 0 && (
        <div className="p-8 sm:p-12 text-center bg-slate-50/50 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-xs">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 font-serif-display">
              Select Your Interests Above to View Recommendations
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              {selectedStream !== 'All Streams' ? (
                <>
                  You have selected <strong className="text-indigo-700">{selectedStream}</strong>. Please click and select your favorite subjects in {selectedStream} above (e.g. <em>Mathematics</em>, <em>Coding</em>, <em>Physics</em>).
                </>
              ) : (
                <>
                  Pick your 11th/12th stream and select your favorite school subjects above.
                </>
              )}
              <br />
              <span className="font-semibold text-indigo-700 mt-1 block">
                Career matches and undergraduate degree recommendations will only appear after you choose your interests.
              </span>
            </p>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CASE B: AFTER AT LEAST ONE INTEREST IS SELECTED                           */}
      {/* ========================================================================= */}
      {currentInterests.length > 0 && (
        <>
          {/* ========================================================================= */}
          {/* STEP 2: SELECT YOUR TARGET CAREER FIRST (Ranked with Highest Match First) */}
          {/* ========================================================================= */}
          <div className="p-5 sm:p-6 bg-slate-50/70 border-b border-slate-200 space-y-4 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Step 2
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-serif-display">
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
              {rankedCareers.map((c, idx) => {
                const isSelected = selectedCareerTitle === c.title;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCareerTitle(c.title)}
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
                            : 'bg-slate-100 text-slate-600'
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

          {/* ========================================================================= */}
          {/* STEP 3: THEN ONLY SHOW DEGREE & BRANCH RECOMMENDATION FOR SELECTED CAREER  */}
          {/* ========================================================================= */}
          {careerRecommendation && (
            <div className="p-5 sm:p-6 bg-slate-50/60 space-y-6 animate-fade-in">
              
              {/* Header for Career-Specific Recommendations */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      Step 3
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 font-serif-display">
                      Tailored Degree & College Branch for: <span className="text-indigo-600">{selectedCareerTitle}</span>
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 flex-wrap">
                    <span>Generated specifically for your selected career:</span>
                    <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[11px] font-bold">
                      {selectedCareerTitle}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Career-Specific Pathway
                  </span>
                </div>
              </div>

              {/* PRIMARY DEGREE & BRANCH SPOTLIGHT CARD */}
              <div className="bg-white rounded-2xl border border-indigo-200 p-5 sm:p-6 shadow-sm space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Col: Recommended Degree */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1">
                          <GraduationCap className="w-4 h-4" /> Recommended Undergraduate Degree
                        </span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Top Degree Fit
                        </span>
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 
                          onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerRecommendation.recommended_degree)}
                          className="text-lg sm:text-xl font-bold font-serif-display text-slate-900 hover:text-indigo-600 transition-colors cursor-pointer"
                          title="Click to view full degree detail page"
                        >
                          {careerRecommendation.recommended_degree_full}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerRecommendation.recommended_degree)}
                          className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 hover:bg-indigo-200 text-indigo-800 transition-colors cursor-pointer flex items-center gap-1"
                          title="View degree detail page"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>{careerRecommendation.recommended_degree}</span>
                        </button>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                          Duration: {careerRecommendation.degree_duration}
                        </span>

                        {/* Bookmark in SQLite button */}
                        <button
                          type="button"
                          onClick={() => handleSaveDegree(careerRecommendation.recommended_degree, careerRecommendation.recommended_degree_full, careerRecommendation.recommended_branch.branch_name)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                            savedDegrees.some(d => d.degreeId === careerRecommendation.recommended_degree)
                              ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold'
                              : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-xs'
                          }`}
                        >
                          {savedDegrees.some(d => d.degreeId === careerRecommendation.recommended_degree) ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5 text-amber-600" />
                              <span>Saved in SQLite ✓</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5 text-slate-500" />
                              <span>Save Degree</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* PROMINENT ACTION: VIEW FULL DEGREE DETAIL IN NEW PAGE */}
                      <button
                        type="button"
                        onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(careerRecommendation.recommended_degree)}
                        className="w-full mt-3 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer group"
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>View Full Degree Details & 4-Year Syllabus (New Page)</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                    {/* Why this fits */}
                    <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950 space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-indigo-900">
                        <Lightbulb className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Why This Degree Fits {selectedCareerTitle}:</span>
                      </div>
                      <p className="leading-relaxed">
                        {careerRecommendation.why_this_degree_fits_career}
                      </p>
                    </div>

                    {/* Stream Prerequisite */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>11th & 12th Stream Prerequisite:</span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium">
                        {careerRecommendation.stream_prerequisite}
                      </p>
                    </div>

                    {/* Target Entrance Exams */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Top Entrance Exams to Prepare:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {careerRecommendation.entrance_exams.map((exam, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-slate-700 border border-slate-200">
                            {exam}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Alternative branches / degrees */}
                    {careerRecommendation.alternative_branches.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <span className="text-[11px] font-bold text-slate-600 block">
                          Alternative Degree & Branch Pathways (Click to view details):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {careerRecommendation.alternative_branches.map((alt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(alt.degree_type)}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 text-slate-700 border border-slate-200 transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                              title={`View ${alt.degree_type} detail page`}
                            >
                              <span>{alt.degree_type} - {alt.branch_name}</span>
                              <ExternalLink className="w-3 h-3 text-slate-400" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Col: Recommended College Branch */}
                  <div className="space-y-4 lg:border-l lg:border-slate-100 lg:pl-6">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                          <Layers className="w-4 h-4 text-emerald-600" /> Recommended College Branch / Major
                        </span>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Specialized Major
                        </span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold font-serif-display text-slate-900">
                        {careerRecommendation.recommended_branch.branch_name}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {careerRecommendation.recommended_branch.tagline}
                      </p>
                    </div>

                    {/* Core 4-Year College Subjects */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Core College Subjects You Will Study:</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {careerRecommendation.core_college_subjects.slice(0, 6).map((subj, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                            <span>{subj}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Button to open complete syllabus modal */}
                    <button
                      type="button"
                      onClick={() => setSelectedBranchForModal(careerRecommendation.recommended_branch)}
                      className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Full 4-Year Curriculum & Career Salary Breakdown</span>
                    </button>

                    {/* Alternative branches */}
                    {careerRecommendation.alternative_branches.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <span className="text-[11px] font-bold text-slate-600 block">
                          Other Suitable Pathways for {selectedCareerTitle}:
                        </span>
                        <div className="flex flex-col gap-1.5">
                          {careerRecommendation.alternative_branches.map((alt, idx) => (
                            <div
                              key={idx}
                              className="p-2 rounded-lg text-[11px] bg-slate-50 text-slate-700 border border-slate-200"
                            >
                              <span className="font-bold text-indigo-900">{alt.degree_type} in {alt.branch_name}:</span> {alt.reason}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Free YouTube Learning Foundations for this Career's Degree/Branch */}
                {careerRecommendation.free_youtube_foundations && careerRecommendation.free_youtube_foundations.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-bold text-slate-900">
                        100% Free Video Foundations for this Pathway:
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {careerRecommendation.free_youtube_foundations.map((yt, idx) => (
                        <a
                          key={idx}
                          href={yt.youtube_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-xl bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-200 text-xs space-y-1 group transition-colors block"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                              {yt.title}
                            </span>
                            <span className="text-[10px] text-emerald-700 font-mono bg-emerald-100 px-1.5 py-0.2 rounded font-semibold shrink-0">
                              {yt.duration}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1">
                            {yt.channel} • {yt.syllabus_focus}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}
        </>
      )}

      {/* ========================================================================= */}
      {/* EXPLORE ALL UNDERGRADUATE DEGREES (DIRECT SELECTION TO VIEW DETAILS)      */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-serif-display text-base sm:text-lg font-bold text-slate-900">
                Explore All Undergraduate Bachelor Degrees
              </h3>
              <p className="text-xs text-slate-500">
                Choose any degree below to view its complete detail page, college cutoffs, and 4-year curriculum:
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200">
            {BACHELOR_DEGREES_DATABASE.length} Degrees Available
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BACHELOR_DEGREES_DATABASE.map(deg => (
            <button
              key={deg.id}
              type="button"
              onClick={() => onSelectDegreeDetail && onSelectDegreeDetail(deg.id)}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-400 text-left transition-all cursor-pointer flex flex-col justify-between gap-3 group shadow-2xs"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                    {deg.category}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-slate-500">
                    {deg.duration_years} Years
                  </span>
                </div>
                <h4 className="font-serif-display font-bold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors">
                  {deg.degree_type}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-2">
                  {deg.full_title}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-500 font-medium">
                  {deg.branch_ids.length} Majors
                </span>
                <span className="text-[11px] font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* BRANCH DEEP DIVE MODAL VIEWER */}
      {selectedBranchForModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in"
          onClick={() => setSelectedBranchForModal(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {selectedBranchForModal.degree_type} • {selectedBranchForModal.duration_years} Years
                </span>
                <h3 className="text-xl font-bold font-serif-display text-slate-900 mt-1">
                  {selectedBranchForModal.branch_name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedBranchForModal.category}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBranchForModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <div>
                <h5 className="font-bold text-slate-900 mb-1">Branch Overview</h5>
                <p className="text-slate-600">{selectedBranchForModal.overview}</p>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 mb-1.5">Core 4-Year College Subjects</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedBranchForModal.core_college_subjects.map((s, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 mb-1.5">Career Outcomes & Starting Salaries</h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {selectedBranchForModal.top_career_outcomes.map((co, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="font-bold text-slate-900 block truncate">{co.title}</span>
                      <span className="text-[11px] text-emerald-600 font-mono font-bold">{co.avg_starting_salary}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 mb-1.5">High School Stream & Entrance Exams</h5>
                <p className="text-slate-600">
                  <strong>Recommended Streams:</strong> {selectedBranchForModal.recommended_streams.join(', ')}
                </p>
                <p className="text-slate-600 mt-1">
                  <strong>Entrance Exams:</strong> {selectedBranchForModal.entrance_exams.join(', ')}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedBranchForModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-semibold text-xs cursor-pointer hover:bg-slate-800 transition-colors"
              >
                Close Curriculum
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SAVED DEGREES MODAL (SQLite database.db) */}
      {showSavedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shadow-xs">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base font-serif-display">
                    Saved Degrees & Branches
                  </h3>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Database className="w-3 h-3 text-indigo-500" />
                    <span>Stored in SQLite (database.db)</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSavedModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3 flex-1 pr-1">
              {savedDegrees.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700">No saved degrees yet</p>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Click "Save Degree" on any degree recommendation card to bookmark it in SQLite.
                  </p>
                </div>
              ) : (
                savedDegrees.map((saved, idx) => (
                  <div
                    key={saved.id || idx}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                        <h4 className="text-sm font-bold text-slate-900">
                          {saved.degreeTitle}
                        </h4>
                      </div>
                      {saved.branchName && (
                        <p className="text-xs text-indigo-700 font-medium pl-6">
                          Branch / Major: {saved.branchName}
                        </p>
                      )}
                      <span className="text-[10px] text-slate-400 pl-6 block font-mono">
                        Saved in database.db: {saved.savedAt ? new Date(saved.savedAt).toLocaleDateString() : 'Active'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveDegree(saved.degreeId)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                      title="Remove bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500">
                Total: {savedDegrees.length} Saved {savedDegrees.length === 1 ? 'Degree' : 'Degrees'}
              </span>
              <button
                type="button"
                onClick={() => setShowSavedModal(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
