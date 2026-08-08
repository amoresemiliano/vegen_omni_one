import React from 'react';
import { Settings, Shield, Sliders, CheckCircle2, Lock, Play, ArrowUpRight, Zap } from 'lucide-react';
import { ActionItem } from '../../mockData/unifiedActions';

interface AgentControlPanelProps {
  actions: ActionItem[];
  onApproveAction: (actionId: string) => void;
  onSelectAction: (action: ActionItem) => void;
}

export const AgentControlPanel: React.FC<AgentControlPanelProps> = ({
  actions,
  onApproveAction,
  onSelectAction,
}) => {
  const pendingApprovals = actions.filter((a) => a.status === 'Waiting Approval');
  const recentCompleted = actions.filter((a) => a.status === 'Completed');

  return (
    <div className="space-y-6">
      {/* Autonomy Level Settings Card */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#1E2A45]">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white tracking-tight">AGENT CONTROL PANEL</h3>
          </div>
          <span className="text-[10px] text-emerald-400 font-extrabold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
            ACTIVE GOVERNANCE
          </span>
        </div>

        {/* Autonomy Matrix */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-[#1E2A45]">
            <span className="text-slate-300 font-medium">Monitoring & Signal Scanning</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              AUTO
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-[#1E2A45]">
            <span className="text-slate-300 font-medium">Analysis & Gap Detection</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              AUTO
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-[#1E2A45]">
            <span className="text-slate-300 font-medium">Draft Strategy & Content Plans</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              AUTO
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-amber-500/30">
            <span className="text-slate-300 font-medium">Public Content Changes</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-500/10 text-amber-300 border border-amber-500/30">
              REQUIRE APPROVAL
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-amber-500/30">
            <span className="text-slate-300 font-medium">Channel Profile Updates</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-500/10 text-amber-300 border border-amber-500/30">
              REQUIRE APPROVAL
            </span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#121A2D] border border-purple-500/30">
            <span className="text-slate-300 font-medium">Advertising & Outreach</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-purple-500/10 text-purple-300 border border-purple-500/30">
              MANUAL ONLY
            </span>
          </div>
        </div>

        {/* Autonomy Level Legend */}
        <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-2 text-[11px] text-slate-400">
          <div className="font-bold text-slate-300 uppercase tracking-wider text-[10px]">
            AUTONOMY LEVEL CLASSIFICATION
          </div>
          <div className="space-y-1 leading-snug">
            <p><strong className="text-emerald-400">Level 1 (Auto):</strong> Read-only monitoring, analysis, draft generation.</p>
            <p><strong className="text-amber-300">Level 2 (Approval Required):</strong> Content publishing, channel updates, schema injection.</p>
            <p><strong className="text-purple-300">Level 3 (Manual / External):</strong> Budget changes, paid campaigns, press outreach.</p>
          </div>
        </div>
      </div>

      {/* Pending Approvals Quick-List */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#1E2A45]">
          <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Pending Approvals ({pendingApprovals.length})</span>
          </h4>
        </div>

        <div className="space-y-2">
          {pendingApprovals.map((act) => (
            <div
              key={act.id}
              className="p-3 rounded-xl bg-[#121A2D] border border-[#1E2A45] hover:border-amber-500/40 transition-colors space-y-2 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold text-white line-clamp-1">{act.title}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 shrink-0">
                  {act.category}
                </span>
              </div>

              <p className="text-[11px] text-slate-400 line-clamp-2">{act.description}</p>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => onSelectAction(act)}
                  className="text-[11px] text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
                >
                  Review Details <ArrowUpRight className="w-3 h-3" />
                </button>

                <button
                  onClick={() => onApproveAction(act.id)}
                  className="py-1 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[10px] flex items-center gap-1 shadow-sm transition-colors"
                >
                  <Play className="w-3 h-3 fill-slate-950" /> Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Completed Actions */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-5 shadow-lg space-y-3">
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-[#1E2A45]">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Recent Execution Results</span>
        </h4>

        <div className="space-y-2 text-xs">
          {recentCompleted.map((act) => (
            <div key={act.id} className="p-3 rounded-xl bg-[#121A2D] border border-[#1E2A45] space-y-1">
              <div className="flex items-center justify-between text-slate-200 font-bold">
                <span className="line-clamp-1">{act.title}</span>
                <span className="text-[10px] text-emerald-400 font-bold">Completed</span>
              </div>
              <p className="text-[11px] text-slate-400">{act.observedOutcome}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
