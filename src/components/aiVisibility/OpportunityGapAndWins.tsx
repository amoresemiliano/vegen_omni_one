import React from 'react';
import { OpportunityGapGroup, WinArea } from '../../mockData/aiVisibility';
import { ShieldAlert, CheckCircle2, TrendingUp, Sparkles, Award, ArrowUpRight } from 'lucide-react';

interface OpportunityGapAndWinsProps {
  opportunityGaps: OpportunityGapGroup[];
  winAreas: WinArea[];
}

export const OpportunityGapAndWins: React.FC<OpportunityGapAndWinsProps> = ({
  opportunityGaps,
  winAreas,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* WHERE YOU ARE INVISIBLE (Opportunity Gap) */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 pb-3 border-b border-[#1E2A45]">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">WHERE YOU ARE INVISIBLE</h3>
              <p className="text-xs text-slate-400">High-intent categories where competitors dominate AI answers</p>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            {opportunityGaps.map((og) => (
              <div
                key={og.id}
                className="p-3.5 bg-[#121A2D] rounded-xl border border-[#1E2A45] flex items-center justify-between gap-4 hover:border-rose-500/30 transition-colors"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white truncate">{og.topic}</span>
                    <span className="text-[10px] text-slate-400 font-medium">({og.promptsCount} prompts)</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{og.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-black text-rose-400">{og.score}/100</div>
                    <div className="text-[9px] text-slate-500 uppercase font-semibold">Visibility</div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-1 rounded ${
                      og.estimatedOpportunity === 'High'
                        ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                        : og.estimatedOpportunity === 'Medium'
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        : 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                    }`}
                  >
                    {og.estimatedOpportunity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[10px] text-slate-500 italic pt-2 border-t border-[#1E2A45]">
          * Estimated Opportunity represents relative AI intelligence signal potential, not financial revenue projections.
        </p>
      </div>

      {/* WHERE AI ALREADY RECOGNIZES YOU (Wins) */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 pb-3 border-b border-[#1E2A45]">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">WHERE AI ALREADY RECOGNIZES YOU</h3>
              <p className="text-xs text-slate-400">Established brand authority & positive citation clusters</p>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            {winAreas.map((win) => (
              <div
                key={win.id}
                className="p-3.5 bg-[#121A2D] rounded-xl border border-[#1E2A45] flex items-start justify-between gap-4 hover:border-emerald-500/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{win.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{win.description}</p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold shrink-0">
                  {win.stat}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/20 text-xs text-emerald-300 flex items-center justify-between">
          <span>Leverage existing brand strengths into technical Passivhaus authority</span>
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
        </div>
      </div>
    </div>
  );
};
