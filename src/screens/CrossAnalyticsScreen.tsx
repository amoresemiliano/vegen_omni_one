import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Eye,
  Layers,
  Bot,
  Zap,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Search,
  Share2,
  MessageSquare,
  Globe,
  MapPin,
  Calendar,
  Filter
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

export const CrossAnalyticsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  return (
    <div className="space-y-6 md:space-y-8 pb-12 max-w-7xl mx-auto px-4 md:px-6 animate-fadeIn">
      {/* HEADER BAR WITH UX DEPTH SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <BarChart3 className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Cross-Channel Impact & Attribution
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Progreso e Impacto Digital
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
          {/* HERO PROGRESS BANNER */}
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-cyan-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-indigo-800/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-700">
                  Demo performance trend
                </span>
                <span className="text-[10px] font-bold text-slate-300">Últimos 30 días</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                ¿Está mejorando tu presencia digital?
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                Vegen reúne los resultados más importantes para que no tengas que revisar cada plataforma por separado.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-4 shrink-0">
              <div className="text-center">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-slate-400 line-through">72</span>
                  <ArrowRight className="w-5 h-5 text-emerald-400" />
                  <span className="text-4xl font-black text-emerald-300">76</span>
                </div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mt-0.5">
                  Puntuación Digital Global (+4 pts)
                </span>
              </div>
            </div>
          </div>

          {/* 4 BUSINESS-FRIENDLY INDICATORS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. VISIBILITY */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Búsquedas & Descubrimiento</span>
                <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  Improving
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-black text-slate-900 block">+12%</span>
                <span className="text-xs font-bold text-slate-800 block">Más personas te encuentran</span>
                <p className="text-[10px] text-slate-500 font-medium">
                  Principalmente por la mejora de fichas locales en Google Maps Madrid.
                </p>
              </div>
            </div>

            {/* 2. ENGAGEMENT */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Interacción Redes</span>
                <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  Improving
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-black text-slate-900 block">+8%</span>
                <span className="text-xs font-bold text-slate-800 block">Tus contenidos generan más interés</span>
                <p className="text-[10px] text-slate-500 font-medium">
                  Carruseles de Passivhaus en Instagram y LinkedIn con mayor alcance.
                </p>
              </div>
            </div>

            {/* 3. REPUTATION */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Opiniones de Clientes</span>
                <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                  Very Strong
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-black text-amber-600 block">4.8 ⭐ (+6)</span>
                <span className="text-xs font-bold text-slate-800 block">Recibiste nuevas reseñas positivas</span>
                <p className="text-[10px] text-slate-500 font-medium">
                  6 reseñas respondidas automáticamente con respuestas de alta precisión.
                </p>
              </div>
            </div>

            {/* 4. LEADS & AI */}
            <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Visibilidad en IA</span>
                <span className="text-[10px] font-black bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
                  Needs Attention
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-black text-indigo-900 block">38 Leads</span>
                <span className="text-xs font-bold text-slate-800 block">Contactos atribuidos en la demo</span>
                <p className="text-[10px] text-slate-500 font-medium">
                  38 consultas registradas vía WhatsApp, llamadas y formularios.
                </p>
              </div>
            </div>
          </div>

          {/* WHAT CHANGED? BEFORE / AFTER SECTION */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Evolución en 30 Días • Demo Trend
                </span>
                <h3 className="text-base font-black text-slate-900 mt-0.5">
                  ¿Qué ha cambiado exactamente en tu presencia digital?
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-bold">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase block">Visibilidad Búsqueda</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through">60</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-base font-black text-emerald-700">64</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase block">Visibilidad en IA</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through">37</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-base font-black text-indigo-700">42</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase block">Consistencia Local</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through">74</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-base font-black text-emerald-700">81</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase block">Índice Reputación</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 line-through">86</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-base font-black text-amber-600">88</span>
                </div>
              </div>
            </div>
          </div>

          {/* ACTION IMPACT LINKED TO UNIFIED ACTION MODEL */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Impacto de las Acciones Ejecutadas por Vegen
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-extrabold text-slate-900 block">
                    Acción: Corregir fichas y datos de negocio locales
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium block">
                    Resultado Observado: 3 fichas corregidas en Google Maps, Bing y Apple Maps.
                  </span>
                </div>
                <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 shrink-0">
                  Consistencia de información +7%
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-extrabold text-slate-900 block">
                    Acción: Publicar contenido educativo Passivhaus
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium block">
                    Resultado Observado: 2 artículos y 4 carruseles publicados en canales sociales y blog.
                  </span>
                </div>
                <span className="text-[10px] font-black text-indigo-800 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-300 shrink-0">
                  Monitoreo de IA en progreso
                </span>
              </div>
            </div>
          </div>

          {/* VEGEN INSIGHTS SUMMARY & NEXT STEPS CTA */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-cyan-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-indigo-800 space-y-4">
            <span className="text-[10px] font-black uppercase text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-700">
              Conclusión de Vegen
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-300 uppercase block">¿Qué es lo que más ha ayudado?</span>
                <p className="text-white font-bold leading-relaxed">
                  "Tu mayor avance provino de corregir la información de negocio en mapas y publicar contenido educativo sobre Passivhaus."
                </p>
              </div>

              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                <span className="text-[10px] font-extrabold text-amber-300 uppercase block">¿Qué necesita atención ahora?</span>
                <p className="text-white font-bold leading-relaxed">
                  "La visibilidad en modelos de IA (ChatGPT y Perplexity) sigue siendo tu mayor oportunidad de crecimiento."
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => navigate('/vegen-agent')}
                className="py-3 px-5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2"
              >
                <Bot className="w-4 h-4" />
                <span>PREGUNTAR A VEGEN QUÉ HACER AHORA</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ADVANCED CROSS-CHANNEL ANALYTICS VIEW */
        /* ========================================================================= */
        <div className="space-y-6">
          {/* TIME RANGE SWITCHER */}
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <span className="text-xs font-black uppercase text-slate-900">Rango Temporal de Análisis</span>
            <div className="flex gap-1 p-1 bg-slate-100 rounded-xl text-xs font-bold">
              <button
                onClick={() => setTimeRange('7d')}
                className={`px-3 py-1 rounded-lg cursor-pointer ${
                  timeRange === '7d' ? 'bg-white text-indigo-900 shadow-2xs' : 'text-slate-600'
                }`}
              >
                7 Días
              </button>
              <button
                onClick={() => setTimeRange('30d')}
                className={`px-3 py-1 rounded-lg cursor-pointer ${
                  timeRange === '30d' ? 'bg-white text-indigo-900 shadow-2xs' : 'text-slate-600'
                }`}
              >
                30 Días
              </button>
              <button
                onClick={() => setTimeRange('90d')}
                className={`px-3 py-1 rounded-lg cursor-pointer ${
                  timeRange === '90d' ? 'bg-white text-indigo-900 shadow-2xs' : 'text-slate-600'
                }`}
              >
                90 Días
              </button>
            </div>
          </div>

          {/* ADVANCED CHART SIMULATION */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                Tendencia Multicanal Relativa ({timeRange})
              </h3>
              <span className="text-[10px] font-bold text-slate-400">Puntuación 0-100</span>
            </div>

            <div className="h-44 flex items-end justify-between gap-3 pt-6 px-4 border-b border-slate-100 pb-2">
              <div className="w-full bg-slate-100 rounded-t-xl h-[55%] relative group hover:bg-indigo-100 transition-all">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-600">Semana 1</span>
              </div>
              <div className="w-full bg-slate-100 rounded-t-xl h-[65%] relative group hover:bg-indigo-100 transition-all">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-600">Semana 2</span>
              </div>
              <div className="w-full bg-indigo-200 rounded-t-xl h-[72%] relative group hover:bg-indigo-300 transition-all">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-indigo-800">Semana 3</span>
              </div>
              <div className="w-full bg-indigo-600 rounded-t-xl h-[76%] relative group shadow-sm">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-indigo-900">Actual (76)</span>
              </div>
            </div>
          </div>

          {/* ATTRIBUTION METHODOLOGY MATRIX */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Modelo de Atribución Observada vs Asociada (Demo)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-emerald-800 uppercase block">Atribución Observada</span>
                <p className="text-slate-800 font-bold">Acciones con enlace directo confirmado o llamada iniciada desde ficha local.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-indigo-800 uppercase block">Atribución Asociada</span>
                <p className="text-slate-800 font-bold">Crecimiento correlativo de tráfico tras publicaciones en redes y prensa.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-black text-amber-800 uppercase block">Contribución Probable</span>
                <p className="text-slate-800 font-bold">Aumento de referencias en respuestas de ChatGPT tras la inyección de Schema.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
