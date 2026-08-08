import React from 'react';
import { MonitoredPrompt } from '../../mockData/aiVisibility';
import {
  X,
  Sparkles,
  Bot,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  BarChart2,
  ArrowRight,
  ShieldAlert,
  Building2,
  Tag,
  Zap,
} from 'lucide-react';

interface PromptDetailDrawerProps {
  prompt: MonitoredPrompt | null;
  onClose: () => void;
  onExecuteRecommendedAction: (actionTitle: string) => void;
}

export const PromptDetailDrawer: React.FC<PromptDetailDrawerProps> = ({
  prompt,
  onClose,
  onExecuteRecommendedAction,
}) => {
  if (!prompt) return null;

  const factors = [
    { label: 'Entity Authority', score: prompt.whyFactors.entityAuthority, weight: 'High' },
    { label: 'Third-party Citations', score: prompt.whyFactors.thirdPartyCitations, weight: 'Critical' },
    { label: 'Structured Content', score: prompt.whyFactors.structuredContent, weight: 'Medium' },
    { label: 'Topical Coverage', score: prompt.whyFactors.topicalCoverage, weight: 'High' },
    { label: 'Local Authority', score: prompt.whyFactors.localAuthority, weight: 'High' },
    { label: 'Review Authority', score: prompt.whyFactors.reviewAuthority, weight: 'High' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl bg-[#0A0E1A] border-l border-[#1E2A45] h-full overflow-y-auto flex flex-col justify-between shadow-2xl">
        {/* Drawer Header */}
        <div>
          <div className="p-6 border-b border-[#1E2A45] bg-[#0D1322] flex items-start justify-between gap-4 sticky top-0 z-20">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {prompt.engineName}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-slate-500" />
                  {prompt.intent}
                </span>
              </div>
              <h3 className="text-base font-bold text-white leading-snug">
                “{prompt.text}”
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* AI Response Snapshot Card */}
            <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#1E2B48]">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    AI Response Snapshot ({prompt.engineName})
                  </span>
                </div>
                <span className="text-[11px] text-slate-500">Live Synthesis</span>
              </div>

              {/* Mentioned Entities List */}
              <div className="space-y-2 text-xs">
                <span className="text-slate-400 font-medium block">Mentioned Entities in AI Output:</span>
                <div className="space-y-1.5">
                  {prompt.snapshotEntities.map((entity, idx) => {
                    const isNova = entity.includes('Nova Hábitat');
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between p-2 rounded-lg border ${
                          isNova
                            ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300 font-bold'
                            : 'bg-[#121A2D] border-[#1E2A45] text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 font-semibold">{idx + 1}.</span>
                          <span>{entity}</span>
                        </div>
                        {isNova ? (
                          <span className="text-[10px] bg-cyan-400 text-slate-950 font-extrabold px-1.5 py-0.5 rounded">
                            Found
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-400/80 font-medium">Competitor</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Nova Status Highlight */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Nova Hábitat Result:</span>
                  <span className="font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/30">
                    {prompt.novaResult}
                  </span>
                </div>
              </div>
            </div>

            {/* Why Vegen Thinks This Is Happening (Factor Breakdown) */}
            <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#1E2B48]">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Why Vegen Thinks This Is Happening
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium bg-[#162036] px-2 py-0.5 rounded">
                  Intelligence Diagnostics
                </span>
              </div>

              {/* Factors list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {factors.map((f, idx) => (
                  <div key={idx} className="bg-[#121A2D] p-3 rounded-lg border border-[#1E2A45] flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 font-medium">{f.label}</span>
                      <span className={`text-xs font-black px-1.5 py-0.5 rounded border ${getScoreColor(f.score)}`}>
                        {f.score}/100
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-[#0A0E1A] h-1.5 rounded-full overflow-hidden border border-[#1E2A45]">
                      <div
                        style={{ width: `${f.score}%` }}
                        className={`h-full ${
                          f.score >= 70
                            ? 'bg-emerald-400'
                            : f.score >= 50
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Explanatory Diagnosis */}
              <div className="p-3.5 bg-[#121A2D] rounded-lg border border-[#1E2A45] text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-cyan-300 mb-1">Diagnostic Summary:</p>
                <p>{prompt.explanation}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Action Footer */}
        <div className="p-6 border-t border-[#1E2A45] bg-[#0D1322] sticky bottom-0 z-20 flex flex-col gap-3">
          <button
            onClick={() => {
              onExecuteRecommendedAction('Build Passivhaus Authority Hub');
              onClose();
            }}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs tracking-wide shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Execute Recommended AI Fix</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 text-center text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            Close Analysis
          </button>
        </div>
      </div>
    </div>
  );
};
