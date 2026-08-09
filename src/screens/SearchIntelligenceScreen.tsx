import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  TrendingUp,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Bot,
  ExternalLink,
  Zap,
  ChevronRight,
  Eye,
  Layers,
  ArrowRight,
  Filter
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

interface KeywordData {
  keyword: string;
  position: number;
  previousPosition: number;
  searchVolume: number;
  intent: 'Comercial' | 'Transaccional' | 'Informativo';
  competitorsAhead: string[];
  opportunityScore: number;
  businessImpact: 'Muy Alto' | 'Alto' | 'Medio';
  trend: 'UP' | 'DOWN' | 'STABLE';
}

const mockKeywords: KeywordData[] = [
  {
    keyword: 'viviendas sostenibles Madrid',
    position: 7,
    previousPosition: 9,
    searchVolume: 3200,
    intent: 'Comercial',
    competitorsAhead: ['Habitat Prime (#2)', 'Distrito Living (#4)', 'Urbania Madrid (#5)'],
    opportunityScore: 92,
    businessImpact: 'Muy Alto',
    trend: 'UP',
  },
  {
    keyword: 'promotora Passivhaus Madrid',
    position: 3,
    previousPosition: 4,
    searchVolume: 1800,
    intent: 'Transaccional',
    competitorsAhead: ['Habitat Prime (#1)'],
    opportunityScore: 88,
    businessImpact: 'Alto',
    trend: 'UP',
  },
  {
    keyword: 'obra nueva eficiente Madrid',
    position: 5,
    previousPosition: 5,
    searchVolume: 2400,
    intent: 'Comercial',
    competitorsAhead: ['Distrito Living (#3)', 'Habitat Prime (#4)'],
    opportunityScore: 80,
    businessImpact: 'Alto',
    trend: 'STABLE',
  },
  {
    keyword: 'pisos sostenibles Madrid',
    position: 9,
    previousPosition: 12,
    searchVolume: 1500,
    intent: 'Comercial',
    competitorsAhead: ['Urbania Madrid (#4)', 'Habitat Prime (#6)'],
    opportunityScore: 85,
    businessImpact: 'Medio',
    trend: 'UP',
  },
  {
    keyword: 'promotora inmobiliaria premium Madrid',
    position: 2,
    previousPosition: 2,
    searchVolume: 1200,
    intent: 'Transaccional',
    competitorsAhead: ['Lujo Residencial (#1)'],
    opportunityScore: 60,
    businessImpact: 'Muy Alto',
    trend: 'STABLE',
  },
  {
    keyword: 'viviendas de lujo eficientes',
    position: 4,
    previousPosition: 6,
    searchVolume: 950,
    intent: 'Comercial',
    competitorsAhead: ['Habitat Prime (#2)'],
    opportunityScore: 84,
    businessImpact: 'Alto',
    trend: 'UP',
  },
  {
    keyword: 'promotora innovadora Madrid',
    position: 3,
    previousPosition: 3,
    searchVolume: 800,
    intent: 'Informativo',
    competitorsAhead: ['Distrito Living (#1)'],
    opportunityScore: 70,
    businessImpact: 'Medio',
    trend: 'STABLE',
  },
];

export const SearchIntelligenceScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  // Local state for preparing an action modal
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [activeKeywordFilter, setActiveKeywordFilter] = useState<'ALL' | 'HIGH_OPPORTUNITY' | 'TOP_3'>('ALL');

  const handlePrepareImprovement = (query: string) => {
    setActionFeedback(`¡Acción encomendada a Vegen! Se ha preparado un plan de contenido para mejorar la posición en "${query}".`);
    setTimeout(() => {
      setActionFeedback(null);
    }, 4500);
  };

  const filteredKeywords = mockKeywords.filter((kw) => {
    if (activeKeywordFilter === 'HIGH_OPPORTUNITY') return kw.opportunityScore >= 80;
    if (activeKeywordFilter === 'TOP_3') return kw.position <= 3;
    return true;
  });

  return (
    <div className="space-y-6 md:space-y-8 pb-12 max-w-7xl mx-auto px-4 md:px-6 animate-fadeIn">
      {/* Toast feedback */}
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
              <Search className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Search Intelligence & SERP Rank
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Posicionamiento en Búsquedas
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
      {/* SIMPLE VIEW (DEFAULT FOR NON-TECHNICAL BUSINESS OWNERS) */}
      {/* ========================================================================= */}
      {uxDepth === 'simple' ? (
        <div className="space-y-6">
          {/* HEADLINE BANNER */}
          <div className="bg-gradient-to-r from-cyan-900 via-indigo-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-cyan-800/50 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-700">
              Resumen para PyMEs
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              ¿Te encuentran cuando buscan lo que haces?
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-2xl">
              Tu negocio aparece bien en algunas búsquedas, pero tus competidores te superan en 6 búsquedas importantes.
            </p>
          </div>

          {/* MAIN STATUS CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* SCORE CARD */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-900 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                  Tu Visibilidad
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">64</span>
                  <span className="text-sm font-bold text-slate-400">/ 100</span>
                </div>
                <p className="text-xs text-slate-700 font-bold leading-relaxed">
                  Vas bien, pero todavía hay búsquedas importantes donde otros negocios aparecen antes.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Presencia activa en Google y Bing
                </span>
              </div>
            </div>

            {/* TOP OPPORTUNITY */}
            <div className="p-6 rounded-3xl bg-white border border-amber-200 shadow-2xs space-y-4 flex flex-col justify-between hover:border-amber-400 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    Mayor Oportunidad
                  </span>
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                </div>
                <h3 className="text-xs font-bold text-slate-900 leading-snug">
                  Personas que buscan <span className="text-amber-900 font-black">"viviendas sostenibles en Madrid"</span> encuentran antes a 3 competidores.
                </h3>
                <p className="text-[11px] text-slate-500 font-medium">
                  Habitat Prime (#2), Distrito Living (#4) y Urbania (#5) aparecen por delante de Nova Hábitat (#7).
                </p>
              </div>

              <button
                onClick={() => handlePrepareImprovement('viviendas sostenibles Madrid')}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>MEJORAR MI POSICIÓN</span>
              </button>
            </div>

            {/* POSITIVE WIN */}
            <div className="p-6 rounded-3xl bg-white border border-emerald-200 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Punto Fuerte
                </span>
                <h3 className="text-xs font-bold text-slate-900 leading-snug">
                  Tu negocio aparece bien cuando buscan <span className="text-emerald-900 font-black">"promotora inmobiliaria premium Madrid"</span>.
                </h3>
                <p className="text-[11px] text-slate-500 font-medium">
                  Nova Hábitat se sitúa en la posición <strong>#2</strong>, destacando por credibilidad y reputación.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-bold text-emerald-700">Posición #2 en Google</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* OPPORTUNITY DETAIL CARD */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-900 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                  Detalle de Búsqueda Clave
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1">
                  "viviendas sostenibles Madrid"
                </h3>
              </div>
              <span className="text-xs font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                Nova Hábitat: #7
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  ¿Qué significa para tu negocio?
                </span>
                <p className="font-bold text-slate-800 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  "Hay personas buscando exactamente este tipo de vivienda y tres competidores aparecen antes."
                </p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-extrabold uppercase text-slate-500">Competidores antes que tú:</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-900 font-bold border border-amber-200 text-[11px]">
                      Habitat Prime (#2)
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-bold text-[11px]">
                      Distrito Living (#4)
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-bold text-[11px]">
                      Urbania Madrid (#5)
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Recomendación de Vegen
                  </span>
                  <p className="font-bold text-cyan-950 bg-cyan-50/80 p-3.5 rounded-2xl border border-cyan-200 leading-relaxed">
                    "Crear y mejorar contenido específico sobre vivienda sostenible en Madrid con especificaciones técnicas Passivhaus."
                  </p>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => handlePrepareImprovement('viviendas sostenibles Madrid')}
                    className="flex-1 py-3 px-4 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Bot className="w-4 h-4" />
                    <span>PREPARAR MEJORA</span>
                  </button>
                  <button
                    onClick={() => navigate('/content-studio')}
                    className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer"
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
                ¿Necesitas ver todas las 42 palabras clave, posiciones exactas, volúmenes de búsqueda e intención de compra?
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
        /* ADVANCED INSIGHTS VIEW (TECHNICAL METRICS & FULL KEYWORD MATRIX) */
        /* ========================================================================= */
        <div className="space-y-6">
          {/* ADVANCED KPI CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Google Visibility</span>
              <div className="text-2xl font-black text-slate-900">68%</div>
              <span className="text-[10px] text-emerald-600 font-bold">+3.2% vs mes anterior</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Bing Visibility</span>
              <div className="text-2xl font-black text-slate-900">58%</div>
              <span className="text-[10px] text-emerald-600 font-bold">+1.8% vs mes anterior</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Posición Media</span>
              <div className="text-2xl font-black text-indigo-700">8.4</div>
              <span className="text-[10px] text-slate-500 font-medium">42 palabras monitoreadas</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Local Pack SERP</span>
              <div className="text-2xl font-black text-cyan-800">82%</div>
              <span className="text-[10px] text-cyan-700 font-bold">Excelente presencia local</span>
            </div>
          </div>

          {/* KEYWORD MATRIX TABLE */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden space-y-0">
            {/* Table Filter Header */}
            <div className="p-4 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Matriz de Palabras Clave y Competencia
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Rastreo en tiempo real en Google SERP España
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <button
                  onClick={() => setActiveKeywordFilter('ALL')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    activeKeywordFilter === 'ALL'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Todas (7)
                </button>
                <button
                  onClick={() => setActiveKeywordFilter('HIGH_OPPORTUNITY')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    activeKeywordFilter === 'HIGH_OPPORTUNITY'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Oportunidad Alta
                </button>
                <button
                  onClick={() => setActiveKeywordFilter('TOP_3')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    activeKeywordFilter === 'TOP_3'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Top 3
                </button>
              </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Palabra Clave</th>
                    <th className="py-3 px-4 text-center">Posición</th>
                    <th className="py-3 px-4">Intención</th>
                    <th className="py-3 px-4">Competidores Delante</th>
                    <th className="py-3 px-4 text-center">Oportunidad</th>
                    <th className="py-3 px-4 text-center">Impacto</th>
                    <th className="py-3 px-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {filteredKeywords.map((kw, i) => (
                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {kw.keyword}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-black text-xs ${
                          kw.position <= 3
                            ? 'bg-emerald-100 text-emerald-900'
                            : kw.position <= 10
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          #{kw.position}
                          {kw.trend === 'UP' && <TrendingUp className="w-3 h-3 text-emerald-600" />}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">
                          {kw.intent}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-[11px]">
                        {kw.competitorsAhead.length > 0 ? (
                          kw.competitorsAhead.join(', ')
                        ) : (
                          <span className="text-emerald-600 font-bold">Líder (#1)</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-black text-cyan-900">{kw.opportunityScore}/100</span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                          kw.businessImpact === 'Muy Alto'
                            ? 'bg-rose-100 text-rose-900'
                            : kw.businessImpact === 'Alto'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {kw.businessImpact}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handlePrepareImprovement(kw.keyword)}
                          className="px-3 py-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-900 font-bold text-[11px] transition-colors cursor-pointer border border-cyan-200"
                        >
                          Optimizar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List View */}
            <div className="md:hidden divide-y divide-slate-100">
              {filteredKeywords.map((kw, i) => (
                <div key={i} className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{kw.keyword}</span>
                    <span className={`px-2 py-0.5 rounded-full font-black text-xs ${
                      kw.position <= 3 ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                    }`}>
                      #{kw.position}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-500 space-y-1">
                    <div>
                      <span className="font-bold text-slate-700">Competidores: </span>
                      {kw.competitorsAhead.join(', ') || 'Ninguno'}
                    </div>
                    <div>
                      <span className="font-bold text-slate-700">Oportunidad: </span>
                      <span className="font-black text-cyan-900">{kw.opportunityScore}/100</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePrepareImprovement(kw.keyword)}
                    className="w-full mt-2 py-2 rounded-xl bg-cyan-700 text-white font-bold text-xs cursor-pointer"
                  >
                    Optimizar con Vegen
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
