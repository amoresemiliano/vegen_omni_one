import React from 'react';
import { Building2, MapPin, Calendar, HelpCircle, ShieldCheck, Sparkles, Sliders } from 'lucide-react';

interface AIVisibilityHeaderProps {
  timeframe: string;
  setTimeframe: (tf: string) => void;
  onOpenMethodology: () => void;
  selectedEngineFilter: string | null;
  onClearEngineFilter: () => void;
}

export const AIVisibilityHeader: React.FC<AIVisibilityHeaderProps> = ({
  timeframe,
  setTimeframe,
  onOpenMethodology,
  selectedEngineFilter,
  onClearEngineFilter,
}) => {
  return (
    <div className="bg-[#0D1322] border-b border-[#1E2A45] px-6 py-6 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left Section: Title & Subtitle */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-500/10">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">AI Visibility</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Intelligence Module
            </span>

            {selectedEngineFilter && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-2">
                Filtered by: <strong className="font-semibold text-white">{selectedEngineFilter}</strong>
                <button
                  onClick={onClearEngineFilter}
                  className="hover:text-white text-purple-400 transition-colors ml-1"
                  title="Clear filter"
                >
                  ✕
                </button>
              </span>
            )}
          </div>

          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
            Understand how AI engines see, mention and recommend your business.
          </p>

          {/* Context Badges */}
          <div className="flex items-center gap-4 text-xs text-slate-400 pt-1 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-300 font-medium">
              <Building2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Nova Hábitat</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400 font-normal">Real Estate Development</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>Madrid, Spain</span>
            </div>
          </div>
        </div>

        {/* Right Section: Controls & Status */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Status Metrics Pills */}
          <div className="flex items-center gap-2 text-xs bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45]/80 text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-semibold text-white">86</span>
              <span className="text-slate-400">strategic prompts monitored</span>
            </div>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-cyan-400">7</span>
              <span className="text-slate-400">AI engines</span>
            </div>
          </div>

          {/* Timeframe Selector */}
          <div className="relative">
            <div className="flex items-center gap-1.5 bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45] text-xs font-medium text-slate-200">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none cursor-pointer pr-2"
              >
                <option value="Last 30 Days" className="bg-[#0D1322] text-slate-200">
                  Last 30 Days
                </option>
                <option value="Last 60 Days" className="bg-[#0D1322] text-slate-200">
                  Last 60 Days
                </option>
                <option value="Last 90 Days" className="bg-[#0D1322] text-slate-200">
                  Last 90 Days
                </option>
              </select>
            </div>
          </div>

          {/* Methodology Button */}
          <button
            onClick={onOpenMethodology}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#162036] hover:bg-[#1E2C4A] border border-[#26375A] text-slate-300 hover:text-white text-xs font-medium transition-colors shadow-sm"
            title="How Vegen measures AI Visibility"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Methodology</span>
          </button>
        </div>
      </div>
    </div>
  );
};
