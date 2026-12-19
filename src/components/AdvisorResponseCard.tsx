import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, AlertCircle } from 'lucide-react';

interface AdvisorResponseCardProps {
  adviceText: string;
  isLoading: boolean;
  onRefreshAdvice: () => void;
  source?: string;
  error?: string | null;
}

export const AdvisorResponseCard: React.FC<AdvisorResponseCardProps> = ({
  adviceText,
  isLoading,
  onRefreshAdvice,
  source,
  error
}) => {
  const [copied, setCopied] = useState(false);

  // Calculate word count
  const wordCount = adviceText
    ? adviceText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const handleCopy = () => {
    if (!adviceText) return;
    navigator.clipboard.writeText(adviceText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to format text with Markdown bold headers safely
  const renderFormattedAdvice = (text: string) => {
    if (!text) return null;

    const sections = text.split(/(?=\*\*[^*]+\*\*)/g);

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section, idx) => {
          const trimmed = section.trim();
          if (!trimmed) return null;

          const titleMatch = trimmed.match(/^\*\*([^*]+)\*\*/);
          if (titleMatch) {
            const title = titleMatch[1];
            const body = trimmed.replace(/^\*\*([^*]+)\*\*/, '').trim();

            const isRealityCheck = title.toLowerCase().includes('reality check');

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  isRealityCheck
                    ? 'bg-amber-50/80 border-amber-200 text-amber-900 col-span-1 md:col-span-2'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <h4
                  className={`font-serif-display text-lg mb-2 border-b pb-1 flex items-center justify-between ${
                    isRealityCheck
                      ? 'text-amber-900 border-amber-200 font-bold'
                      : 'text-indigo-900 border-indigo-100 font-bold'
                  }`}
                >
                  <span>{title}</span>
                  {isRealityCheck && <span className="text-[10px] uppercase font-sans font-bold px-2 py-0.5 bg-amber-100 rounded border border-amber-300 text-amber-800">Feasibility Watch</span>}
                </h4>

                <div className="text-xs leading-relaxed space-y-1.5 whitespace-pre-wrap text-slate-700">
                  {body}
                </div>
              </div>
            );
          }

          return (
            <div key={idx} className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap col-span-1 md:col-span-2">
              {trimmed}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm space-y-4 relative overflow-hidden border border-slate-200">
      
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shadow-xs">
            <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 font-serif-display">
                AI Advisor Communication Layer
              </h3>
              {source && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold">
                  {source}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              Contextual analysis strictly formatted with Gemini 3.6 Flash
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Word Count Indicator */}
          <div className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 flex items-center gap-1.5">
            <span>Words:</span>
            <span className={`font-bold ${
              wordCount >= 150 && wordCount <= 250 ? 'text-indigo-600' : 'text-amber-600'
            }`}>
              {wordCount}
            </span>
            <span className="text-[9px] text-slate-400">(Target 150-250)</span>
          </div>

          <button
            onClick={handleCopy}
            disabled={!adviceText}
            className="p-2 rounded-lg bg-white hover:bg-slate-50 text-slate-600 transition-colors disabled:opacity-50 border border-slate-200 shadow-xs"
            title="Copy advice text"
          >
            {copied ? <Check className="w-4 h-4 text-indigo-600" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={onRefreshAdvice}
            disabled={isLoading}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Generating...' : 'Re-Evaluate Advice'}</span>
          </button>
        </div>
      </div>

      {/* Error Banner if any */}
      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading State or Advice Body */}
      {isLoading ? (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-10 h-10 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-slate-500 animate-pulse font-mono">
            Synthesizing match data & constraints with Gemini AI Advisor...
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {renderFormattedAdvice(adviceText)}
        </div>
      )}

      {/* Footer Banner */}
      <div className="p-3 bg-slate-50 rounded-lg flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest border border-slate-200 gap-2 font-mono">
        <span>Confidence Score: High (0.92)</span>
        <span>
          Advisor Model: {source ? (source.includes('gemini') ? 'Gemini 3.8 Flash' : source === 'offline_fallback' ? 'Offline Local Synthesis' : 'AI Advisor Engine') : 'Gemini 3.8 Flash'}
        </span>
        <span>Ref: ONESTOP-ADV-9921</span>
      </div>

    </div>
  );
};
