import React from 'react';
import { RecommendedCareer } from '../types';
import { Briefcase, DollarSign, TrendingUp, GraduationCap, Tag, Sparkles } from 'lucide-react';

interface CareerCardProps {
  career: RecommendedCareer;
  isPrimary?: boolean;
}

export const CareerCard: React.FC<CareerCardProps> = ({ career, isPrimary = true }) => {
  const getGrowthBadge = (growth: string) => {
    switch (growth) {
      case 'High':
        return 'bg-indigo-50 border-indigo-200 text-indigo-700';
      case 'Moderate':
        return 'bg-sky-50 border-sky-200 text-sky-700';
      case 'Stable':
        return 'bg-slate-100 border-slate-200 text-slate-700';
      default:
        return 'bg-amber-50 border-amber-200 text-amber-700';
    }
  };

  return (
    <div className={`bg-white rounded-xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between border ${
      isPrimary ? 'accent-left-border border-indigo-200' : 'border-slate-200'
    }`}>
      {isPrimary && (
        <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-bl-xl shadow-xs flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Recommended Role
        </div>
      )}

      <div>
        {/* Category & Title */}
        <div className="mb-4 pr-16">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
            {career.category}
          </span>
          <h2 className="font-serif-display text-2xl font-bold text-slate-900">
            {career.title}
          </h2>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-600 leading-relaxed mb-5">
          {career.description}
        </p>

        {/* Economic Data & Specs */}
        <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-200 mb-5">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">
            Economic Data & Specs
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-slate-500 text-[10px] block uppercase font-medium mb-0.5">Salary Range</span>
              <span className="font-serif-display text-lg font-bold text-slate-900 flex items-center gap-0.5">
                ${(career.salary_range.low / 1000).toFixed(0)}k — ${(career.salary_range.high / 1000).toFixed(0)}k <span className="text-[10px] font-sans text-slate-500 uppercase font-normal ml-0.5">{career.salary_range.currency}</span>
              </span>
            </div>

            <div>
              <span className="text-slate-500 text-[10px] block uppercase font-medium mb-0.5">Growth Outlook</span>
              <span className={`inline-block px-2 py-0.5 rounded border font-bold text-[10px] uppercase tracking-wider ${getGrowthBadge(career.growth_outlook)}`}>
                {career.growth_outlook}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <span className="text-slate-500 text-[10px] block uppercase font-medium mb-0.5">Min. Education</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                {career.min_education_level}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Required Skills & RIASEC Tags */}
      <div className="space-y-3 text-xs pt-2 border-t border-slate-100">
        <div>
          <span className="text-slate-600 font-semibold text-[11px] uppercase tracking-wider block mb-1.5">Required Skill Set</span>
          <div className="flex flex-wrap gap-1">
            {career.required_skills.map((skill, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded text-[11px] font-medium border border-slate-200">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-slate-600 font-semibold text-[11px] uppercase tracking-wider block mb-1.5">RIASEC Profile Codes</span>
          <div className="flex flex-wrap gap-1">
            {career.riasec_tags.map((tag, idx) => (
              <span key={idx} className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded text-[11px] font-mono font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
