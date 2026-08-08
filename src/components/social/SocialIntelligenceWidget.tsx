import React from 'react';
import { SocialIntelligenceInsight } from '../../mockData/socialCommand';
import { Sparkles, TrendingUp, AlertTriangle, HelpCircle, ArrowRight, Zap } from 'lucide-react';

interface SocialIntelligenceWidgetProps {
  insights: SocialIntelligenceInsight[];
  onTakeAction: (insight: SocialIntelligenceInsight) => void;
}

const typeStyleMap: Record<string, { bg: string; text: string; border: string; icon: React.ElementType }> = {
  VIRAL_TREND: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-800',
    border: 'border-indigo-200',
    icon: TrendingUp,
  },
  REPUTATION_ALERT: {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    icon: AlertTriangle,
  },
  AUDIENCE_QUERY: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-800',
    border: 'border-cyan-200',
    icon: HelpCircle,
  },
  COMPETITOR_BENCHMARK: {
    bg: 'bg-purple-50',
    text: 'text-purple-800',
    border: 'border-purple-200',
    icon: Zap,
  },
};

export const SocialIntelligenceWidget: React.FC<SocialIntelligenceWidgetProps> = ({
  insights,
  onTakeAction,
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            VEGEN SOCIAL INTELLIGENCE
          </h3>
        </div>
        <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          AI Signal Scanner Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((item) => {
          const style = typeStyleMap[item.type] || typeStyleMap['VIRAL_TREND'];
          const Icon = style.icon;

          return (
            <div
              key={item.id}
              className="bg-slate-50/80 rounded-xl p-4 border border-slate-200 flex flex-col justify-between space-y-3 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${style.bg} ${style.text} ${style.border}`}>
                    <Icon className="w-3 h-3" />
                    <span>{item.type.replace('_', ' ')}</span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                    {item.impactScore}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[50%]">
                  {item.channel}
                </span>

                <button
                  onClick={() => onTakeAction(item)}
                  className="text-xs font-bold text-cyan-800 hover:text-cyan-950 flex items-center gap-1 group cursor-pointer"
                >
                  <span>Auto-Generate Post</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
