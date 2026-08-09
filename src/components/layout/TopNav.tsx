import React from 'react';
import { Search, Bot, Bell, Sparkles, Building2, ExternalLink, Eye, Layers } from 'lucide-react';
import { mockBusinessProfile } from '../../mockData/businessProfile';
import { useUXDepth } from '../../context/UXDepthContext';

interface TopNavProps {
  pendingActionsCount: number;
  overallScore: number;
}

export const TopNav: React.FC<TopNavProps> = ({ pendingActionsCount, overallScore }) => {
  const { uxDepth, setUxDepth, activeTier } = useUXDepth();

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 px-3 md:px-6 flex items-center justify-between sticky top-0 z-20 shrink-0">
      {/* Left: Organization & Tagline Badge */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Mobile VOO Monogram Logo */}
        <div className="md:hidden flex items-center gap-1.5 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-600 via-indigo-600 to-indigo-700 p-0.5 flex items-center justify-center shadow-xs">
            <div className="w-full h-full bg-white rounded-[5px] flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-700 to-indigo-700 font-black text-[10px] tracking-tight">
                VOO
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1 md:px-2.5 md:py-1.5 rounded-lg">
          <Building2 className="w-3.5 h-3.5 text-cyan-700 shrink-0 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-900 truncate max-w-[110px] sm:max-w-none">{mockBusinessProfile.name}</span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="hidden sm:inline text-[11px] text-slate-600 font-medium">{mockBusinessProfile.industry}</span>
          </div>
        </div>

        {/* Live Vegen Agent Observer Status */}
        <div className="hidden xl:flex items-center gap-2 bg-cyan-50/80 border border-cyan-200 px-3 py-1.5 rounded-full text-xs text-cyan-900">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-600"></span>
          </span>
          <Bot className="w-3.5 h-3.5 text-cyan-700" />
          <span className="font-bold text-[11px]">VEGEN AGENT:</span>
          <span className="text-slate-700 text-[11px] font-medium">Observing 42 Channels • 1,248 Signals Live</span>
        </div>
      </div>

      {/* Right: Controls & Score Indicator */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* UX Depth Mode Switcher (Simple View vs Advanced Insights) */}
        <div className="hidden sm:flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => setUxDepth('simple')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all flex items-center gap-1 cursor-pointer ${
              uxDepth === 'simple'
                ? 'bg-white text-cyan-900 shadow-2xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Simple View: Business-focused, clear priorities for non-technical business owners"
          >
            <Eye className="w-3.5 h-3.5 text-cyan-700" />
            <span>Simple</span>
          </button>
          <button
            onClick={() => setUxDepth('advanced')}
            className={`px-2 py-1 rounded-lg font-bold text-[11px] transition-all flex items-center gap-1 cursor-pointer ${
              uxDepth === 'advanced'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Advanced Insights: In-depth technical matrices, citations & SERP evidence"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Avanzado</span>
          </button>
        </div>

        {/* Tier Indicator Pill */}
        <div className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-[10px] font-extrabold text-indigo-900">
          <Sparkles className="w-3 h-3 text-indigo-600" />
          <span>PRO EDITION</span>
        </div>

        {/* Quick Search */}
        <div className="relative hidden xl:block w-52">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search channels..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-cyan-500 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none transition-colors"
          />
        </div>

        {/* Action Pending Pill */}
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
          <span className="text-amber-900 text-[11px] font-medium">Pending:</span>
          <span className="font-bold text-amber-700">{pendingActionsCount}</span>
        </div>

        {/* Digital Score Badge */}
        <div className="flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-3 py-1.5 rounded-lg text-xs">
          <span className="text-cyan-900 text-[11px] font-medium">Score:</span>
          <span className="font-black text-cyan-700 text-sm">{overallScore}/100</span>
        </div>

        {/* Notifications Icon */}
        <button className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-500"></span>
        </button>
      </div>
    </header>
  );
};
