import React from 'react';
import { MatchScoreBreakdown } from '../types';
import { CheckCircle2, AlertTriangle, TrendingUp, Target, HeartHandshake, Zap } from 'lucide-react';

interface MatchBreakdownVisualizerProps {
  breakdown: MatchScoreBreakdown;
  careerTitle: string;
}

export const MatchBreakdownVisualizer: React.FC<MatchBreakdownVisualizerProps> = ({
  breakdown,
  careerTitle
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-indigo-700 bg-indigo-50 border-indigo-200';
    if (score >= 0.6) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-rose-700 bg-rose-50 border-rose-200';
  };

  const getBarColor = (score: number) => {
    if (score >= 0.8) return 'bg-indigo-600';
    if (score >= 0.6) return 'bg-sky-500';
    return 'bg-amber-500';
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm space-y-5 flex flex-col justify-between border border-slate-200">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 font-serif-display flex items-center gap-2">
            <Target className="w-4 h-4 text-indigo-600" />
            Match Breakdown Engine
          </h3>
          <p className="text-xs text-slate-500">
            Algorithmic scoring breakdown for <span className="text-indigo-700 font-semibold">{careerTitle}</span>
          </p>
        </div>

        {breakdown.overall_score !== undefined && (
          <div className={`px-3 py-1 rounded-xl border text-center ${getScoreColor(breakdown.overall_score)}`}>
            <span className="text-[10px] uppercase font-bold tracking-wider block opacity-80">
              Match Score
            </span>
            <span className="text-lg font-black font-mono">
              {(breakdown.overall_score * 100).toFixed(0)}%
            </span>
          </div>
        )}
      </div>

      {/* 4 Score Progress Bars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Skill Overlap */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
              <Zap className="w-3.5 h-3.5 text-indigo-600" /> Skill Overlap
            </span>
            <span className="font-mono font-bold text-indigo-700">
              {(breakdown.skill_overlap * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${getBarColor(breakdown.skill_overlap)} transition-all duration-500`}
              style={{ width: `${breakdown.skill_overlap * 100}%` }}
            />
          </div>
        </div>

        {/* Interest Match */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-sky-600" /> Interest & RIASEC
            </span>
            <span className="font-mono font-bold text-sky-700">
              {(breakdown.interest_match * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${getBarColor(breakdown.interest_match)} transition-all duration-500`}
              style={{ width: `${breakdown.interest_match * 100}%` }}
            />
          </div>
        </div>

        {/* Feasibility */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Feasibility
            </span>
            <span className="font-mono font-bold text-blue-700">
              {(breakdown.feasibility * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${getBarColor(breakdown.feasibility)} transition-all duration-500`}
              style={{ width: `${breakdown.feasibility * 100}%` }}
            />
          </div>
        </div>

        {/* Market Demand */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
              <TrendingUp className="w-3.5 h-3.5 text-purple-600" /> Market Demand
            </span>
            <span className="font-mono font-bold text-purple-700">
              {(breakdown.market_demand * 100).toFixed(0)}%
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${getBarColor(breakdown.market_demand)} transition-all duration-500`}
              style={{ width: `${breakdown.market_demand * 100}%` }}
            />
          </div>
        </div>

      </div>

      {/* Matched Skills vs Skill Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
        
        {/* Matched Skills */}
        <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200">
          <span className="font-semibold text-indigo-700 uppercase text-[10px] tracking-wider flex items-center gap-1.5 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" /> Matched Skills ({breakdown.matched_skills.length})
          </span>
          {breakdown.matched_skills.length === 0 ? (
            <p className="text-slate-400 italic">No direct skill matches yet.</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {breakdown.matched_skills.map((s, idx) => (
                <span
                  key={idx}
                  className="bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-1 rounded-md font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Skill Gaps */}
        <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200">
          <span className="font-semibold text-amber-700 uppercase text-[10px] tracking-wider flex items-center gap-1.5 mb-2">
            <AlertTriangle className="w-3.5 h-3.5" /> Skill Gaps to Close ({breakdown.skill_gaps.length})
          </span>
          {breakdown.skill_gaps.length === 0 ? (
            <p className="text-slate-500 italic">All required skills met!</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {breakdown.skill_gaps.map((s, idx) => (
                <span
                  key={idx}
                  className="bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1 rounded-md font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
