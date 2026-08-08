import React from 'react';
import { Sparkles, ArrowRight, Eye, ShieldAlert, Award, CheckCircle2, Zap } from 'lucide-react';
import { ActionItem } from '../../mockData/unifiedActions';

interface PriorityCardProps {
  title: string;
  badgeText: string;
  badgeType: 'critical' | 'high' | 'medium';
  description: string;
  impactLevel: 'HIGH' | 'MEDIUM';
  observedGapText: string;
  recommendationItems: string[];
  actionItem?: ActionItem;
  onViewAnalysis: () => void;
  onReviewPlan: () => void;
}

export const PriorityCard: React.FC<PriorityCardProps> = ({
  title,
  badgeText,
  badgeType,
  description,
  impactLevel,
  observedGapText,
  recommendationItems,
  onViewAnalysis,
  onReviewPlan,
}) => {
  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-5 shadow-lg hover:border-cyan-500/30 transition-all flex flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#1E2A45]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded border ${
                  badgeType === 'critical'
                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    : badgeType === 'high'
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30'
                }`}
              >
                {badgeText}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">
                Impact: <strong className="text-white">{impactLevel}</strong>
              </span>
            </div>
            <h3 className="text-base font-bold text-white tracking-tight">{title}</h3>
          </div>

          <div className="p-2 rounded-xl bg-[#121A2D] text-cyan-400 border border-[#1E2A45]">
            <Zap className="w-4 h-4 fill-cyan-400/20" />
          </div>
        </div>

        {/* Description & Observed Gap */}
        <p className="text-xs text-slate-300 leading-relaxed">{description}</p>

        <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] text-xs space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">
            Observed Gap / Signal:
          </span>
          <p className="font-semibold text-cyan-300 leading-snug">{observedGapText}</p>
        </div>

        {/* Vegen Recommendations List */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Vegen Recommendation:
          </span>
          <ul className="space-y-1 text-xs text-slate-300">
            {recommendationItems.map((rec, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Buttons */}
      <div className="pt-3 border-t border-[#1E2A45] flex items-center gap-2">
        <button
          onClick={onViewAnalysis}
          className="flex-1 py-2 px-3 rounded-xl bg-[#121A2D] hover:bg-[#1A2642] text-slate-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-[#1E2A45]"
        >
          <Eye className="w-3.5 h-3.5 text-slate-400" />
          <span>VIEW ANALYSIS</span>
        </button>

        <button
          onClick={onReviewPlan}
          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/20 transition-all"
        >
          <span>REVIEW PLAN</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
