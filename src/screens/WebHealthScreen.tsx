import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Globe,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Smartphone,
  Bot,
  Eye,
  Layers,
  ArrowRight,
  ExternalLink,
  Code2,
  Gauge
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

export const WebHealthScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const handlePrepareWebOptimization = () => {
    setActionFeedback('¡Optimización encomendada a Vegen! Se ha generado la estructura y marcado de datos para novahabitat.es.');
    setTimeout(() => {
      setActionFeedback(null);
    }, 4500);
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-12 max-w-7xl mx-auto px-4 md:px-6 animate-fadeIn">
      {/* Toast Notification */}
      {actionFeedback && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-emerald-700 animate-slideDown max-w-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-bold">{actionFeedback}</span>
        </div>
      )}

      {/* HEADER BAR WITH UX DEPTH SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
              <Globe className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Website & Digital Health (novahabitat.es)
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Salud de tu Web
          </h1>
        </div>

        <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs self-start sm:self-auto">
          <button
            onClick={() => setUxDepth('simple')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              uxDepth === 'simple'
                ? 'bg-white text-cyan-900 shadow-2xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-cyan-700" />
            <span>Vista Simple</span>
          </button>
          <button
            onClick={() => setUxDepth('advanced')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              uxDepth === 'advanced'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Análisis Avanzado</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SIMPLE VIEW */}
      {/* ========================================================================= */}
      {uxDepth === 'simple' ? (
        <div className="space-y-6">
          {/* HERO SCORE BANNER */}
          <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-indigo-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-cyan-800/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-700">
                Resumen para PyMEs
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                ¿Tu web ayuda o frena a tu negocio?
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                Tu web funciona bien, pero hay 3 mejoras que pueden ayudarte a ser más visible y generar más contactos.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-4 shrink-0">
              <div className="text-center">
                <div className="text-4xl font-black text-cyan-300">75</div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mt-0.5">
                  / 100 Puntos
                </span>
              </div>
            </div>
          </div>

          {/* 5 STATUS CARDS GRID */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            <div className="p-4 rounded-2xl bg-white border border-emerald-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Velocidad</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-xs font-black text-emerald-700 block">Rápida (1.8s)</span>
              <p className="text-[10px] text-slate-500">Carga muy rápido en móviles.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Móviles</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-xs font-black text-emerald-700 block">Excelente</span>
              <p className="text-[10px] text-slate-500">Diseño móvil responsivo.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Google</span>
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>
              <span className="text-xs font-black text-amber-800 block">Necesita atención</span>
              <p className="text-[10px] text-slate-500">Falta contenido sobre Passivhaus.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-emerald-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Datos Negocio</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <span className="text-xs font-black text-emerald-700 block">Claros</span>
              <p className="text-[10px] text-slate-500">Contacto y dirección visibles.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-indigo-200 shadow-2xs space-y-2 col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Lectura por IA</span>
                <Bot className="w-4 h-4 text-indigo-600" />
              </div>
              <span className="text-xs font-black text-indigo-800 block">Puede mejorar</span>
              <p className="text-[10px] text-slate-500">Falta estructurado JSON-LD.</p>
            </div>
          </div>

          {/* WEBSITE ISSUE DETAIL & ACTION CARD */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-900 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                  Principal Recomendación
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1">
                  Explicar mejor tus servicios y proyectos sostenibles
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  El Problema
                </span>
                <p className="font-bold text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  "Google y las herramientas de IA todavía no entienden claramente una parte de tus servicios sostenibles en novahabitat.es."
                </p>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                    Solución Recomendada
                  </span>
                  <p className="font-bold text-cyan-950 bg-cyan-50 p-4 rounded-2xl border border-cyan-200 leading-relaxed">
                    "Crear una página clara explicando tus proyectos sostenibles Passivhaus y sus beneficios para compradores."
                  </p>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handlePrepareWebOptimization}
                    className="flex-1 py-3 px-4 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4" />
                    <span>MEJORAR MI WEB CON VEGEN</span>
                  </button>
                  <button
                    onClick={() => navigate('/content-studio')}
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                  >
                    Ir a Content Studio
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* PROGRESSIVE DISCLOSURE FOOTER */}
          <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="text-xs font-bold text-slate-700">
                ¿Deseas examinar Core Web Vitals, marcado Schema.org JSON-LD, sitemaps e indexabilidad de Googlebot?
              </span>
            </div>
            <button
              onClick={() => setUxDepth('advanced')}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors cursor-pointer shrink-0"
            >
              Ver Análisis Avanzado
            </button>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ADVANCED INSIGHTS VIEW */
        /* ========================================================================= */
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Largest Contentful Paint</span>
              <div className="text-2xl font-black text-emerald-600">1.8s (LCP)</div>
              <span className="text-[10px] text-emerald-600 font-bold">Pasa Core Web Vitals</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Schema JSON-LD</span>
              <div className="text-2xl font-black text-amber-700">Parcial</div>
              <span className="text-[10px] text-amber-600 font-bold">Falta FAQPage & Product</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Indexabilidad Googlebot</span>
              <div className="text-2xl font-black text-slate-900">100%</div>
              <span className="text-[10px] text-slate-500 font-medium">Sitemap.xml detectado</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Índice Lectura IA</span>
              <div className="text-2xl font-black text-indigo-700">68 / 100</div>
              <span className="text-[10px] text-indigo-600 font-bold">Estructura amigable</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              Diagnóstico Técnico SEO & Rendimiento
            </h3>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">Organización JSON-LD Schema</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  Implementado
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">FAQPage JSON-LD Schema</span>
                <span className="text-amber-800 font-bold bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  Pendiente de Inyección
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">First Input Delay (FID)</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  12ms (Óptimo)
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">Cumulative Layout Shift (CLS)</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  0.04 (Excelente)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
