import React from 'react';
import { RecommendedCareer, MatchScoreBreakdown, EducationProgram } from '../types';
import { Award, ArrowRight } from 'lucide-react';

interface MatchItem {
  career: RecommendedCareer;
  breakdown: MatchScoreBreakdown;
  educationPaths: EducationProgram[];
}

interface TopMatchesGridProps {
  matches: MatchItem[];
  selectedCareerId: string;
  onSelectCareer: (careerId: string) => void;
}

export const TopMatchesGrid: React.FC<TopMatchesGridProps> = ({
  matches,
  selectedCareerId,
  onSelectCareer
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <Award className="w-4 h-4 text-indigo-600" />
          Top Algorithmic Recommendations ({matches.length})
        </h3>
        <span className="text-[11px] text-slate-500 font-sans">Select career to inspect AI Advisor analysis</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {matches.map((item, idx) => {
          const isSelected = selectedCareerId === item.career.career_id;
          const scorePct = ((item.breakdown.overall_score || 0) * 100).toFixed(0);

          return (
            <div
              key={item.career.career_id}
              onClick={() => onSelectCareer(item.career.career_id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-50/80 border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
                  : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                    Rank #{idx + 1}
                  </span>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {scorePct}% Match
                  </span>
                </div>

                <h4 className="font-serif-display font-bold text-slate-900 text-sm mb-1">
                  {item.career.title}
                </h4>

                <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">
                  {item.career.category} • Min. {item.career.min_education_level}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                  Gaps: <strong className="text-amber-600 font-mono">{item.breakdown.skill_gaps.length}</strong>
                </span>

                <span className={`font-semibold flex items-center gap-1 text-[11px] ${
                  isSelected ? 'text-indigo-700' : 'text-slate-500'
                }`}>
                  {isSelected ? 'Active' : 'Inspect'} <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
