import React, { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, 
  GraduationCap, 
  Clock, 
  BookOpen, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck, 
  Building2, 
  Briefcase, 
  ChevronRight, 
  FileText, 
  Check, 
  Share2, 
  Youtube, 
  Layers, 
  Lightbulb, 
  Database,
  Search,
  Compass
} from 'lucide-react';
import { 
  BachelorDegree, 
  BachelorBranch, 
  BACHELOR_DEGREES_DATABASE, 
  getDegreeById, 
  getBranchesForDegree, 
  findDegreeByQuery 
} from '../data/bachelorDegreesData';
import { UserProfile } from '../types';

interface DegreeDetailPageProps {
  degreeIdentifier: string; // can be id like 'deg_btech', name like 'B.Tech / B.E.', or branch id
  initialBranchId?: string;
  userProfile?: UserProfile | null;
  onBack: () => void;
  onSelectDegree: (degreeId: string) => void;
}

export function DegreeDetailPage({
  degreeIdentifier,
  initialBranchId,
  userProfile,
  onBack,
  onSelectDegree
}: DegreeDetailPageProps) {
  // Resolve degree & default branch
  const resolved = useMemo(() => {
    return findDegreeByQuery(degreeIdentifier) || {
      degree: BACHELOR_DEGREES_DATABASE[0],
      defaultBranch: undefined
    };
  }, [degreeIdentifier]);

  const activeDegree: BachelorDegree = resolved.degree;
  const branches = useMemo(() => getBranchesForDegree(activeDegree), [activeDegree]);

  // Selected Branch state
  const [selectedBranchId, setSelectedBranchId] = useState<string>(() => {
    if (initialBranchId && branches.some(b => b.id === initialBranchId)) {
      return initialBranchId;
    }
    if (resolved.defaultBranch && branches.some(b => b.id === resolved.defaultBranch?.id)) {
      return resolved.defaultBranch.id;
    }
    return branches[0]?.id || '';
  });

  // Sync selected branch if degree changes
  useEffect(() => {
    if (initialBranchId && branches.some(b => b.id === initialBranchId)) {
      setSelectedBranchId(initialBranchId);
    } else if (branches.length > 0 && !branches.some(b => b.id === selectedBranchId)) {
      setSelectedBranchId(branches[0].id);
    }
  }, [activeDegree.id, initialBranchId, branches]);

  const activeBranch: BachelorBranch | undefined = useMemo(() => {
    return branches.find(b => b.id === selectedBranchId) || branches[0];
  }, [branches, selectedBranchId]);

  // Tab state: 'branches' | 'colleges' | 'admissions' | 'careers'
  const [activeTab, setActiveTab] = useState<'branches' | 'colleges' | 'admissions' | 'careers'>('branches');

  // Bookmark / SQLite saved degrees state
  const [savedDegrees, setSavedDegrees] = useState<{ degreeId: string; degreeTitle: string; branchName: string }[]>([]);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<string | null>(null);

  // Load saved degrees from SQLite on mount
  useEffect(() => {
    const userId = userProfile?.user_id || 'anonymous';
    fetch(`/api/user/saved-degrees/${userId}`)
      .then(res => res.json())
      .then(data => {
        if (data.savedDegrees) {
          setSavedDegrees(data.savedDegrees);
        }
      })
      .catch(() => {});
  }, [userProfile?.user_id]);

  const isSaved = useMemo(() => {
    return savedDegrees.some(d => d.degreeId === activeDegree.id || d.degreeId === activeDegree.degree_type);
  }, [savedDegrees, activeDegree]);

  const handleToggleSave = async () => {
    const userId = userProfile?.user_id || 'anonymous';
    const branchName = activeBranch?.branch_name || 'All Specializations';

    if (isSaved) {
      try {
        await fetch('/api/user/saved-degrees', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, degreeId: activeDegree.id })
        });
        setSavedDegrees(prev => prev.filter(d => d.degreeId !== activeDegree.id && d.degreeId !== activeDegree.degree_type));
        setSaveSuccessNotice('Removed from your saved degrees');
        setTimeout(() => setSaveSuccessNotice(null), 3000);
      } catch (e) {
        console.error(e);
      }
    } else {
      try {
        await fetch('/api/user/saved-degrees', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            degreeId: activeDegree.id,
            degreeTitle: activeDegree.full_title,
            branchName
          })
        });
        setSavedDegrees(prev => [...prev, {
          degreeId: activeDegree.id,
          degreeTitle: activeDegree.full_title,
          branchName
        }]);
        setSaveSuccessNotice('✓ Saved into your SQLite profile database!');
        setTimeout(() => setSaveSuccessNotice(null), 3500);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setSaveSuccessNotice('✓ Degree page link copied to clipboard!');
      setTimeout(() => setSaveSuccessNotice(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans pb-16">
      
      {/* ========================================================================= */}
      {/* TOP NAVIGATION / BREADCRUMB BAR                                           */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition-all cursor-pointer shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Recommendations</span>
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
              <span className="cursor-pointer hover:text-slate-800" onClick={onBack}>Dashboard</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-700 font-semibold">{activeDegree.degree_type}</span>
            </div>
          </div>

          {/* Quick Degree Switcher dropdown & Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 text-xs text-slate-500">
              <span className="font-medium mr-1">Switch Degree:</span>
              <select
                value={activeDegree.id}
                onChange={(e) => onSelectDegree(e.target.value)}
                className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 cursor-pointer"
              >
                {BACHELOR_DEGREES_DATABASE.map(deg => (
                  <option key={deg.id} value={deg.id}>
                    {deg.degree_type} ({deg.category})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-medium transition-all cursor-pointer shadow-2xs"
              title="Share degree link"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleToggleSave}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
                isSaved
                  ? 'bg-amber-100 text-amber-900 border border-amber-300 font-bold'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 border border-indigo-600'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-amber-600" />
                  <span>Saved in Profile</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Save Degree</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Temporary Notification Banner */}
        {saveSuccessNotice && (
          <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-1.5 text-center transition-all animate-fade-in flex items-center justify-center gap-2">
            <Check className="w-3.5 h-3.5" />
            <span>{saveSuccessNotice}</span>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* MAIN CONTENT CONTAINER                                                    */}
      {/* ========================================================================= */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* ========================================================================= */}
        {/* HERO SECTION                                                              */}
        {/* ========================================================================= */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
          {/* Subtle decorative background gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-50/80 via-transparent to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />
          
          <div className="relative space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-900 border border-indigo-200 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  {activeDegree.category}
                </span>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {activeDegree.duration_years} Years Undergraduate Program
                </span>

                {activeDegree.eligible_streams.map((stream, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Eligible: {stream}
                  </span>
                ))}
              </div>

              <span className="text-xs font-mono font-bold text-slate-500">
                Undergraduate Bachelor's Degree
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-serif-display text-slate-900 tracking-tight leading-tight">
                {activeDegree.full_title}
              </h1>
              <p className="text-sm font-semibold text-indigo-600 mt-1">
                Degree Code / Designation: <span className="font-mono">{activeDegree.degree_type}</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
              {activeDegree.description}
            </p>

            {/* Core focus banner */}
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-indigo-950 uppercase tracking-wider block">
                  Core Intellectual Focus & Competency Matrix:
                </span>
                <p className="text-xs sm:text-sm text-indigo-900 font-medium mt-0.5 leading-relaxed">
                  {activeDegree.key_focus}
                </p>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Duration & Semesters
                </span>
                <p className="text-sm sm:text-base font-bold text-slate-900 font-mono mt-0.5">
                  {activeDegree.duration_years} Years • {Math.round(activeDegree.duration_years * 2)} Semesters
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Specialized Branches
                </span>
                <p className="text-sm sm:text-base font-bold text-indigo-700 font-mono mt-0.5">
                  {branches.length} Majors Available
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Avg Starting Salary
                </span>
                <p className="text-sm sm:text-base font-bold text-emerald-700 font-mono mt-0.5">
                  {activeBranch?.top_career_outcomes[0]?.avg_starting_salary || '$85,000 - $125,000'}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  Industry Demand
                </span>
                <p className="text-sm sm:text-base font-bold text-indigo-600 mt-0.5 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  Very High / Expanding
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* NAVIGATION TABS                                                           */}
        {/* ========================================================================= */}
        <div className="flex border-b border-slate-200 gap-2 sm:gap-4 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab('branches')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'branches'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Majors & 4-Year Syllabus ({branches.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('colleges')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'colleges'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Top Tier Colleges & Cutoffs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('admissions')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'admissions'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Admissions & Entrance Exams</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('careers')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'careers'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Career Outcomes & Progression</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: MAJORS, SYLLABUS & FREE YOUTUBE COURSES                             */}
        {/* ========================================================================= */}
        {activeTab === 'branches' && (
          <section className="space-y-6 animate-fade-in">
            
            {/* Branch Selector Pills */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Select a College Branch / Specialization:
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  Click any branch to inspect syllabus & courses
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {branches.map(branch => {
                  const isSelected = selectedBranchId === branch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setSelectedBranchId(branch.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-600/30'
                          : 'bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200'
                      }`}
                    >
                      <span>{branch.branch_name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Branch Deep Dive */}
            {activeBranch && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-8">
                
                {/* Branch Header */}
                <div className="border-b border-slate-100 pb-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-600 uppercase">
                      Specialized Major
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">
                      Top Career Fit
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900">
                    {activeBranch.branch_name}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed">
                    {activeBranch.tagline}
                  </p>
                </div>

                {/* Overview & Why Fits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-indigo-600" />
                      Academic & Engineering Overview:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeBranch.overview}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2">
                    <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-indigo-600" />
                      Why This Major Fits Your Passions:
                    </span>
                    <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
                      {activeBranch.why_fits_interests}
                    </p>
                  </div>
                </div>

                {/* 4-YEAR SEMESTER-BY-SEMESTER CURRICULUM BREAKDOWN */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600" />
                      <h3 className="text-base sm:text-lg font-bold font-serif-display text-slate-900">
                        Complete Undergraduate 4-Year Curriculum & Core Subjects
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      Standard UGC / AICTE / ABET Accredited Syllabus
                    </span>
                  </div>

                  {/* 4 Years Matrix Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Year 1 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                          Year 1 (Sem 1 & 2)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                          Foundations
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">
                        Scientific & Engineering Basics
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                        <li>Engineering Mathematics (Calculus, Linear Algebra)</li>
                        <li>Physics & Computational Laboratory</li>
                        <li>Introduction to Programming & Logic</li>
                        <li>Basic Electrical & Electronics</li>
                        <li>Engineering Graphics & Prototyping</li>
                      </ul>
                    </div>

                    {/* Year 2 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                          Year 2 (Sem 3 & 4)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                          Core Dept
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">
                        Department Fundamentals
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                        {activeBranch.core_college_subjects.slice(0, 3).map((sub, idx) => (
                          <li key={idx} className="font-medium text-slate-700">{sub}</li>
                        ))}
                        <li>Discrete Mathematics / Departmental Science</li>
                        <li>Hardware & Architecture Systems</li>
                      </ul>
                    </div>

                    {/* Year 3 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                          Year 3 (Sem 5 & 6)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                          Advanced
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">
                        Advanced Systems & Electives
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                        {activeBranch.core_college_subjects.slice(3, 6).map((sub, idx) => (
                          <li key={idx} className="font-medium text-slate-700">{sub}</li>
                        ))}
                        <li>Professional Department Electives</li>
                        <li>Mini Industry Design Project</li>
                      </ul>
                    </div>

                    {/* Year 4 */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">
                          Year 4 (Sem 7 & 8)
                        </span>
                        <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                          Capstone
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800">
                        Industry Internship & Thesis
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                        <li>Full-Year Capstone Graduation Project</li>
                        <li>6-Month Industry Practicum / Internship</li>
                        <li>Advanced Specialization Seminars</li>
                        <li>Patent Filing & Research Publication</li>
                        <li>Campus Placement & Final Recruitment</li>
                      </ul>
                    </div>
                  </div>

                  {/* Emerging specializations pills */}
                  {activeBranch.emerging_specializations.length > 0 && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mt-4">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Emerging Industry Sub-Specializations you can pursue in this major:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {activeBranch.emerging_specializations.map((spec, sIdx) => (
                          <span key={sIdx} className="px-3 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200">
                            ★ {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 100% FREE YOUTUBE FOUNDATIONAL COURSES */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Youtube className="w-5 h-5 text-red-600" />
                      <h3 className="text-base sm:text-lg font-bold font-serif-display text-slate-900">
                        100% Free Foundational Courses & YouTube Playlists
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                      Zero Cost • High School to University Bridge
                    </span>
                  </div>

                  <p className="text-xs text-slate-600">
                    High school students can begin preparing right away without paying for any coaching or textbooks. These full university-grade tutorials cover the exact introductory syllabus:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeBranch.free_youtube_foundations.map((yt, idx) => (
                      <div key={idx} className="p-4 rounded-2xl border border-slate-200 hover:border-red-300 hover:bg-slate-50/80 transition-all space-y-3 bg-white shadow-2xs">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="p-2 rounded-xl bg-red-100 text-red-700">
                              <Youtube className="w-4 h-4" />
                            </span>
                            <div>
                              <span className="text-[11px] font-bold text-slate-500 block">
                                {yt.channel}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                                {yt.title}
                              </h4>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 shrink-0">
                            {yt.duration}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <span className="font-semibold text-slate-800">Syllabus Focus: </span>
                          {yt.syllabus_focus}
                        </p>

                        <a
                          href={yt.youtube_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg border border-red-200 transition-colors w-full justify-center"
                        >
                          <Youtube className="w-3.5 h-3.5 text-red-600" />
                          <span>Watch Free Full Course on YouTube</span>
                          <ExternalLink className="w-3 h-3 text-red-500" />
                        </a>
                      </div>
                    ))}
                  </div>

                  {/* University Starter Course Free Audit */}
                  {activeBranch.free_starter_course && (
                    <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider block">
                          Official University Starter Course (Free Audit)
                        </span>
                        <h4 className="text-sm font-bold text-indigo-950">
                          {activeBranch.free_starter_course.title}
                        </h4>
                        <span className="text-xs text-indigo-800">
                          Provider: {activeBranch.free_starter_course.provider}
                        </span>
                      </div>

                      <a
                        href={activeBranch.free_starter_course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-bold transition-all inline-flex items-center gap-1.5 shrink-0"
                      >
                        <span>Access Free Course</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Top Career Outcomes for this branch */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-base sm:text-lg font-bold font-serif-display text-slate-900 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-indigo-600" />
                    Top Career Outcomes from {activeBranch.branch_name}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeBranch.top_career_outcomes.map((co, cIdx) => (
                      <div key={cIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Outcome #{cIdx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 font-serif-display">
                          {co.title}
                        </h4>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-mono font-bold text-emerald-700">
                            {co.avg_starting_salary}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                            {co.growth_outlook} Growth
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: TOP COLLEGES & UNIVERSITIES                                        */}
        {/* ========================================================================= */}
        {activeTab === 'colleges' && (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900">
                Top Colleges & Universities Offering {activeDegree.degree_type}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Premier recognized institutions with world-class faculty, accredited labs, and top-tier placement records:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(activeDegree.top_colleges || []).map((col, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 hover:border-indigo-300 transition-all space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                        Ranked Institution #{idx + 1}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 font-serif-display">
                        {col.name}
                      </h3>
                      <span className="text-xs text-slate-500">
                        📍 {col.location}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-800 shrink-0 border border-indigo-200">
                      {col.nirf_tier}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Average Starting Package:</span>
                    <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {col.avg_package}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Admission guidance notice */}
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3">
              <Award className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-amber-950 uppercase tracking-wider block">
                  Important Note for High School Students:
                </span>
                <p className="text-xs text-amber-900 mt-0.5 leading-relaxed">
                  Admission to Tier 1 institutions is merit-based through national exams. State quota seats and centralized counseling allow students with varied percentiles to obtain seats in accredited universities.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: ADMISSIONS, ENTRANCE EXAMS & ELIGIBILITY                           */}
        {/* ========================================================================= */}
        {activeTab === 'admissions' && (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900">
                Admission Pathways & Target Entrance Examinations
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Everything high school students need to know to qualify and gain admission into {activeDegree.degree_type}:
              </p>
            </div>

            {/* High School Prerequisites */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                12th Board Eligibility Requirements:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {activeDegree.eligibility_criteria || "10+2 from a recognized educational board with required core subjects."}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeDegree.eligible_streams.map((stream, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 border border-slate-300">
                    Required Stream: {stream}
                  </span>
                ))}
              </div>
            </div>

            {/* Target Entrance Exams */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Top Entrance Exams to Prepare:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {activeBranch?.entrance_exams.map((exam, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-1">
                    <span className="text-[10px] font-mono font-bold text-indigo-700 block">Exam #{idx + 1}</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{exam}</h4>
                    <span className="text-[10px] text-slate-500 font-medium block">National / State Level</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comprehensive Admission Process Description */}
            <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2">
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">
                Centralized Admission & Counselling Procedure:
              </span>
              <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
                {activeDegree.admission_process || "Students register for national entrance exams, participate in centralized choice filling, and secure seats based on rank percentiles."}
              </p>
            </div>

            {/* Preparation Roadmap */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                2-Year Timeline Roadmap for High School Students:
              </span>
              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-indigo-600 shrink-0">Grade 11:</span>
                  <span>Master fundamental concepts in core subjects. Build consistent problem-solving speed without test anxiety.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-indigo-600 shrink-0">Grade 12 (Term 1):</span>
                  <span>Complete board syllabus early. Begin solving previous 10 years' entrance exam papers.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-indigo-600 shrink-0">Exam Season:</span>
                  <span>Appear for Session 1 / Prelims exams, evaluate weak areas, and fine-tune branch preferences.</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: CAREER OUTCOMES & PROGRESSION                                      */}
        {/* ========================================================================= */}
        {activeTab === 'careers' && (
          <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4 space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900">
                Career Horizons & Professional Growth with {activeDegree.degree_type}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Long-term industry trajectories, job roles, and higher-education opportunities available after graduation:
              </p>
            </div>

            {/* Roles list */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Immediate Post-Graduation Career Roles:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {(activeDegree.career_horizons || []).map((role, rIdx) => (
                  <div key={rIdx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center shrink-0 text-xs">
                      #{rIdx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Progression Ladder */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                10-Year Career Progression Ladder:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-indigo-600 block">Years 0 - 2</span>
                  <p className="font-bold text-slate-900">Associate / Junior Specialist</p>
                  <p className="text-slate-600">Foundational domain mastery, executing under mentorship.</p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-indigo-600 block">Years 3 - 5</span>
                  <p className="font-bold text-slate-900">Mid-Level Professional</p>
                  <p className="text-slate-600">Leading modules, end-to-end design, and client/product deliverables.</p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-indigo-600 block">Years 6 - 8</span>
                  <p className="font-bold text-slate-900">Senior Lead / Manager</p>
                  <p className="text-slate-600">Architecture choices, strategic budgeting, and hiring direction.</p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-1">
                  <span className="font-bold text-indigo-600 block">Years 9+</span>
                  <p className="font-bold text-slate-900">Director / Principal / Founder</p>
                  <p className="text-slate-600">Executive ownership, industry innovation, and venture creation.</p>
                </div>
              </div>
            </div>

            {/* Higher Education Pathways */}
            <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2">
              <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider block">
                Higher Studies & International Master's Options:
              </span>
              <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
                Graduates of {activeDegree.degree_type} are globally recognized for direct admission into MS (USA, Germany, UK), M.Tech (GATE examination), MBA (CAT/GMAT), or specialized Ph.D. fellowships.
              </p>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* EXPLORE OTHER BACHELOR DEGREES (1-CLICK NAVIGATION)                       */}
        {/* ========================================================================= */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-lg font-bold font-serif-display text-slate-900">
                Explore All Other Bachelor Degrees
              </h3>
              <p className="text-xs text-slate-500">
                Click any degree below to view its complete detail page, syllabus, and college roadmap:
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-indigo-600">
              {BACHELOR_DEGREES_DATABASE.length} Degrees Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {BACHELOR_DEGREES_DATABASE.map(deg => {
              const isCurrent = deg.id === activeDegree.id;
              return (
                <button
                  key={deg.id}
                  type="button"
                  onClick={() => onSelectDegree(deg.id)}
                  disabled={isCurrent}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isCurrent
                      ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-500/30 opacity-90 cursor-default'
                      : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-2xs'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                        {deg.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {deg.duration_years} Yrs
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 font-serif-display leading-tight">
                      {deg.degree_type}
                    </h4>

                    <p className="text-[11px] text-slate-600 line-clamp-2">
                      {deg.full_title}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500">
                      {deg.branch_ids.length} Majors
                    </span>
                    <span className={`text-[11px] font-bold flex items-center gap-1 ${
                      isCurrent ? 'text-indigo-600' : 'text-slate-700'
                    }`}>
                      {isCurrent ? 'Currently Viewing' : 'View Details →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Back Button Banner */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-all shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Recommendations & Choices</span>
          </button>
        </div>

      </main>

    </div>
  );
}
