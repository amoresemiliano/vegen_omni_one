import React from 'react';
import {
  AlertTriangle,
  TrendingUp,
  PieChart,
  Trophy,
  ArrowRight,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

interface AIVisibilityHeroProps {
  score: number;
  previousScore: number;
  statusText: string;
  evolutionText: string;
  explanation: string;
  shareOfVoice: number;
  topCompetitor: string;
  competitorSoV: number;
  yourPosition: number;
  biggestGap: string;
  onExplorePromptsClick: () => void;
}

export const AIVisibilityHero: React.FC<AIVisibilityHeroProps> = ({
  score,
  previousScore,
  statusText,
  evolutionText,
  explanation,
  shareOfVoice,
  topCompetitor,
  competitorSoV,
  yourPosition,
  biggestGap,
  onExplorePromptsClick,
}) => {
  const gapPts = shareOfVoice - competitorSoV;

  return (
    <div className="bg-[#0A0E1A] border border-[#1E2A45] rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* Background Subtle Gradient Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Main Score Gauge Box */}
        <div className="lg:col-span-5 flex flex-col md:flex-row items-center gap-6 bg-[#0E1526] p-6 rounded-2xl border border-[#1E2B48]/80 shadow-inner">
          {/* Radial Circular Score Display */}
          <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Circle Track */}
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="#1B263B"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Animated Value Arc */}
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="url(#scoreGradient)"
                strokeWidth="10"
                strokeDasharray="263.89"
                strokeDashoffset={263.89 - (263.89 * score) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-4xl font-black text-white tracking-tight">{score}</span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">/ 100</span>
            </div>
          </div>

          {/* Score Info & Evolution */}
          <div className="flex flex-col gap-2.5 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {statusText}
              </span>
            </div>

            <div className="flex items-center gap-1.5 justify-center md:justify-start text-xs font-semibold text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{evolutionText}</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              {explanation}
            </p>
          </div>
        </div>

        {/* Secondary KPI Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Share of Voice Card */}
          <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] flex flex-col justify-between hover:border-cyan-500/40 transition-colors group">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                AI Share of Voice
              </span>
              <PieChart className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>

            <div className="my-3">
              <div className="text-2xl font-black text-white tracking-tight">{shareOfVoice}%</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Market presence in Madrid
              </div>
            </div>

            <div className="pt-2 border-t border-[#1E2B48] flex items-center justify-between text-xs">
              <span className="text-slate-400">Your Position:</span>
              <span className="font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                #{yourPosition}
              </span>
            </div>
          </div>

          {/* Competitor Leader Card */}
          <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] flex flex-col justify-between hover:border-amber-500/40 transition-colors group">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Competitor Leader
              </span>
              <Trophy className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>

            <div className="my-3">
              <div className="text-2xl font-black text-white tracking-tight">{competitorSoV}%</div>
              <div className="text-[11px] text-amber-300/90 font-medium mt-0.5">
                {topCompetitor}
              </div>
            </div>

            <div className="pt-2 border-t border-[#1E2B48] flex items-center justify-between text-xs">
              <span className="text-slate-400">Top SOV Leader</span>
              <span className="font-bold text-amber-400">#1</span>
            </div>
          </div>

          {/* Visibility Gap Card */}
          <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] flex flex-col justify-between hover:border-rose-500/40 transition-colors group">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Leader Gap
              </span>
              <ShieldAlert className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
            </div>

            <div className="my-3">
              <div className="text-2xl font-black text-rose-400 tracking-tight">
                {gapPts} pts
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1" title={biggestGap}>
                {biggestGap}
              </div>
            </div>

            <button
              onClick={onExplorePromptsClick}
              className="pt-2 border-t border-[#1E2B48] flex items-center justify-between text-xs text-cyan-400 hover:text-cyan-300 font-medium group-hover:translate-x-0.5 transition-transform"
            >
              <span>Explore Prompts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
