import React from 'react';
import { Loader2, CheckCircle2, Clock, Sparkles, AlertCircle } from 'lucide-react';

export interface TimelineStep {
  id: string;
  title: string;
  status: 'COMPLETED' | 'EXECUTING' | 'QUEUED';
  timeLabel?: string;
}

interface ExecutionTimelineProps {
  planTitle: string;
  steps: TimelineStep[];
  onCompleteSimulation?: () => void;
}

export const ExecutionTimeline: React.FC<ExecutionTimelineProps> = ({
  planTitle,
  steps,
}) => {
  return (
    <div className="bg-[#0D1322] border border-cyan-500/40 rounded-2xl p-6 shadow-xl space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1E2A45]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
                PLAN ACTIVE
              </span>
              <span className="text-xs text-slate-400 font-semibold">Live Operational Execution</span>
            </div>
            <h3 className="text-sm font-bold text-white mt-0.5">{planTitle}</h3>
          </div>
        </div>

        <span className="text-xs text-cyan-400 font-bold flex items-center gap-1.5 bg-[#121A2D] px-3 py-1.5 rounded-lg border border-[#1E2A45]">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Executing Agent Queue</span>
        </span>
      </div>

      {/* Steps Progress */}
      <div className="space-y-3">
        {steps.map((step, idx) => (
          <div
            key={step.id || idx}
            className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 transition-all ${
              step.status === 'COMPLETED'
                ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-300'
                : step.status === 'EXECUTING'
                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 shadow-md shadow-cyan-500/10'
                : 'bg-[#121A2D] border-[#1E2A45] text-slate-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full bg-[#1A2642] font-extrabold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>

              <div>
                <span className="text-xs font-bold text-white block">{step.title}</span>
                {step.timeLabel && (
                  <span className="text-[10px] text-slate-400 block mt-0.5">{step.timeLabel}</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {step.status === 'COMPLETED' && (
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Completed
                </span>
              )}

              {step.status === 'EXECUTING' && (
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 bg-cyan-500/20 px-2.5 py-1 rounded border border-cyan-500/40">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" /> Running
                </span>
              )}

              {step.status === 'QUEUED' && (
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Queued
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
