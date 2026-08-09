import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Search,
  Building2,
  Users,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export const DiscoveringScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const discoverySteps = [
    'Buscando tu empresa...',
    'Revisando Google...',
    'Buscando tus redes...',
    'Comprobando dónde apareces...',
    'Comparando con negocios similares...',
    'Revisando cómo apareces en herramientas de IA...',
    'Analizando oportunidades...',
  ];

  useEffect(() => {
    if (currentStepIndex < discoverySteps.length) {
      const timer = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        setIsFinished(true);
      }, 600);
      return () => clearTimeout(finishTimer);
    }
  }, [currentStepIndex]);

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 md:p-10 space-y-8 animate-fadeIn">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 via-indigo-600 to-indigo-700 p-0.5 flex items-center justify-center shadow-xs">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-700 to-indigo-700 font-black text-xs tracking-wider">
                  VOO
                </span>
              </div>
            </div>
            <div>
              <span className="font-extrabold text-slate-900 text-sm tracking-tight block">VEGEN OMNI ONE</span>
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                Análisis Inicial de Presencia
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-spin" />
            <span className="text-xs font-bold text-cyan-900">
              {isFinished ? 'Análisis completado' : 'Escaneando...'}
            </span>
          </div>
        </div>

        {/* DISCOVERY ANIMATION PHASE */}
        {!isFinished ? (
          <div className="space-y-8 py-4">
            <div className="text-center space-y-2">
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Perfecto. Déjanos mirar.
              </h1>
              <p className="text-sm text-slate-600 font-medium max-w-md mx-auto">
                Vegen está creando una primera imagen de tu presencia digital.
              </p>
            </div>

            {/* Stepper list */}
            <div className="space-y-3 max-w-md mx-auto">
              {discoverySteps.map((stepText, idx) => {
                const isDone = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;

                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                      isDone
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : isCurrent
                        ? 'bg-cyan-50 border-cyan-300 text-cyan-950 shadow-2xs'
                        : 'bg-slate-50/50 border-slate-100 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : isCurrent ? (
                        <Loader2 className="w-4 h-4 text-cyan-600 animate-spin shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
                      )}
                      <span className="text-xs font-bold">{stepText}</span>
                    </div>

                    {isDone && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        COMPLETADO
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Fast-Forward Button */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentStepIndex(discoverySteps.length);
                  setIsFinished(true);
                }}
                className="text-xs font-bold text-slate-400 hover:text-cyan-700 underline cursor-pointer"
              >
                Saltar animación →
              </button>
            </div>
          </div>
        ) : (
          /* DISCOVERY RESULT PHASE */
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2 shadow-2xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Ya conocemos mejor tu negocio.
              </h1>
              <p className="text-sm font-semibold text-cyan-900">
                Encontramos 3 cosas que pueden ayudarte ahora.
              </p>
            </div>

            <div className="space-y-4">
              {/* Finding 1 */}
              <div className="p-4 md:p-5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-200/80 px-2.5 py-0.5 rounded-full">
                    OPORTUNIDAD 1
                  </span>
                  <span className="text-xs font-extrabold text-amber-900">Acción prioritaria</span>
                </div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                  MÁS PERSONAS PODRÍAN ENCONTRARTE
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Tu negocio no aparece en 5 lugares importantes donde clientes potenciales buscan empresas como la tuya.
                </p>
                <div className="pt-1 flex justify-end">
                  <button
                    onClick={() => navigate('/home')}
                    className="text-xs font-extrabold text-amber-900 hover:text-amber-950 underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ver cómo mejorarlo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Finding 2 */}
              <div className="p-4 md:p-5 rounded-2xl bg-indigo-50/80 border border-indigo-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900 bg-indigo-200/80 px-2.5 py-0.5 rounded-full">
                    OPORTUNIDAD 2
                  </span>
                  <span className="text-xs font-extrabold text-indigo-900">Visibilidad e IA</span>
                </div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                  TU COMPETENCIA TIENE MÁS VISIBILIDAD
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Otros negocios aparecen más a menudo cuando las personas buscan en Google y herramientas de IA.
                </p>
                <div className="pt-1 flex justify-end">
                  <button
                    onClick={() => navigate('/home')}
                    className="text-xs font-extrabold text-indigo-900 hover:text-indigo-950 underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ver oportunidad</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Finding 3 */}
              <div className="p-4 md:p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-200/80 px-2.5 py-0.5 rounded-full">
                    OPORTUNIDAD 3
                  </span>
                  <span className="text-xs font-extrabold text-emerald-900">Punto Fuerte</span>
                </div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                  ENCONTRAMOS ALGO QUE FUNCIONA MUY BIEN
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  Tus contenidos educativos consiguen mucha más atención que tus publicaciones promocionales.
                </p>
                <div className="pt-1 flex justify-end">
                  <button
                    onClick={() => navigate('/home')}
                    className="text-xs font-extrabold text-emerald-900 hover:text-emerald-950 underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Aprovecharlo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="pt-4 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white font-black text-sm shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>IR A MI INICIO</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
