import React from 'react';
import { Bot, ShieldCheck, Zap, Activity, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

interface AgentHeaderProps {
  activeChannelsCount: number;
  signalsAnalyzedCount: number;
  openOpportunitiesCount: number;
  issuesCount: number;
  pendingApprovalsCount: number;
  completedThisWeekCount: number;
}

export const AgentHeader: React.FC<AgentHeaderProps> = ({
  activeChannelsCount,
  signalsAnalyzedCount,
  openOpportunitiesCount,
  issuesCount,
  pendingApprovalsCount,
  completedThisWeekCount,
}) => {
  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-xl space-y-6">
      {/* Title & Status Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1E2A45]">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-400 border border-cyan-500/30 shrink-0 shadow-lg shadow-cyan-500/10">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black text-white tracking-tight">VEGEN AGENT</h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Your autonomous digital strategy layer
            </p>
          </div>
        </div>

        {/* Operating Scope Badges */}
        <div className="flex items-center gap-2 text-xs bg-[#121A2D] px-4 py-2.5 rounded-xl border border-[#1E2A45] text-slate-300">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Operating Scope: <strong>Madrid Regional Portfolio</strong></span>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Monitoring</span>
          <div className="text-base font-black text-white flex items-center gap-1">
            <span>{activeChannelsCount}</span>
            <span className="text-[10px] text-slate-500 font-semibold">channels</span>
          </div>
        </div>

        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Signals Analyzed</span>
          <div className="text-base font-black text-cyan-300 flex items-center gap-1">
            <span>{signalsAnalyzedCount.toLocaleString()}</span>
            <span className="text-[10px] text-slate-500 font-semibold">24h</span>
          </div>
        </div>

        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Open Opportunities</span>
          <div className="text-base font-black text-amber-300">
            {openOpportunitiesCount}
          </div>
        </div>

        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Issues Attention</span>
          <div className="text-base font-black text-rose-400">
            {issuesCount}
          </div>
        </div>

        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Awaiting Approval</span>
          <div className="text-base font-black text-indigo-300">
            {pendingApprovalsCount}
          </div>
        </div>

        <div className="bg-[#121A2D] p-3.5 rounded-xl border border-[#1E2A45] space-y-1">
          <span className="text-slate-400 text-[11px] font-medium block">Completed (7d)</span>
          <div className="text-base font-black text-emerald-400">
            {completedThisWeekCount}
          </div>
        </div>
      </div>
    </div>
  );
};
