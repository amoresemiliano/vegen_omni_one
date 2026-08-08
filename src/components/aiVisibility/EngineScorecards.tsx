import React from 'react';
import { AIEngineData } from '../../mockData/aiVisibility';
import {
  Sparkles,
  Bot,
  Globe,
  Search,
  Zap,
  Cpu,
  Radio,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
  Filter,
} from 'lucide-react';

interface EngineScorecardsProps {
  engines: AIEngineData[];
  selectedEngineId: string | null;
  onSelectEngine: (engineId: string) => void;
}

export const EngineScorecards: React.FC<EngineScorecardsProps> = ({
  engines,
  selectedEngineId,
  onSelectEngine,
}) => {
  // Helper to resolve icon component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
      case 'Bot':
        return <Bot className="w-4 h-4 text-cyan-400" />;
      case 'Globe':
        return <Globe className="w-4 h-4 text-blue-400" />;
      case 'Search':
        return <Search className="w-4 h-4 text-purple-400" />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-amber-400" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-indigo-400" />;
      case 'Radio':
        return <Radio className="w-4 h-4 text-rose-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-cyan-400" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 60) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 45) return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
    if (score >= 40) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-white tracking-tight">AI Engine Scorecards</h2>
          <span className="text-xs text-slate-400 font-medium">({engines.length} Analyzed)</span>
        </div>
        <span className="text-xs text-slate-400">Click any engine to filter prompt intelligence</span>
      </div>

      {/* Grid of 7 Engine Scorecards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        {engines.map((engine) => {
          const isSelected = selectedEngineId === engine.id;

          return (
            <div
              key={engine.id}
              onClick={() => onSelectEngine(engine.id)}
              className={`bg-[#0D1322] rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between hover:scale-[1.02] relative ${
                isSelected
                  ? 'border-cyan-400 bg-[#121A2E] ring-2 ring-cyan-500/30 shadow-lg shadow-cyan-500/10'
                  : 'border-[#1E2A45] hover:border-[#2C3E66] hover:bg-[#10182B]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-cyan-500/20 text-cyan-300 text-[9px] font-bold px-1.5 py-0.5 rounded border border-cyan-500/30">
                  <Filter className="w-2.5 h-2.5" /> Filtered
                </div>
              )}

              {/* Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="p-1.5 rounded-lg bg-[#162036] border border-[#243354] shrink-0">
                      {getIcon(engine.iconName)}
                    </div>
                    <span className="text-xs font-bold text-white tracking-tight truncate">
                      {engine.name}
                    </span>
                  </div>
                </div>

                {/* Score & Trend */}
                <div className="flex items-baseline justify-between my-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white">{engine.score}</span>
                    <span className="text-[10px] text-slate-500 font-medium">/100</span>
                  </div>

                  {/* Trend Badge */}
                  <div
                    className={`flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      engine.trendDirection === 'up'
                        ? 'text-emerald-400 bg-emerald-500/10'
                        : engine.trendDirection === 'down'
                        ? 'text-rose-400 bg-rose-500/10'
                        : 'text-slate-400 bg-slate-500/10'
                    }`}
                  >
                    {engine.trendDirection === 'up' && <TrendingUp className="w-2.5 h-2.5" />}
                    {engine.trendDirection === 'down' && <TrendingDown className="w-2.5 h-2.5" />}
                    {engine.trendDirection === 'neutral' && <Minus className="w-2.5 h-2.5" />}
                    <span>{engine.trend}</span>
                  </div>
                </div>

                {/* Metric Rows */}
                <div className="space-y-1.5 my-3 text-[11px] border-t border-b border-[#1A2640] py-2">
                  <div className="flex justify-between text-slate-400">
                    <span>Mentions:</span>
                    <span className="font-semibold text-slate-200">{engine.mentions}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Citations:</span>
                    <span className="font-semibold text-slate-200">{engine.citationCoverage}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Prompts Won:</span>
                    <span className="font-semibold text-cyan-400">{engine.promptsWon}</span>
                  </div>
                </div>
              </div>

              {/* Behavior Nuance Description */}
              <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed pt-1">
                {engine.nuance}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
