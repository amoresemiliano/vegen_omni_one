import React, { useState } from 'react';
import { RecommendedAIAction } from '../../mockData/aiVisibility';
import {
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Loader2,
  X,
  Play,
  TrendingUp,
} from 'lucide-react';

interface RecommendedAIActionsProps {
  actions: RecommendedAIAction[];
  currentScore: number;
  onActionCompleted: (actionId: string, newScore: number) => void;
}

export const RecommendedAIActions: React.FC<RecommendedAIActionsProps> = ({
  actions,
  currentScore,
  onActionCompleted,
}) => {
  const [selectedAction, setSelectedAction] = useState<RecommendedAIAction | null>(null);
  const [executionState, setExecutionState] = useState<'IDLE' | 'STEP_1' | 'STEP_2' | 'STEP_3' | 'COMPLETED'>('IDLE');
  const [executedActionIds, setExecutedActionIds] = useState<string[]>([]);

  const handleOpenAction = (action: RecommendedAIAction) => {
    setSelectedAction(action);
    setExecutionState('IDLE');
  };

  const handleStartSimulation = () => {
    if (!selectedAction) return;

    setExecutionState('STEP_1');

    setTimeout(() => {
      setExecutionState('STEP_2');
    }, 1200);

    setTimeout(() => {
      setExecutionState('STEP_3');
    }, 2400);

    setTimeout(() => {
      setExecutionState('COMPLETED');
      setExecutedActionIds((prev) => [...prev, selectedAction.id]);
      // Realistic modest score increase: e.g., 42 -> 43
      onActionCompleted(selectedAction.id, currentScore + 1);
    }, 3600);
  };

  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">VEGEN RECOMMENDS</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Prioritized strategic interventions to close AI visibility and citation gaps in Madrid
          </p>
        </div>

        <span className="text-xs bg-[#1A2642] text-amber-300 font-bold px-3 py-1 rounded-full border border-[#2B3F6C]">
          {actions.length} Recommended Actions
        </span>
      </div>

      {/* Action Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {actions.map((act) => {
          const isExecuted = executedActionIds.includes(act.id);

          return (
            <div
              key={act.id}
              className={`p-5 rounded-xl border transition-all flex flex-col justify-between gap-4 ${
                isExecuted
                  ? 'bg-emerald-500/5 border-emerald-500/30'
                  : 'bg-[#121A2D] border-[#1E2A45] hover:border-cyan-500/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-sm text-white">{act.title}</span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                      act.impact === 'HIGH'
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        : 'bg-blue-500/10 text-blue-300 border border-blue-500/30'
                    }`}
                  >
                    {act.impact} IMPACT
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-3">{act.details}</p>

                <div className="p-2.5 bg-[#0A0E1A] rounded-lg border border-[#1E2A45] text-xs text-slate-400">
                  <strong className="text-amber-400 font-semibold">Why: </strong>
                  {act.why}
                </div>
              </div>

              <div className="pt-3 border-t border-[#1E2A45] flex items-center justify-between">
                {isExecuted ? (
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Action Executed (+1 pt)
                  </span>
                ) : (
                  <button
                    onClick={() => handleOpenAction(act)}
                    className="w-full py-2 px-3 rounded-lg bg-[#18233C] hover:bg-[#202F50] text-cyan-300 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-[#27385E]"
                  >
                    <span>Review & Execute</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Execution Drawer / Modal */}
      {selectedAction && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-xl bg-[#0A0E1A] border-l border-[#1E2A45] h-full overflow-y-auto flex flex-col justify-between shadow-2xl">
            {/* Drawer Header */}
            <div>
              <div className="p-6 border-b border-[#1E2A45] bg-[#0D1322] flex items-center justify-between sticky top-0 z-20">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    <Zap className="w-5 h-5 fill-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{selectedAction.title}</h3>
                    <span className="text-xs text-slate-400">Vegen Simulated Action Engine</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedAction(null)}
                  className="p-1.5 rounded-lg bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Why This Matters */}
                <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    WHY THIS MATTERS
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedAction.why}</p>
                </div>

                {/* What Vegen Will Do (Simulated Steps) */}
                <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    WHAT VEGEN WILL DO
                  </h4>

                  <div className="space-y-2 text-xs">
                    {selectedAction.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-[#121A2D] border border-[#1E2A45] text-slate-200"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#1A2642] text-cyan-400 font-bold flex items-center justify-center text-[10px] shrink-0">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulation Progress Display */}
                {executionState !== 'IDLE' && (
                  <div className="p-5 bg-[#0E1526] rounded-xl border border-cyan-500/40 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-cyan-400 flex items-center gap-2">
                        {executionState !== 'COMPLETED' ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                        {executionState === 'STEP_1' && 'Analyzing winning competitor topics...'}
                        {executionState === 'STEP_2' && 'Preparing content architecture & schemas...'}
                        {executionState === 'STEP_3' && 'Optimizing entity citation graph...'}
                        {executionState === 'COMPLETED' && 'Action Successfully Executed!'}
                      </span>
                      <span className="text-slate-400">
                        {executionState === 'COMPLETED' ? '100%' : 'In Progress'}
                      </span>
                    </div>

                    {executionState === 'COMPLETED' && (
                      <div className="p-3.5 bg-emerald-500/10 rounded-lg border border-emerald-500/30 text-xs text-emerald-300 space-y-2">
                        <div className="flex items-center justify-between font-bold">
                          <span className="flex items-center gap-1.5 text-white">
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                            <span>Current Observed Score: {currentScore}</span>
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-extrabold text-[11px]">
                            Projected Session Score: {currentScore + 1} (+1)
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 pt-1.5 border-t border-emerald-500/20 italic">
                          Impact will be validated during future monitoring cycles.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-[#1E2A45] bg-[#0D1322] sticky bottom-0 z-20 flex flex-col gap-3">
              {executionState === 'IDLE' ? (
                <button
                  onClick={handleStartSimulation}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs tracking-wide shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>APPROVE & EXECUTE</span>
                </button>
              ) : executionState === 'COMPLETED' ? (
                <button
                  onClick={() => setSelectedAction(null)}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs tracking-wide transition-all"
                >
                  DONE
                </button>
              ) : (
                <button
                  disabled
                  className="w-full py-3 px-4 rounded-xl bg-slate-800 text-slate-400 font-bold text-xs flex items-center justify-center gap-2 cursor-wait"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                  <span>EXECUTING SIMULATION...</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
