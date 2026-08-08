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
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
  },
  'AI OPPORTUNITY': {
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    border: 'border-indigo-200',
  },
  CONTENT: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    border: 'border-cyan-200',
  },
  REPUTATION: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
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
      <div className="bg-gradient-to-r from-cyan-50/90 via-indigo-50/50 to-white rounded-2xl p-6 border border-cyan-200/80 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-cyan-100 text-cyan-800">
                <Sparkles className="w-4 h-4 animate-pulse" />
              </span>
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-800">
                TODAY'S INTELLIGENCE
              </h2>
            </div>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Vegen Omni One analyzed <span className="text-cyan-700">{signalsAnalyzed.toLocaleString()}</span> digital signals since yesterday.
            </h3>
            <p className="text-xs font-semibold text-slate-600 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
              <span><strong className="text-amber-700">{pendingCount} actions</strong> require your attention. <strong className="text-cyan-800">{highImpactCount}</strong> could materially improve your visibility this week.</span>
            </p>
          </div>

          <button
            onClick={onReviewAll}
            className="self-start md:self-center px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-xs hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 shrink-0 cursor-pointer"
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
              className={`bg-white rounded-2xl p-5 border flex flex-col justify-between relative overflow-hidden transition-all shadow-2xs hover:shadow-xs ${
                isCompleted
                  ? 'border-emerald-200 bg-emerald-50/20'
                  : 'border-slate-200'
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

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {act.priority} PRIORITY
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                    <Layers className="w-3 h-3 text-slate-400" />
                    <span>{act.payload.impactLevel} IMPACT</span>
                  </div>
                </div>

                {/* Card Title & Summary */}
                <h4 className="text-sm font-bold text-slate-900 mb-1.5 line-clamp-1">
                  {act.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                  {act.summary}
                </p>
              </div>

              {/* Card Footer: Platforms & Review Action Button */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 truncate max-w-[55%]">
                  <span className="text-slate-400 font-medium">Platforms:</span>
                  <span className="text-slate-700 font-bold truncate">{act.platform}</span>
                </div>

                {isCompleted ? (
                  <button
                    onClick={() => onSelectAction(act)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px] flex items-center gap-1.5 hover:bg-emerald-100 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed ✓</span>
                  </button>
                ) : isExecuting ? (
                  <button
                    disabled
                    className="px-3 py-1.5 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700 font-bold text-[11px] flex items-center gap-1.5 animate-pulse"
                  >
                    <Clock className="w-3.5 h-3.5 animate-spin" />
                    <span>Executing...</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onSelectAction(act)}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800 font-bold text-[11px] flex items-center gap-1.5 transition-all group cursor-pointer"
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
