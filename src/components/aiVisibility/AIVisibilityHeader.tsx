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
    <div className="bg-white border-b border-slate-200 px-6 py-6 transition-all shadow-2xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left Section: Title & Subtitle */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-cyan-100 border border-cyan-200 flex items-center justify-center text-cyan-800 shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">AI Visibility</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-50 text-cyan-800 border border-cyan-200 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-pulse" />
              Intelligence Module
            </span>

            {selectedEngineFilter && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-2">
                Filtered by: <strong className="font-extrabold text-indigo-900">{selectedEngineFilter}</strong>
                <button
                  onClick={onClearEngineFilter}
                  className="hover:text-indigo-900 text-indigo-600 transition-colors ml-1 cursor-pointer"
                  title="Clear filter"
                >
                  ✕
                </button>
              </span>
            )}
          </div>

          <p className="text-slate-600 text-sm max-w-2xl leading-relaxed font-medium">
            Understand how AI engines see, mention and recommend your business.
          </p>

          {/* Context Badges */}
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-700 font-bold">
              <Building2 className="w-3.5 h-3.5 text-cyan-700" />
              <span>Nova Hábitat</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 font-medium">Real Estate Development</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600 font-medium">
              <MapPin className="w-3.5 h-3.5 text-rose-600" />
              <span>Madrid, Spain</span>
            </div>
          </div>
        </div>

        {/* Right Section: Controls & Status */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Status Metrics Pills */}
          <div className="flex items-center gap-2 text-xs bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 font-medium shadow-2xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-bold text-slate-900">86</span>
              <span className="text-slate-500">strategic prompts monitored</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-cyan-800">7</span>
              <span className="text-slate-500">AI engines</span>
            </div>
          </div>

          {/* Timeframe Selector */}
          <div className="relative">
            <div className="flex items-center gap-1.5 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="bg-transparent text-slate-800 text-xs font-bold focus:outline-none cursor-pointer pr-2"
              >
                <option value="Last 30 Days" className="bg-white text-slate-800">
                  Last 30 Days
                </option>
                <option value="Last 60 Days" className="bg-white text-slate-800">
                  Last 60 Days
                </option>
                <option value="Last 90 Days" className="bg-white text-slate-800">
                  Last 90 Days
                </option>
              </select>
            </div>
          </div>

          {/* Methodology Button */}
          <button
            onClick={onOpenMethodology}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer shadow-2xs"
            title="How Vegen measures AI Visibility"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cyan-700" />
            <span>Methodology</span>
          </button>
        </div>
      </div>
    </div>
  );
};
