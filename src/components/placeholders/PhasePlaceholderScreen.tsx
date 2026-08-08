import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Layers, ShieldCheck } from 'lucide-react';

interface PhasePlaceholderScreenProps {
  title: string;
  description: string;
  phaseNumber: number;
  phaseName: string;
  features: string[];
  icon: React.ElementType;
}

export const PhasePlaceholderScreen: React.FC<PhasePlaceholderScreenProps> = ({
  title,
  description,
  phaseNumber,
  phaseName,
  features,
  icon: Icon,
}) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Breadcrumb / Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/command-center')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Command Center</span>
        </button>

        <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
          Phase {phaseNumber} Module
        </span>
      </div>

      {/* Main Feature Banner */}
      <div className="glass-card rounded-2xl p-8 border-[#1E2A45] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Icon className="w-6 h-6" />
          </div>

          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
              VEGEN OMNI ONE ARCHITECTURE
            </span>
            <h1 className="text-2xl md:text-3xl font-black text-slate-100 mt-1">
              {title}
            </h1>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {description}
          </p>

          <div className="p-4 rounded-xl bg-[#070A12]/80 border border-[#1E2A45] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Key Capabilities in Phase {phaseNumber} ({phaseName}):</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex items-center gap-4">
            <button
              onClick={() => navigate('/command-center')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 hover:scale-[1.02] transition-all"
            >
              Explore Live Command Center (Phase 1)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
