import React from 'react';
import { X, ShieldCheck, HelpCircle, Sparkles, AlertCircle, Info, BarChart } from 'lucide-react';

interface MethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MethodologyModal: React.FC<MethodologyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0A0E1A] border border-[#1E2A45] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-[#1E2A45] bg-[#0D1322] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">How Vegen Measures AI Visibility</h3>
              <p className="text-xs text-slate-400">Normalized AI Intelligence & Evaluation Methodology</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto text-xs text-slate-300 leading-relaxed">
          <p>
            Vegen Omni One monitors a representative set of strategic prompts across Madrid real estate and sustainable construction, measuring brand presence across 5 core visibility dimensions:
          </p>

          <div className="space-y-3">
            <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-1">
              <strong className="text-cyan-300 font-bold block">1. Brand Mentions</strong>
              <p className="text-slate-400">
                Frequency with which Nova Hábitat entity name appears in generative responses to high-intent prompts.
              </p>
            </div>

            <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-1">
              <strong className="text-cyan-300 font-bold block">2. Recommendation Presence</strong>
              <p className="text-slate-400">
                Whether Nova Hábitat is explicitly recommended in commercial comparison and buyer recommendation queries.
              </p>
            </div>

            <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-1">
              <strong className="text-cyan-300 font-bold block">3. Relative Competitor Visibility</strong>
              <p className="text-slate-400">
                Comparative share of voice against key regional rivals (Habitat Prime, Distrito Living, Urbania Madrid).
              </p>
            </div>

            <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-1">
              <strong className="text-cyan-300 font-bold block">4. Citation / Source Presence</strong>
              <p className="text-slate-400">
                Indexing of official domain URLs, press releases, and certified directory profiles across LLM web crawlers.
              </p>
            </div>

            <div className="p-3 bg-[#121A2D] rounded-xl border border-[#1E2A45] space-y-1">
              <strong className="text-cyan-300 font-bold block">5. Topical Coverage</strong>
              <p className="text-slate-400">
                Depth of entity association around Passivhaus, sustainable architecture, luxury residential, and energy efficiency.
              </p>
            </div>
          </div>

          {/* Mandatory Transparency Disclaimer Callout */}
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/30 text-amber-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="font-bold block text-white">Transparency Disclaimer:</strong>
              <p className="text-[11px] leading-snug">
                Scores represent Vegen&apos;s normalized visibility model and are not official metrics provided by AI platforms.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#1E2A45] bg-[#0D1322] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#162036] hover:bg-[#202E4D] text-white font-bold text-xs transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
