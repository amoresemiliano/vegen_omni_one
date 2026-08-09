import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';

export interface SimpleOpportunity {
  id: string;
  title: string;
  badge: string;
  description: string;
  whatWeFound: string;
  whatVegenRecommends: string;
  whatVegenCanDo: string[];
  actionLabel: string;
  advancedRoute: string;
}

interface SimpleOpportunityDrawerProps {
  opportunity: SimpleOpportunity | null;
  onClose: () => void;
  onExecuteAction: (id: string) => void;
}

export const SimpleOpportunityDrawer: React.FC<SimpleOpportunityDrawerProps> = ({
  opportunity,
  onClose,
  onExecuteAction,
}) => {
  const navigate = useNavigate();

  if (!opportunity) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideLeft border-l border-slate-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-900 border border-cyan-200">
              {opportunity.badge}
            </span>
            <span className="text-xs font-bold text-slate-500">Prioridad para Nova Hábitat</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 flex-1">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight leading-snug">
              {opportunity.title}
            </h2>
            <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
              {opportunity.description}
            </p>
          </div>

          {/* Section 1: What We Found */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
              LO QUE ENCONTRAMOS
            </span>
            <p className="text-xs text-slate-800 font-bold leading-relaxed">
              {opportunity.whatWeFound}
            </p>
          </div>

          {/* Section 2: What Vegen Recommends */}
          <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-200 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-800 block">
              LO QUE RECOMIENDA VEGEN
            </span>
            <p className="text-xs text-cyan-950 font-bold leading-relaxed">
              {opportunity.whatVegenRecommends}
            </p>
          </div>

          {/* Section 3: What Vegen Can Do */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900 block">
              CÓMO TE AYUDA VEGEN
            </span>
            <div className="space-y-2">
              {opportunity.whatVegenCanDo.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-indigo-950 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-3 sticky bottom-0">
          <button
            onClick={() => {
              onExecuteAction(opportunity.id);
              onClose();
            }}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{opportunity.actionLabel}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              navigate(opportunity.advancedRoute);
            }}
            className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Ver análisis avanzado</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
