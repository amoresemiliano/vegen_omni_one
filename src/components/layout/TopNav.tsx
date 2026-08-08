import React from 'react';
import { Search, Bot, Bell, Sparkles, Building2, ExternalLink } from 'lucide-react';
import { mockBusinessProfile } from '../../mockData/businessProfile';

interface TopNavProps {
  pendingActionsCount: number;
  overallScore: number;
}

export const TopNav: React.FC<TopNavProps> = ({ pendingActionsCount, overallScore }) => {
  return (
    <header className="h-16 bg-[#0A0E1A]/90 backdrop-blur-md border-b border-[#1E2A45] px-6 flex items-center justify-between sticky top-0 z-20 shrink-0">
      {/* Left: Organization & Tagline Badge */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5 bg-[#0F1626] border border-[#1E2A45] px-3 py-1.5 rounded-lg">
          <Building2 className="w-4 h-4 text-cyan-400" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-100">{mockBusinessProfile.name}</span>
            <span className="text-slate-600">•</span>
            <span className="text-[11px] text-slate-400 font-medium">{mockBusinessProfile.industry}</span>
            <span className="text-slate-600">•</span>
            <span className="text-[11px] text-slate-400 font-medium">{mockBusinessProfile.location}, {mockBusinessProfile.country}</span>
          </div>
        </div>

        {/* Live Vegen Agent Observer Status */}
        <div className="hidden xl:flex items-center gap-2 bg-gradient-to-r from-cyan-950/40 to-indigo-950/40 border border-cyan-500/20 px-3 py-1.5 rounded-full text-xs text-cyan-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-semibold text-[11px]">VEGEN AGENT:</span>
          <span className="text-slate-300 text-[11px]">Observing 42 Channels • 1,248 Signals Live</span>
        </div>
      </div>

      {/* Right: Controls & Score Indicator */}
      <div className="flex items-center gap-3">
        {/* Quick Search */}
        <div className="relative hidden md:block w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search channels, prompts, insights..."
            className="w-full bg-[#070A12] border border-[#1E2A45] focus:border-cyan-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Action Pending Pill */}
        <div className="flex items-center gap-2 bg-[#0F1626] border border-[#1E2A45] px-3 py-1.5 rounded-lg text-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-slate-400 text-[11px]">Pending Actions:</span>
          <span className="font-bold text-amber-400">{pendingActionsCount}</span>
        </div>

        {/* Digital Score Badge */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/30 px-3 py-1.5 rounded-lg text-xs">
          <span className="text-slate-400 text-[11px]">Score:</span>
          <span className="font-black text-cyan-400 text-sm">{overallScore}/100</span>
        </div>

        {/* Notifications Icon */}
        <button className="p-2 rounded-lg bg-[#0F1626] border border-[#1E2A45] text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400"></span>
        </button>

        {/* Web Link */}
        <a
          href={mockBusinessProfile.website}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-cyan-400 px-2.5 py-1.5 rounded-lg border border-[#1E2A45] bg-[#0F1626] transition-colors"
        >
          <span>Website</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </header>
  );
};
