import React from 'react';
import { SubScore } from '../../mockData/commandCenter';
import { Sparkles, TrendingUp, AlertTriangle, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';

interface HeroPresenceScoreProps {
  overallScore: number;
  previousScore: number;
  activeChannels: number;
  totalChannels: number;
  subScores: SubScore[];
}

export const HeroPresenceScore: React.FC<HeroPresenceScoreProps> = ({
  overallScore,
  previousScore,
  activeChannels,
  totalChannels,
  subScores,
}) => {
  const scoreDiff = overallScore - previousScore;

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden border-[#1E2A45]">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Big Score Dial & Coverage (4 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left border-b lg:border-b-0 lg:border-r border-[#1E2A45] pb-8 lg:pb-0 lg:pr-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI EXECUTIVE Footprint INDEX</span>
          </div>

          <div className="flex items-baseline gap-4 mb-2">
            <div className="relative">
              <span className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-cyan-300 tracking-tight">
                {overallScore}
              </span>
              <span className="text-xl md:text-2xl font-bold text-slate-500 ml-1">/100</span>
            </div>

            {scoreDiff !== 0 && (
              <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md ${
                scoreDiff > 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}>
                <TrendingUp className="w-3.5 h-3.5" />
                <span>+{scoreDiff} pts this month</span>
              </div>
            )}
          </div>

          <h2 className="text-lg font-bold text-slate-200 mb-1">
            Digital Presence Score
          </h2>

          <p className="text-sm font-semibold text-cyan-300 mb-6 max-w-md">
            Your business is present on <span className="text-white underline decoration-cyan-500 decoration-2">{activeChannels} of {totalChannels}</span> relevant digital channels.
          </p>

          {/* Channels Found vs Missing Bar */}
          <div className="w-full bg-[#070A12] border border-[#1E2A45] rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Channel Coverage Breakdown</span>
              <span className="text-cyan-400 font-bold">{Math.round((activeChannels / totalChannels) * 100)}% Coverage</span>
            </div>

            {/* Segmented Bar */}
            <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden flex gap-0.5">
              <div className="h-full bg-emerald-400 rounded-l-full" style={{ width: '42%' }} title="18 Active Channels" />
              <div className="h-full bg-cyan-400" style={{ width: '21%' }} title="9 Optimized Channels" />
              <div className="h-full bg-amber-400" style={{ width: '14%' }} title="6 Inconsistent Channels" />
              <div className="h-full bg-rose-500 rounded-r-full" style={{ width: '23%' }} title="7 Missing Channels" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
              <div className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span><strong className="text-white">18</strong> Channels Active</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span><strong className="text-white">9</strong> Fully Optimized</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span><strong className="text-white">6</strong> Inconsistent</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span><strong className="text-white">7</strong> Missing Channels</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: 7 Granular Subscores (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              PRESENCE SUBSCORES & DIMENSIONS
            </h3>
            <span className="text-[11px] text-slate-500">Updated in real-time</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {subScores.map((sub) => {
              const isCritical = sub.status === 'critical';
              const isWarning = sub.status === 'warning';
              const barColor = isCritical
                ? 'bg-rose-500'
                : isWarning
                ? 'bg-amber-400'
                : sub.score >= 80
                ? 'bg-emerald-400'
                : 'bg-cyan-400';

              return (
                <div
                  key={sub.id}
                  className={`p-3 rounded-xl border transition-all ${
                    isCritical
                      ? 'bg-rose-950/20 border-rose-500/40'
                      : isWarning
                      ? 'bg-amber-950/20 border-amber-500/30'
                      : 'bg-[#0A0E1A]/80 border-[#1E2A45] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-200">{sub.label}</span>
                      {isCritical && (
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40">
                          WEAKNESS
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-black text-slate-100">{sub.score}</span>
                      <span className="text-[10px] text-slate-500">/100</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-1.5">
                    <div
                      className={`h-full ${barColor} transition-all duration-500`}
                      style={{ width: `${sub.score}%` }}
                    />
                  </div>

                  <p className="text-[10px] text-slate-400 truncate">
                    {sub.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
