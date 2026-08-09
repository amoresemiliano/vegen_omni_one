import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  TrendingUp,
  AlertCircle,
  Bot,
  Zap,
  Eye,
  Layers,
  ArrowRight,
  Shield,
  Award,
  Sparkles,
  Search,
  MessageSquare,
  Globe
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

interface CompetitorInfo {
  name: string;
  shareOfVoice: string;
  winAreas: string[];
  loseAreas: string[];
  simpleSummary: string;
  observedAdvantage: string;
  likelyFactors: string[];
  actionLabel: string;
}

const mockCompetitors: CompetitorInfo[] = [
  {
    name: 'Habitat Prime',
    shareOfVoice: '31%',
    winAreas: ['Recomendaciones IA', 'Visibilidad Búsqueda', 'Frecuencia de Contenido'],
    loseAreas: ['Reputación (4.6 vs 4.8)', 'Presencia Local Maps'],
    simpleSummary: 'Te supera principalmente en visibilidad en IA y contenido editorial.',
    observedAdvantage: 'Aparece en más búsquedas de desarrollo sostenible y recomendaciones directas en ChatGPT.',
    likelyFactors: ['Presencia en publicaciones editoriales de terceros', 'Cobertura temática sobre Passivhaus', 'Frecuencia de publicación semanal'],
    actionLabel: 'VER QUÉ PODEMOS APRENDER',
  },
  {
    name: 'Distrito Living',
    shareOfVoice: '22%',
    winAreas: ['Engaging en Instagram', 'Vídeos de Proyectos'],
    loseAreas: ['Reputación', 'Alineación de Marca'],
    simpleSummary: 'Destaca en publicaciones dinámicas y vídeos en redes sociales.',
    observedAdvantage: 'Consigue mayor alcance orgánico en carruseles educativos de Instagram.',
    likelyFactors: ['Contenido audiovisual de visitas virtuales', 'Formato historias breves de obras'],
    actionLabel: 'CREAR CONTENIDO INSPIRADO',
  },
  {
    name: 'Urbania Madrid',
    shareOfVoice: '18%',
    winAreas: ['Búsquedas Generales Obra Nueva'],
    loseAreas: ['Especialización Sostenible', 'Atención en Reseñas'],
    simpleSummary: 'Tiene mayor volumen en búsquedas generales de obra nueva.',
    observedAdvantage: 'Posiciona en términos amplios no especializados de edificación.',
    likelyFactors: ['Antigüedad del dominio web', 'Catálogo amplio no focalizado'],
    actionLabel: 'COMPETIR EN BÚSQUEDAS CLAVE',
  },
];

export const CompetitorsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const handleCreateStrategicPlan = (competitorName: string) => {
    setActionFeedback(`¡Plan estratégico creado por Vegen! Se ha preparado una hoja de ruta para ganar terreno frente a ${competitorName}.`);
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
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <Users className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Competitor Intelligence Radar
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Análisis de Competencia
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
          {/* HEADLINE HERO BANNER */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-cyan-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-slate-800 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-700">
              Resumen para PyMEs
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              ¿Dónde está ganando tu competencia?
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-2xl">
              Encontramos 3 áreas donde otros negocios tienen más visibilidad y 2 áreas clave donde Nova Hábitat va por delante.
            </p>
          </div>

          {/* WHERE THEY WIN vs WHERE YOU WIN SUMMARY BOX */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* WHERE THEY WIN */}
            <div className="p-6 rounded-3xl bg-amber-50/60 border border-amber-200 shadow-2xs space-y-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
                DÓNDE GANAN ELLOS
              </span>
              <ul className="space-y-2 text-xs font-bold text-slate-800">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  <span>Recomendaciones en herramientas de IA (ChatGPT & Perplexity)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  <span>Posicionamiento en búsquedas de vivienda sostenible</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  <span>Frecuencia de publicación de contenido editorial</span>
                </li>
              </ul>
            </div>

            {/* WHERE YOU WIN */}
            <div className="p-6 rounded-3xl bg-emerald-50/60 border border-emerald-200 shadow-2xs space-y-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
                DÓNDE GANAS TÚ
              </span>
              <ul className="space-y-2 text-xs font-bold text-slate-800">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Reputación y Opiniones de Clientes (4.8 ⭐ vs 4.6 ⭐)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Presencia Local y Ficha de Showroom en Madrid</span>
                </li>
              </ul>
            </div>
          </div>

          {/* 3 COMPETITOR CARDS */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              Tus 3 Competidores Principales en Madrid
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {mockCompetitors.map((comp, i) => (
                <div
                  key={i}
                  className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between space-y-4 hover:border-cyan-300 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-black text-slate-900">{comp.name}</h4>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        Cuota {comp.shareOfVoice}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-800 leading-snug bg-slate-50 p-3 rounded-2xl border border-slate-200">
                      "{comp.simpleSummary}"
                    </p>

                    <div className="space-y-1 text-[11px]">
                      <span className="font-extrabold text-slate-500 uppercase text-[9px] block">Factores Observados:</span>
                      <ul className="space-y-1 text-slate-600 font-medium">
                        {comp.likelyFactors.map((f, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-cyan-600 font-black">•</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCreateStrategicPlan(comp.name)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Bot className="w-3.5 h-3.5 text-cyan-400" />
                    <span>CERRAR LA BRECHA</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* PROGRESSIVE DISCLOSURE FOOTER */}
          <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="text-xs font-bold text-slate-700">
                ¿Quieres comparar la matriz completa de los 8 pilares (Búsqueda, IA, Redes, Opiniones, Local, Web, Contenido y Autoridad)?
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
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Matriz Comparativa de 8 Pilares Estratégicos
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Benchmark relativo de Nova Hábitat frente a competidores en Madrid
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">Pilar</th>
                    <th className="py-3.5 px-4 font-black text-cyan-900 bg-cyan-50/50">Nova Hábitat</th>
                    <th className="py-3.5 px-4">Habitat Prime</th>
                    <th className="py-3.5 px-4">Distrito Living</th>
                    <th className="py-3.5 px-4">Urbania Madrid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Búsqueda (SEO)</td>
                    <td className="py-3 px-4 font-bold text-cyan-900 bg-cyan-50/30">64 / 100</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">82 / 100</td>
                    <td className="py-3 px-4 text-slate-600">71 / 100</td>
                    <td className="py-3 px-4 text-slate-600">75 / 100</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Visibilidad IA</td>
                    <td className="py-3 px-4 font-bold text-cyan-900 bg-cyan-50/30">42 / 100</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">78 / 100</td>
                    <td className="py-3 px-4 text-slate-600">54 / 100</td>
                    <td className="py-3 px-4 text-slate-600">48 / 100</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Redes Sociales</td>
                    <td className="py-3 px-4 font-bold text-cyan-900 bg-cyan-50/30">78 / 100</td>
                    <td className="py-3 px-4 text-slate-600">80 / 100</td>
                    <td className="py-3 px-4 text-emerald-700 font-bold">88 / 100</td>
                    <td className="py-3 px-4 text-slate-600">62 / 100</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Reputación</td>
                    <td className="py-3 px-4 font-black text-emerald-700 bg-cyan-50/30">88 / 100 (Líder)</td>
                    <td className="py-3 px-4 text-slate-600">81 / 100</td>
                    <td className="py-3 px-4 text-slate-600">79 / 100</td>
                    <td className="py-3 px-4 text-slate-600">74 / 100</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Presencia Local</td>
                    <td className="py-3 px-4 font-black text-emerald-700 bg-cyan-50/30">81 / 100 (Líder)</td>
                    <td className="py-3 px-4 text-slate-600">76 / 100</td>
                    <td className="py-3 px-4 text-slate-600">70 / 100</td>
                    <td className="py-3 px-4 text-slate-600">68 / 100</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-900">Salud Web</td>
                    <td className="py-3 px-4 font-bold text-cyan-900 bg-cyan-50/30">75 / 100</td>
                    <td className="py-3 px-4 text-slate-600">84 / 100</td>
                    <td className="py-3 px-4 text-slate-600">72 / 100</td>
                    <td className="py-3 px-4 text-slate-600">79 / 100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
