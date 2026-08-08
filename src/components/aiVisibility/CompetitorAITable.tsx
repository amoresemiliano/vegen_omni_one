import React from 'react';
import { CompetitorAIProfile } from '../../mockData/aiVisibility';
import { Users, Trophy, ExternalLink, Activity, Info } from 'lucide-react';

interface CompetitorAITableProps {
  competitors: CompetitorAIProfile[];
}

export const CompetitorAITable: React.FC<CompetitorAITableProps> = ({ competitors }) => {
  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Competitor AI Intelligence</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Observed competitor advantage signals and citation strength across Madrid real estate prompts
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#121A2D] px-3 py-1.5 rounded-lg border border-[#1E2A45]">
          <Info className="w-3.5 h-3.5 text-amber-400" />
          <span>Correlated intelligence signals (non-causal)</span>
        </div>
      </div>

      {/* Competitors List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {competitors.map((comp) => (
          <div
            key={comp.id}
            className="bg-[#121A2D] p-5 rounded-xl border border-[#1E2A45] hover:border-amber-500/40 transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1E2A45]">
                <span className="font-bold text-sm text-white">{comp.name}</span>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  {comp.shareOfVoice}% SOV
                </span>
              </div>

              <div className="space-y-2 py-3 text-xs border-b border-[#1E2A45]">
                <div className="flex justify-between text-slate-400">
                  <span>Prompts Won:</span>
                  <span className="font-semibold text-white">{comp.promptsWon} / 86</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Engines Active:</span>
                  <span className="font-semibold text-cyan-400">{comp.enginesPresent}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Citation Strength:</span>
                  <span className="font-semibold text-emerald-400">{comp.citationStrength}</span>
                </div>
              </div>

              <div className="pt-3">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                  Winning Topic Cluster:
                </span>
                <span className="text-xs font-semibold text-amber-300 block mt-0.5">
                  {comp.winningTopic}
                </span>
              </div>
            </div>

            <div className="p-3 bg-[#0A0E1A] rounded-lg border border-[#1E2A45] text-xs text-slate-300">
              <span className="text-[10px] text-slate-500 font-semibold uppercase block mb-1">
                Observed Advantage Correlation:
              </span>
              <p className="leading-relaxed">{comp.likelyAdvantage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
