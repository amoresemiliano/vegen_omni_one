import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Star,
  CheckCircle2,
  AlertCircle,
  ThumbsUp,
  Send,
  Bot,
  Zap,
  Eye,
  Layers,
  Sparkles,
  TrendingUp,
  Clock,
  Filter
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  platform: 'Google Business' | 'Facebook' | 'Trustpilot' | 'TripAdvisor';
  date: string;
  comment: string;
  suggestedReply?: string;
  status: 'PENDING_REPLY' | 'REPLIED';
  topics: string[];
}

const mockReviews: ReviewItem[] = [
  {
    id: 'rev_1',
    author: 'Carlos M.',
    rating: 5,
    platform: 'Google Business',
    date: 'Hace 4 horas',
    comment: 'Muy buena atención en el showroom de Serrano y nos encantó el nivel de eficiencia energética del proyecto Passivhaus.',
    suggestedReply: '¡Muchas gracias, Carlos! En Nova Hábitat la eficiencia energética y la atención personalizada son nuestra prioridad. Te enviamos por privado el dossier técnico previo de las próximas promociones.',
    status: 'PENDING_REPLY',
    topics: ['Atención', 'Calidad Passivhaus', 'Showroom'],
  },
  {
    id: 'rev_2',
    author: 'Elena R.',
    rating: 5,
    platform: 'Google Business',
    date: 'Ayer',
    comment: 'Instalaciones impecables y diseño de viviendas de alto nivel de sostenibilidad.',
    suggestedReply: '¡Muchas gracias, Elena! Nos reconforta saber que nuestro compromiso con la arquitectura sostenible se refleja en la experiencia de nuestros clientes.',
    status: 'PENDING_REPLY',
    topics: ['Diseño', 'Sostenibilidad'],
  },
  {
    id: 'rev_3',
    author: 'Marcos P.',
    rating: 5,
    platform: 'Trustpilot',
    date: 'Hace 3 días',
    comment: 'Proceso de compra transparente y el ahorro térmico en la vivienda es totalmente real.',
    status: 'REPLIED',
    topics: ['Proceso de compra', 'Ahorro térmico'],
  },
  {
    id: 'rev_4',
    author: 'Lucía G.',
    rating: 4,
    platform: 'Facebook',
    date: 'Hace 5 días',
    comment: 'Excelente calidad en acabados. Tardaron un poco en responder a mi primera consulta por email pero luego todo perfecto.',
    status: 'REPLIED',
    topics: ['Tiempo de respuesta', 'Acabados'],
  },
];

export const ReputationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(mockReviews);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const pendingReviews = reviewsList.filter((r) => r.status === 'PENDING_REPLY');

  const handleApproveReply = (reviewId: string) => {
    setReviewsList((prev) =>
      prev.map((rev) => (rev.id === reviewId ? { ...rev, status: 'REPLIED' } : rev))
    );
    setActionFeedback('¡Respuesta aprobada y publicada en la plataforma oficial!');
    setTimeout(() => {
      setActionFeedback(null);
    }, 4500);
  };

  const handleApproveAllPending = () => {
    setReviewsList((prev) => prev.map((rev) => ({ ...rev, status: 'REPLIED' })));
    setActionFeedback('¡Todas las respuestas pendientes han sido publicadas con éxito por Vegen!');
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
              <MessageSquare className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Reputation & Review Intelligence
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Reputación y Opiniones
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
          {/* HERO SCORE & HEADLINE BANNER */}
          <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-cyan-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-indigo-800/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-700">
                Resumen para PyMEs
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                ¿Qué dicen tus clientes de tu negocio?
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                Tus clientes hablan muy bien de ti. Tienes una valoración destacada de <strong className="text-amber-300">4.8 / 5</strong> en internet.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-4 shrink-0">
              <div className="text-center">
                <div className="text-4xl font-black text-amber-300 flex items-center justify-center gap-1">
                  <span>4.8</span>
                  <Star className="w-7 h-7 fill-amber-300 text-amber-300" />
                </div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block mt-0.5">
                  Valoración Media
                </span>
              </div>
            </div>
          </div>

          {/* PRIORITY BANNER IF PENDING REVIEWS */}
          {pendingReviews.length > 0 && (
            <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-amber-900 block">
                    Tienes {pendingReviews.length} reseñas esperando respuesta
                  </span>
                  <span className="text-xs text-amber-800 font-medium">
                    Responder rápido mejora tu posicionamiento en Google Maps y genera confianza.
                  </span>
                </div>
              </div>

              <button
                onClick={handleApproveAllPending}
                className="py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2 shrink-0"
              >
                <Bot className="w-4 h-4" />
                <span>RESPONDER TODAS CON VEGEN</span>
              </button>
            </div>
          )}

          {/* POSITIVE HIGHLIGHT CARD */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
            <ThumbsUp className="w-5 h-5 text-emerald-700 shrink-0" />
            <span className="text-xs font-bold text-emerald-950">
              Buenas noticias: las menciones sobre calidad y diseño de viviendas Passivhaus han aumentado un <strong>+28%</strong>.
            </span>
          </div>

          {/* REVIEWS LIST WITH SUGGESTED RESPONSES */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              Últimas Opiniones de Clientes
            </h3>

            <div className="space-y-4">
              {reviewsList.map((rev) => (
                <div
                  key={rev.id}
                  className={`p-6 rounded-3xl bg-white border shadow-2xs space-y-4 transition-all ${
                    rev.status === 'PENDING_REPLY'
                      ? 'border-amber-300 hover:border-amber-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 block">{rev.author}</span>
                        <span className="text-[10px] text-slate-400 font-medium">{rev.platform} • {rev.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-800 font-medium leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  {/* SUGGESTED REPLY BOX IF PENDING */}
                  {rev.status === 'PENDING_REPLY' && rev.suggestedReply && (
                    <div className="p-4 rounded-2xl bg-cyan-50/80 border border-cyan-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-900 flex items-center gap-1">
                          <Bot className="w-3.5 h-3.5 text-cyan-700" />
                          Respuesta Sugerida por Vegen
                        </span>
                        <span className="text-[10px] text-cyan-800 font-bold bg-cyan-100 px-2 py-0.5 rounded-full">
                          98% Afinidad de Tono
                        </span>
                      </div>

                      <p className="text-xs font-bold text-slate-900 leading-relaxed">
                        {rev.suggestedReply}
                      </p>

                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => handleApproveReply(rev.id)}
                          className="py-2 px-4 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>APROBAR RESPUESTA</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {rev.status === 'REPLIED' && (
                    <div className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Respuesta publicada</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ADVANCED INSIGHTS VIEW */
        /* ========================================================================= */
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Google Business</span>
              <div className="text-2xl font-black text-slate-900">4.9 ⭐</div>
              <span className="text-[10px] text-slate-500 font-medium">142 opiniones analizadas</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Facebook & Redes</span>
              <div className="text-2xl font-black text-slate-900">4.7 ⭐</div>
              <span className="text-[10px] text-slate-500 font-medium">38 opiniones</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Trustpilot</span>
              <div className="text-2xl font-black text-slate-900">4.6 ⭐</div>
              <span className="text-[10px] text-slate-500 font-medium">24 opiniones</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Tasa de Respuesta</span>
              <div className="text-2xl font-black text-emerald-600">98%</div>
              <span className="text-[10px] text-emerald-600 font-bold">Tiempo medio: 1.4 horas</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              Análisis de Sentimiento por Temas Clave
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Calidad y Passivhaus</span>
                <div className="text-sm font-black text-emerald-700">96% Positivo</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Atención Showroom</span>
                <div className="text-sm font-black text-emerald-700">94% Positivo</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Diseño & Acabados</span>
                <div className="text-sm font-black text-emerald-700">92% Positivo</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Tiempo de Respuesta</span>
                <div className="text-sm font-black text-amber-700">78% Positivo</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Relación Calidad/Precio</span>
                <div className="text-sm font-black text-emerald-700">89% Positivo</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400">Sostenibilidad</span>
                <div className="text-sm font-black text-emerald-700">98% Positivo</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
