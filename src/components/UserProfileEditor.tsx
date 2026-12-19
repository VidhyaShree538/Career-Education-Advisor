import React, { useState } from 'react';
import { UserProfile, UserType, BudgetLevel, WorkMode, RIASECScores } from '../types';
import { User, Shield, Sliders, Briefcase, Plus, X, RotateCcw, Check, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';

interface UserProfileEditorProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onResetProfile: () => void;
  onModifyChoices?: () => void;
}

export const UserProfileEditor: React.FC<UserProfileEditorProps> = ({
  userProfile,
  onUpdateProfile,
  onResetProfile,
  onModifyChoices
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');

  const handleUserTypeChange = (type: UserType) => {
    onUpdateProfile({
      ...userProfile,
      user_type: type,
      current_role: type === 'professional' ? userProfile.current_role : null
    });
  };

  const handleConstraintChange = (field: keyof UserProfile['constraints'], value: any) => {
    onUpdateProfile({
      ...userProfile,
      constraints: {
        ...userProfile.constraints,
        [field]: value
      }
    });
  };

  const handleRiasecChange = (key: keyof RIASECScores, val: number) => {
    onUpdateProfile({
      ...userProfile,
      riasec_scores: {
        ...userProfile.riasec_scores,
        [key]: val
      }
    });
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (!userProfile.skills.includes(newSkill.trim())) {
      onUpdateProfile({
        ...userProfile,
        skills: [...userProfile.skills, newSkill.trim()]
      });
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    onUpdateProfile({
      ...userProfile,
      skills: userProfile.skills.filter(s => s !== skillToRemove)
    });
  };

  const handleAddInterest = () => {
    if (!newInterest.trim()) return;
    if (!userProfile.interests.includes(newInterest.trim())) {
      onUpdateProfile({
        ...userProfile,
        interests: [...userProfile.interests, newInterest.trim()]
      });
    }
    setNewInterest('');
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    onUpdateProfile({
      ...userProfile,
      interests: userProfile.interests.filter(i => i !== interestToRemove)
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden accent-left-border">
      
      {/* Profile Summary Header Bar */}
      <div className="p-4 sm:p-5 bg-slate-50/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center font-bold text-base font-serif-display shadow-xs">
            {userProfile.name ? userProfile.name.charAt(0) : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 font-serif-display">
                {userProfile.name || 'Custom User Profile'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span className="capitalize text-indigo-700 font-semibold bg-indigo-50/60 px-2 py-0.5 rounded border border-indigo-100">
                {userProfile.user_type.replace('_', ' ')}
              </span>
              <span>•</span>
              <span>{userProfile.education_level}</span>
              {userProfile.current_role && (
                <>
                  <span>•</span>
                  <span>Role: {userProfile.current_role}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {onModifyChoices && (
            <button
              onClick={onModifyChoices}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              title="Open full interactive choices & preference survey"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Modify Choices</span>
            </button>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors border border-slate-200 shadow-xs"
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-600" />
            <span>{isExpanded ? 'Collapse Parameters' : 'Quick Tune'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onResetProfile}
            title="Reset to default custom profile"
            className="p-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-200 text-xs transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded Profile Editor Form */}
      {isExpanded && (
        <div className="p-5 bg-slate-50/50 space-y-6 animate-fade-in border-b border-slate-200 text-xs text-slate-700">
          
          {/* User Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Your Name</label>
              <input
                type="text"
                value={userProfile.name}
                onChange={(e) => onUpdateProfile({ ...userProfile, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">User Segment</label>
              <select
                value={userProfile.user_type}
                onChange={(e) => handleUserTypeChange(e.target.value as UserType)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                <option value="school_student">School Student</option>
                <option value="college_student">College Student</option>
                <option value="professional">Working Professional</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Education Level</label>
              <select
                value={userProfile.education_level}
                onChange={(e) => onUpdateProfile({ ...userProfile, education_level: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                <option value="High School">High School</option>
                <option value="Associate's">Associate's Degree</option>
                <option value="Bachelor's">Bachelor's Degree</option>
                <option value="Master's">Master's Degree</option>
                <option value="PhD">PhD</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Current Job / Role</label>
              <input
                type="text"
                value={userProfile.current_role || ''}
                onChange={(e) => onUpdateProfile({ ...userProfile, current_role: e.target.value })}
                placeholder="e.g. Student, Data Analyst"
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>
          </div>

          {/* Skills Tag Management */}
          <div>
            <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1.5">
              User Skills ({userProfile.skills.length})
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {userProfile.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-1 rounded-md text-xs flex items-center gap-1.5 font-medium"
                >
                  {skill}
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Add new skill (e.g. Python, SQL, UI/UX)..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
              />
              <button
                onClick={handleAddSkill}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center gap-1 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* Interests Tag Management */}
          <div>
            <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1.5">
              User Interests ({userProfile.interests.length})
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {userProfile.interests.map((interest, idx) => (
                <span
                  key={idx}
                  className="bg-slate-100 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md text-xs flex items-center gap-1.5 font-medium"
                >
                  {interest}
                  <button
                    onClick={() => handleRemoveInterest(interest)}
                    className="hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Add interest (e.g. Data Science, AI, Design)..."
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddInterest()}
                className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600"
              />
              <button
                onClick={handleAddInterest}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {/* RIASEC Personality Interest Scores (0 - 10) */}
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-indigo-700 mb-3 flex items-center justify-between text-xs uppercase tracking-wider font-serif-display italic">
              <span>Holland RIASEC Interest Profile (0 - 10)</span>
              <span className="text-[10px] text-slate-500 font-normal normal-case font-sans">
                Realistic, Investigative, Artistic, Social, Enterprising, Conventional
              </span>
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {([
                { key: 'R', name: 'Realistic (Hands-on)' },
                { key: 'I', name: 'Investigative (Data)' },
                { key: 'A', name: 'Artistic (Creative)' },
                { key: 'S', name: 'Social (Mentorship)' },
                { key: 'E', name: 'Enterprising (Leadership)' },
                { key: 'C', name: 'Conventional (Ops)' },
              ] as const).map(({ key, name }) => (
                <div key={key}>
                  <div className="flex justify-between font-medium mb-1">
                    <span className="text-slate-600">{name}</span>
                    <span className="text-indigo-600 font-bold font-mono">{userProfile.riasec_scores[key]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={userProfile.riasec_scores[key]}
                    onChange={(e) => handleRiasecChange(key, parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* User Constraints */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Budget Capacity</label>
              <select
                value={userProfile.constraints.budget}
                onChange={(e) => handleConstraintChange('budget', e.target.value as BudgetLevel)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                <option value="Low">Low (&lt; $1,000)</option>
                <option value="Medium">Medium ($1,000 - $10,000)</option>
                <option value="High">High (&gt; $10,000)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Target Timeline</label>
              <select
                value={userProfile.constraints.timeline}
                onChange={(e) => handleConstraintChange('timeline', e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                <option value="3-6 months">3-6 months (Rapid)</option>
                <option value="1 year">1 year (Moderate)</option>
                <option value="2+ years">2+ years (Comprehensive)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Work Mode</label>
              <select
                value={userProfile.constraints.work_mode_preference}
                onChange={(e) => handleConstraintChange('work_mode_preference', e.target.value as WorkMode)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Offline">Offline / On-site</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-semibold text-[11px] uppercase tracking-wider mb-1">Location</label>
              <input
                type="text"
                value={userProfile.constraints.location}
                onChange={(e) => handleConstraintChange('location', e.target.value)}
                placeholder="e.g. Remote, San Francisco"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
