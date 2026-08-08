import React, { useState } from 'react';
import {
  X,
  Zap,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Info,
  HelpCircle,
  Sparkles,
  Edit3,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ActionItem } from '../../mockData/unifiedActions';

interface AgentPlanDrawerProps {
  actionItem: ActionItem | null;
  isOpen: boolean;
  onClose: () => void;
  onApprovePlan: (actionId: string) => void;
  onDismissPlan: (actionId: string) => void;
}

export const AgentPlanDrawer: React.FC<AgentPlanDrawerProps> = ({
  actionItem,
  isOpen,
  onClose,
  onApprovePlan,
  onDismissPlan,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedSteps, setEditedSteps] = useState<string[]>([]);

  if (!isOpen || !actionItem) return null;

  const currentSteps = isEditing && editedSteps.length > 0 ? editedSteps : actionItem.steps;

  const handleStartEdit = () => {
    setEditedSteps([...actionItem.steps]);
    setIsEditing(true);
  };

  const handleStepChange = (index: number, val: string) => {
    const copy = [...editedSteps];
    copy[index] = val;
    setEditedSteps(copy);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl bg-[#0A0E1A] border-l border-[#1E2A45] h-full overflow-y-auto flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div>
          <div className="p-6 border-b border-[#1E2A45] bg-[#0D1322] flex items-start justify-between gap-4 sticky top-0 z-20">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {actionItem.source}
                </span>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${
                    actionItem.autonomyLevel === 'AUTO'
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : actionItem.autonomyLevel === 'APPROVAL_REQUIRED'
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                  }`}
                >
                  {actionItem.autonomyLevel === 'AUTO'
                    ? 'LEVEL 1 — AUTO'
                    : actionItem.autonomyLevel === 'APPROVAL_REQUIRED'
                    ? 'LEVEL 2 — APPROVAL REQUIRED'
                    : 'LEVEL 3 — MANUAL / EXTERNAL'}
                </span>
                {actionItem.isProactive && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30">
                    PROACTIVE
                  </span>
                )}
              </div>

              <h2 className="text-lg font-bold text-white leading-tight">
                {actionItem.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* OBJECTIVE */}
            <div className="bg-[#0E1526] p-4 rounded-xl border border-[#1E2B48] space-y-1.5">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                STRATEGIC OBJECTIVE
              </span>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                {actionItem.objective}
              </p>
            </div>

            {/* PLAN STEPS */}
            <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#1E2B48]">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    RECOMMENDED AGENT PLAN
                  </span>
                </div>

                {!isEditing ? (
                  <button
                    onClick={handleStartEdit}
                    className="text-[11px] text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 transition-colors"
                  >
                    <Edit3 className="w-3 h-3" /> Edit Plan
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditing(false)}
                    className="text-[11px] text-emerald-400 font-bold hover:underline"
                  >
                    Done Editing
                  </button>
                )}
              </div>

              <div className="space-y-2 text-xs">
                {currentSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#121A2D] border border-[#1E2A45] flex items-start gap-3 text-slate-200"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#1A2642] text-cyan-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={step}
                        onChange={(e) => handleStepChange(idx, e.target.value)}
                        className="w-full bg-[#0A0E1A] border border-[#27385E] rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    ) : (
                      <span className="leading-snug">{step}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* EXPECTED SIGNALS & CONFIDENCE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0E1526] p-4 rounded-xl border border-[#1E2B48] space-y-2">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  EXPECTED SIGNALS
                </span>
                <ul className="space-y-1 text-xs text-slate-300">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Improved topical coverage</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Improved structured entity clarity</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Improved external-source presence</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#0E1526] p-4 rounded-xl border border-[#1E2B48] space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    VEGEN CONFIDENCE
                  </span>
                  <div className="text-sm font-black text-emerald-400 mt-1">
                    {actionItem.confidence} Confidence
                  </div>
                </div>

                <p className="text-[10px] text-slate-500 italic">
                  * No ranking performance or financial guarantees promised.
                </p>
              </div>
            </div>

            {/* EXPLAINABILITY SECTION ("WHY VEGEN RECOMMENDS THIS") */}
            <div className="bg-[#0E1526] p-5 rounded-xl border border-[#1E2B48] space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#1E2B48]">
                <HelpCircle className="w-4 h-4 text-purple-400" />
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  WHY VEGEN RECOMMENDS THIS
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="p-2.5 bg-[#121A2D] rounded-lg border border-[#1E2A45]">
                  <strong className="text-cyan-300 block mb-0.5">Observed Signal:</strong>
                  <span>{actionItem.whyExplanation.observed}</span>
                </div>

                <div className="p-2.5 bg-[#121A2D] rounded-lg border border-[#1E2A45]">
                  <strong className="text-amber-300 block mb-0.5">Competitive Evidence:</strong>
                  <span>{actionItem.whyExplanation.competitiveEvidence}</span>
                </div>

                <div className="p-2.5 bg-[#121A2D] rounded-lg border border-[#1E2A45]">
                  <strong className="text-indigo-300 block mb-0.5">Authority Gap:</strong>
                  <span>{actionItem.whyExplanation.authorityGap}</span>
                </div>

                <div className="p-2.5 bg-[#121A2D] rounded-lg border border-[#1E2A45] flex items-center justify-between text-[11px]">
                  <span>Risks / Uncertainty:</span>
                  <span className="font-semibold text-slate-400">{actionItem.whyExplanation.risks}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#1E2A45] bg-[#0D1322] sticky bottom-0 z-20 flex items-center gap-3">
          <button
            onClick={() => {
              onDismissPlan(actionItem.id);
              onClose();
            }}
            className="py-3 px-4 rounded-xl bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white font-bold text-xs transition-colors"
          >
            DISMISS
          </button>

          <button
            onClick={() => {
              onApprovePlan(actionItem.id);
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs tracking-wide shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>APPROVE PLAN</span>
          </button>
        </div>
      </div>
    </div>
  );
};
