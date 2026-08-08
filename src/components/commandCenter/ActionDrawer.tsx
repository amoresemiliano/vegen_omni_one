import React, { useState } from 'react';
import { ActionItem } from '../../mockData/commandCenter';
import {
  X,
  Zap,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Bot,
  Share2,
  MessageSquare,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

interface ActionDrawerProps {
  action: ActionItem | null;
  onClose: () => void;
  onApproveAndExecute: (actionId: string) => void;
}

export const ActionDrawer: React.FC<ActionDrawerProps> = ({
  action,
  onClose,
  onApproveAndExecute,
}) => {
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStep, setExecutionStep] = useState(0);

  if (!action) return null;

  const isCompleted = action.status === 'Completed';

  const handleExecute = () => {
    setIsExecuting(true);
    setExecutionStep(1);

    setTimeout(() => {
      setExecutionStep(2);
    }, 800);

    setTimeout(() => {
      setExecutionStep(3);
    }, 1600);

    setTimeout(() => {
      setIsExecuting(false);
      onApproveAndExecute(action.id);
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Light/Dark Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="relative w-full max-w-2xl bg-white border-l border-slate-200 shadow-2xl h-full flex flex-col z-10 overflow-hidden">
        {/* Panel Header */}
        <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-100 border border-cyan-200 text-cyan-800">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 border border-cyan-200">
                  {action.type}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  {action.priority} PRIORITY
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-1">
                {action.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Panel Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
          {/* Affected Platforms Badge List */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              AFFECTED CHANNELS & PLATFORMS
            </div>
            <div className="flex flex-wrap gap-2">
              {action.payload.affectedPlatforms.map((p, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span>{p}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Why Vegen Recommends This */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-800">
              <Sparkles className="w-4 h-4 text-cyan-600" />
              <span>WHY VEGEN OMNI ONE RECOMMENDS THIS ACTION</span>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-3">
              <p>{action.payload.whyRecommends}</p>
              
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                <span><strong>Estimated Impact:</strong> {action.payload.estimatedGain}</span>
              </div>
            </div>
          </div>

          {/* Action Payload Preview */}
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              PROPOSED ACTION PAYLOAD PREVIEW
            </div>

            {/* Render tailored preview content depending on action type */}
            {action.payload.previewContent?.type === 'hours_table' && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                      <th className="pb-2">Platform</th>
                      <th className="pb-2">Current Status</th>
                      <th className="pb-2">Hours Listed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {action.payload.previewContent.data.map((row: any, i: number) => (
                      <tr key={i} className="text-slate-700">
                        <td className="py-2.5 font-bold text-slate-900">{row.platform}</td>
                        <td className="py-2.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              row.status === 'Correct'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono text-slate-600">{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {action.payload.previewContent?.type === 'ai_prompt' && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500">Monitored Prompt:</span>
                  <p className="font-bold text-cyan-800 italic mt-0.5">"{action.payload.previewContent.data.prompt}"</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500">Current LLM Output:</span>
                  <pre className="p-3 bg-white border border-slate-200 rounded-lg text-slate-800 font-mono text-[11px] whitespace-pre-wrap mt-1 shadow-2xs">
                    {action.payload.previewContent.data.currentResponse}
                  </pre>
                </div>
              </div>
            )}

            {action.payload.previewContent?.type === 'social_post' && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500">Instagram Format:</span>
                  <p className="p-3 bg-white border border-slate-200 rounded-lg text-slate-800 mt-1 shadow-2xs">
                    {action.payload.previewContent.data.instagramCaption}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-500">X (Twitter) Thread:</span>
                  <p className="p-3 bg-white border border-slate-200 rounded-lg text-slate-800 mt-1 shadow-2xs">
                    {action.payload.previewContent.data.twitterThread}
                  </p>
                </div>
              </div>
            )}

            {action.payload.previewContent?.type === 'review_replies' && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-4 text-xs">
                {action.payload.previewContent.data.map((rev: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-lg bg-white border border-slate-200 space-y-2 shadow-2xs">
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{rev.author}</span>
                      <span className="text-[10px] text-amber-700 font-semibold">Verified Google Review</span>
                    </div>
                    <p className="text-slate-600 italic">"{rev.review}"</p>
                    <div className="pl-3 border-l-2 border-cyan-500 text-slate-800">
                      <span className="text-[10px] font-bold uppercase text-cyan-800 block mb-0.5">Vegen Draft Response:</span>
                      <span>{rev.reply}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Panel Footer & Execution Actions */}
        <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
          {isCompleted ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Action Executed & Verified across all channels</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Today, 08:52 AM</span>
            </div>
          ) : isExecuting ? (
            <div className="p-4 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs space-y-2">
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 animate-spin text-cyan-600" />
                  <span>Executing Action via Vegen Agent...</span>
                </span>
                <span className="font-mono text-[11px]">{executionStep * 33}%</span>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-600 transition-all duration-700"
                  style={{ width: `${executionStep * 33.3}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-600 italic">
                {executionStep === 1 && 'Step 1/3: Connecting to channel endpoints...'}
                {executionStep === 2 && 'Step 2/3: Validating schema & credentials...'}
                {executionStep === 3 && 'Step 3/3: Committing changes across channels...'}
              </p>
            </div>
          ) : (
            <button
              onClick={handleExecute}
              className="w-full py-3.5 px-6 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-extrabold text-sm shadow-sm hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>APPROVE & EXECUTE ACTION</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
