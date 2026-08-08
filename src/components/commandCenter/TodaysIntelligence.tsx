import React from 'react';
import { ActionItem } from '../../mockData/commandCenter';
import {
  Sparkles,
  AlertTriangle,
  Bot,
  TrendingUp,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers
} from 'lucide-react';

interface TodaysIntelligenceProps {
  signalsAnalyzed: number;
  pendingCount: number;
  highImpactCount: number;
  actions: ActionItem[];
  onSelectAction: (action: ActionItem) => void;
  onReviewAll: () => void;
}

const typeIconMap: Record<string, React.ElementType> = {
  ALERT: AlertTriangle,
  'AI OPPORTUNITY': Bot,
  CONTENT: TrendingUp,
  REPUTATION: MessageSquare,
};

const badgeClassMap: Record<string, { bg: string; text: string; border: string }> = {
  ALERT: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    border: 'border-rose-500/30',
  },
  'AI OPPORTUNITY': {
    bg: 'bg-indigo-500/10',
    text: 'text-indigo-400',
    border: 'border-indigo-500/30',
  },
  CONTENT: {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    border: 'border-cyan-500/30',
  },
  REPUTATION: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/30',
  },
};

export const TodaysIntelligence: React.FC<TodaysIntelligenceProps> = ({
  signalsAnalyzed,
  pendingCount,
  highImpactCount,
  actions,
  onSelectAction,
  onReviewAll,
}) => {
  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border-cyan-500/20 bg-gradient-to-r from-[#0F1626] via-[#131B2E] to-[#0A0E1A] relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-cyan-500/20 text-cyan-400">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </span>
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                TODAY'S INTELLIGENCE
              </h2>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-slate-100 tracking-tight">
              Vegen Omni One analyzed <span className="text-cyan-400">{signalsAnalyzed.toLocaleString()}</span> digital signals since yesterday.
            </h3>
            <p className="text-xs font-medium text-slate-300 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
              <span><strong className="text-amber-400">{pendingCount} actions</strong> require your attention. <strong className="text-cyan-300">{highImpactCount}</strong> could materially improve your visibility this week.</span>
            </p>
          </div>

          <button
            onClick={onReviewAll}
            className="self-start md:self-center px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 shrink-0"
          >
            <span>REVIEW ALL ACTIONS ({pendingCount})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid of 4 Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((act) => {
          const Icon = typeIconMap[act.type] || Sparkles;
          const style = badgeClassMap[act.type] || badgeClassMap['ALERT'];
          const isCompleted = act.status === 'Completed';
          const isExecuting = act.status === 'Executing';

          return (
            <div
              key={act.id}
              className={`glass-card-interactive rounded-2xl p-5 border flex flex-col justify-between relative overflow-hidden transition-all ${
                isCompleted
                  ? 'border-emerald-500/30 bg-emerald-950/10'
                  : 'border-[#1E2A45]'
              }`}
            >
              <div>
                {/* Card Top Row: Type & Priority Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wider border ${style.bg} ${style.text} ${style.border}`}>
                      <Icon className="w-3 h-3" />
                      <span>{act.type}</span>
                    </span>

                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {act.priority} PRIORITY
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <Layers className="w-3 h-3 text-slate-500" />
                    <span>{act.payload.impactLevel} IMPACT</span>
                  </div>
                </div>

                {/* Card Title & Summary */}
                <h4 className="text-sm font-bold text-slate-100 mb-1.5 line-clamp-1">
                  {act.title}
                </h4>
                <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
                  {act.summary}
                </p>
              </div>

              {/* Card Footer: Platforms & Review Action Button */}
              <div className="pt-3 border-t border-[#1E2A45]/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate max-w-[55%]">
                  <span className="text-slate-500 font-medium">Platforms:</span>
                  <span className="text-slate-200 font-semibold truncate">{act.platform}</span>
                </div>

                {isCompleted ? (
                  <button
                    onClick={() => onSelectAction(act)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-bold text-[11px] flex items-center gap-1.5 hover:bg-emerald-500/25 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed ✓</span>
                  </button>
                ) : isExecuting ? (
                  <button
                    disabled
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold text-[11px] flex items-center gap-1.5 animate-pulse"
                  >
                    <Clock className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing...</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onSelectAction(act)}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-bold text-[11px] flex items-center gap-1.5 transition-all group"
                  >
                    <span>Review Action</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
