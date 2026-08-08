import React from 'react';
import { Sparkles, Sun, TrendingUp, AlertCircle, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ExecutiveBriefProps {
  openOpportunitiesCount: number;
  issuesCount: number;
  pendingApprovalsCount: number;
  onSelectPriority: (priorityCategory: string) => void;
}

export const ExecutiveBrief: React.FC<ExecutiveBriefProps> = ({
  openOpportunitiesCount,
  issuesCount,
  pendingApprovalsCount,
  onSelectPriority,
}) => {
  return (
    <div className="bg-gradient-to-r from-[#0E162B] via-[#0D1322] to-[#121A2D] border border-[#1E2A45] rounded-2xl p-6 shadow-xl space-y-5">
      {/* Greeting Header */}
      <div className="flex items-start gap-3.5 pb-4 border-b border-[#1E2A45]">
        <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/30 shrink-0 mt-0.5">
          <Sun className="w-5 h-5" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white tracking-tight">DAILY EXECUTIVE BRIEF</h2>
            <span className="text-[10px] font-extrabold uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded">
              Synthesized Briefing
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
            “Good morning. I analyzed Nova Hábitat’s digital presence since yesterday. I found{' '}
            <strong className="text-amber-300 font-bold">{openOpportunitiesCount} opportunities</strong>,{' '}
            <strong className="text-rose-400 font-bold">{issuesCount} issues</strong>, and{' '}
            <strong className="text-indigo-300 font-bold">{pendingApprovalsCount} actions requiring approval</strong>.
            The highest-impact opportunity is improving Nova Hábitat’s visibility across AI recommendation queries related to sustainable real estate.”
          </p>
        </div>
      </div>

      {/* Priorities Bar */}
      <div className="space-y-2.5">
        <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
          TODAY’S PRIORITIES
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* Priority 1 */}
          <button
            onClick={() => onSelectPriority('AI Visibility')}
            className="p-3.5 rounded-xl bg-[#121A2D] hover:bg-[#18233C] border border-[#1E2A45] hover:border-cyan-500/40 transition-all text-left group flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30">
                Priority 1
              </span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                AI Visibility
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                3 competitors dominate 8 Passivhaus prompts
              </p>
            </div>
          </button>

          {/* Priority 2 */}
          <button
            onClick={() => onSelectPriority('Local Consistency')}
            className="p-3.5 rounded-xl bg-[#121A2D] hover:bg-[#18233C] border border-[#1E2A45] hover:border-amber-500/40 transition-all text-left group flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                Priority 2
              </span>
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-white group-hover:text-amber-300 transition-colors">
                Local Consistency
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                Showroom hours mismatch on Apple Maps
              </p>
            </div>
          </button>

          {/* Priority 3 */}
          <button
            onClick={() => onSelectPriority('Content Opportunity')}
            className="p-3.5 rounded-xl bg-[#121A2D] hover:bg-[#18233C] border border-[#1E2A45] hover:border-indigo-500/40 transition-all text-left group flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                Priority 3
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-white group-hover:text-indigo-300 transition-colors">
                Content Opportunity
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                LinkedIn educational post outperforming 2.4x
              </p>
            </div>
          </button>

          {/* Priority 4 */}
          <button
            onClick={() => onSelectPriority('Reputation')}
            className="p-3.5 rounded-xl bg-[#121A2D] hover:bg-[#18233C] border border-[#1E2A45] hover:border-emerald-500/40 transition-all text-left group flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Priority 4
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-white group-hover:text-emerald-300 transition-colors">
                Reputation
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                2 new penthouse inquiries on Google
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
