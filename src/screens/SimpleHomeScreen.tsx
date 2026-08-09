import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  ChevronRight,
  Bot,
  Star,
  Eye,
  MessageSquare,
  PenTool,
  Zap,
  HelpCircle,
  X,
  Layers,
  ThumbsUp
} from 'lucide-react';
import { SimpleOpportunityDrawer, SimpleOpportunity } from '../components/simpleHome/SimpleOpportunityDrawer';
import { useUXDepth } from '../context/UXDepthContext';

export const SimpleHomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { setUxDepth } = useUXDepth();

  // First-time welcome message modal
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  // Opportunity Drawer state
  const [selectedOpportunity, setSelectedOpportunity] = useState<SimpleOpportunity | null>(null);

  // Toast / notification feedback state when user clicks "CORREGIRLO CON VEGEN"
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const sampleOpportunities: Record<string, SimpleOpportunity> = {
    p1: {
      id: 'p1',
      badge: 'INFORMACIÓN DE NEGOCIO',
      title: 'Información diferente sobre tus horarios en 3 sitios',
      description: 'Esto puede provocar que clientes potenciales encuentren datos incorrectos o acudan a tus oficinas cuando está cerrado.',
      whatWeFound: 'Google Maps, Páginas Amarillas y un directorio local muestran horarios de atención contradictorios.',
      whatVegenRecommends: 'Sincronizar automáticamente la información oficial de Nova Hábitat en los 42 directorios relevantes.',
      whatVegenCanDo: [
        'Corregir los datos incoherentes inmediatamente',
        'Proteger tu ficha de negocio contra cambios no autorizados',
        'Notificar a los motores de búsqueda de la actualización'
      ],
      actionLabel: 'CORREGIRLO CON VEGEN AHORA',
      advancedRoute: '/presence-map',
    },
    p2: {
      id: 'p2',
      badge: 'VISIBILIDAD EN IA',
      title: 'Tus competidores aparecen más a menudo en respuestas de IA',
      description: 'Cuando los clientes preguntan a ChatGPT, Gemini o Perplexity por promociones inmobiliarias sostenibles en Madrid, tus competidores son mencionados con mayor frecuencia.',
      whatWeFound: '3 competidores locales tienen más citas estructuradas en artículos técnicos y guías del sector.',
      whatVegenRecommends: 'Publicar contenido con autoridad sobre desarrollo residencial sostenible y actualizar los datos clave en bases de conocimiento.',
      whatVegenCanDo: [
        'Redactar un artículo de alta autoridad sobre viviendas sostenibles',
        'Optimizar la estructura de datos de novahabitat.es',
        'Monitorear la frecuencia de menciones en los modelos de IA'
      ],
      actionLabel: 'MEJORAR MI VISIBILIDAD CON VEGEN',
      advancedRoute: '/ai-visibility',
    },
    p3: {
      id: 'p3',
      badge: 'CONTENIDO Y REDES',
      title: 'Tus publicaciones educativas generan un 2.4x más interés',
      description: 'Los contenidos en los que explicas consejos de compra o sostenibilidad consiguen mucho más alcance que los post puramente comerciales.',
      whatWeFound: 'Las guías breves para compradores de vivienda reciben más comentarios y guardados.',
      whatVegenRecommends: 'Crear una serie de 3 publicaciones semanales centradas en consejos prácticos para compradores.',
      whatVegenCanDo: [
        'Generar automáticamente 3 borradores con tu estilo de marca',
        'Programar la publicación en tus redes sociales',
        'Analizar la respuesta de la audiencia'
      ],
      actionLabel: 'CREAR MÁS CONTENIDO COMO ESTE',
      advancedRoute: '/content-studio',
    },
  };

  const handleExecuteAction = (id: string) => {
    setActionFeedback(`¡Acción encomendada a Vegen! Se ha preparado la optimización para "${sampleOpportunities[id]?.title}".`);
    setTimeout(() => {
      setActionFeedback(null);
    }, 5000);
  };

  return (
    <div className="space-y-8 pb-12 animate-fadeIn max-w-7xl mx-auto px-4 md:px-6">
      {/* Toast Notification */}
      {actionFeedback && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-emerald-700 animate-slideDown">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-bold">{actionFeedback}</span>
        </div>
      )}

      {/* FIRST TIME WELCOME MODAL */}
      {showWelcome && (
        <div className="bg-gradient-to-r from-cyan-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-cyan-800/50">
          <button
            onClick={() => setShowWelcome(false)}
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-8 h-8 text-cyan-300 animate-pulse" />
            </div>

            <div className="space-y-2 flex-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-700">
                ¡Bienvenido a Vegen Omni One!
              </span>
              <h2 className="text-lg md:text-xl font-black text-white tracking-tight">
                Ya está todo preparado para Nova Hábitat.
              </h2>
              <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-2xl">
                A partir de ahora no necesitas revisar dashboards complejos por tu cuenta. Vegen seguirá observando tu presencia digital y te mostrará solamente lo que realmente merece tu atención.
              </p>
            </div>

            <button
              onClick={() => setShowWelcome(false)}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-md transition-all cursor-pointer shrink-0"
            >
              ENTENDIDO
            </button>
          </div>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Resumen de Inicio • Nova Hábitat
            </span>
            <button
              onClick={() => {
                setShowWelcome(true);
                setActionFeedback('Demo reiniciada con la configuración inicial de Nova Hábitat.');
                setTimeout(() => setActionFeedback(null), 4000);
              }}
              className="ml-2 text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2 py-0.5 rounded-md transition-colors cursor-pointer"
              title="Restablecer vista inicial de demo para presentaciones"
            >
              Reiniciar Demo
            </button>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Buenos días.
          </h1>
          <p className="text-sm font-semibold text-slate-600">
            Esto es lo más importante para Nova Hábitat hoy.
          </p>
        </div>

        {/* PRESENCE SCORE CARD TRANSLATION */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-50/80 to-indigo-50/50 border border-cyan-200 flex items-center gap-4 shrink-0 max-w-sm">
          <div className="w-14 h-14 rounded-2xl bg-white border border-cyan-200 flex flex-col items-center justify-center shadow-2xs">
            <span className="text-xl font-black text-cyan-900">72</span>
            <span className="text-[9px] font-bold text-slate-400">/ 100</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-900 bg-cyan-100 px-2 py-0.5 rounded-full">
              Presencia Digital
            </span>
            <p className="text-xs font-bold text-slate-800 leading-snug">
              Va bien, pero todavía hay oportunidades claras para mejorar.
            </p>
            <button
              onClick={() => navigate('/command-center')}
              className="text-[11px] font-extrabold text-cyan-800 hover:text-cyan-950 underline flex items-center gap-1 cursor-pointer pt-0.5"
            >
              <span>Ver análisis completo</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* POSITIVE WINS BANNER */}
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
            <ThumbsUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-black text-emerald-950 block">¡Buenas noticias!</span>
            <span className="text-xs text-emerald-800 font-medium">
              Tus reseñas están funcionando muy bien. Tu valoración media es de <strong>4.8 ⭐</strong> en comparación con la referencia de tu zona.
            </span>
          </div>
        </div>
      </div>

      {/* TODAY'S TOP 3 PRIORITIES */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-600"></span>
            3 Prioridades de Hoy
          </h2>
          <span className="text-xs text-slate-400 font-medium">Ordenadas por impacto directo</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* PRIORITY 1 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs hover:border-amber-300 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200">
                  PRIORIDAD 1
                </span>
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>

              <h3 className="text-sm font-black text-slate-900 leading-snug uppercase">
                MÁS PERSONAS PODRÍAN ENCONTRARTE
              </h3>

              <p className="text-xs text-slate-700 font-bold leading-relaxed">
                Encontramos información diferente sobre tus horarios en 3 sitios.
              </p>

              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                Esto puede hacer que algunos clientes encuentren datos incorrectos o acudan a tu negocio cuando está cerrado.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => handleExecuteAction('p1')}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer"
              >
                CORREGIRLO CON VEGEN
              </button>
              <button
                onClick={() => setSelectedOpportunity(sampleOpportunities.p1)}
                className="w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition-colors cursor-pointer"
              >
                Ver detalles
              </button>
            </div>
          </div>

          {/* PRIORITY 2 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-300 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900 bg-indigo-100 px-2.5 py-0.5 rounded-full border border-indigo-200">
                  PRIORIDAD 2
                </span>
                <Sparkles className="w-4 h-4 text-indigo-600" />
              </div>

              <h3 className="text-sm font-black text-slate-900 leading-snug uppercase">
                TU COMPETENCIA APARECE MÁS EN IA
              </h3>

              <p className="text-xs text-slate-700 font-bold leading-relaxed">
                Cuando alguien pregunta por empresas como la tuya, tus competidores aparecen más a menudo.
              </p>

              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                Puedes destacar tu experiencia en residencial sostenible para ganar presencia en recomendaciones.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => setSelectedOpportunity(sampleOpportunities.p2)}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer"
              >
                MEJORAR MI VISIBILIDAD
              </button>
              <button
                onClick={() => navigate('/ai-visibility')}
                className="w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition-colors cursor-pointer"
              >
                Ver análisis avanzado
              </button>
            </div>
          </div>

          {/* PRIORITY 3 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  PRIORIDAD 3
                </span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>

              <h3 className="text-sm font-black text-slate-900 leading-snug uppercase">
                ESTE CONTENIDO FUNCIONA ESPECIALMENTE BIEN
              </h3>

              <p className="text-xs text-slate-700 font-bold leading-relaxed">
                Tus publicaciones educativas están consiguiendo mucha más atención.
              </p>

              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                Los consejos útiles sobre compra sostenible generan un 2.4x más interacciones.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <button
                onClick={() => navigate('/content-studio')}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer"
              >
                CREAR MÁS COMO ESTE
              </button>
              <button
                onClick={() => navigate('/social')}
                className="w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[11px] transition-colors cursor-pointer"
              >
                Ver resultados
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* VEGEN AGENT SIMPLE CARD & BUSINESS PROGRESS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* VEGEN AGENT CARD */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-cyan-900 via-indigo-950 to-slate-900 text-white shadow-lg space-y-5 flex flex-col justify-between border border-cyan-800/40">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-white/10 border border-white/20">
                  <Bot className="w-5 h-5 text-cyan-300" />
                </div>
                <span className="text-xs font-black uppercase tracking-wider text-cyan-300">
                  Agente Autónomo Vegen
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold uppercase">
                Activo
              </span>
            </div>

            <h3 className="text-lg font-black text-white">
              Vegen está trabajando para ti.
            </h3>

            <div className="space-y-2 pt-1 text-xs font-medium text-slate-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Revisó 42 lugares donde puede aparecer tu negocio</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Encontró 3 oportunidades importantes para destacar</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Preparó 2 acciones listas para tu aprobación</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/vegen-agent')}
            className="w-full py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>VER QUÉ PREPARÓ VEGEN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* BUSINESS PROGRESS CARD */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Tu negocio está mejorando
              </h3>
              <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-2.5 py-0.5 rounded-full">
                Evolución
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Más visible</span>
                <div className="text-lg font-black text-emerald-600 flex items-center gap-1">
                  <span>+4</span>
                  <span className="text-[10px] font-bold text-slate-500">puntos</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Información</span>
                <div className="text-sm font-black text-cyan-700">
                  Mejorando
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Reputación</span>
                <div className="text-sm font-black text-indigo-700 flex items-center gap-1">
                  <span>Muy buena</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Contenido</span>
                <div className="text-sm font-black text-emerald-700">
                  Alto rendimiento
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/presence-map')}
            className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Ver progreso completo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
          Acciones Rápidas
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => navigate('/content-studio')}
            className="p-4 rounded-2xl bg-white hover:bg-cyan-50/50 border border-slate-200 hover:border-cyan-300 text-left transition-all cursor-pointer shadow-2xs space-y-1"
          >
            <PenTool className="w-5 h-5 text-cyan-600 mb-1" />
            <span className="text-xs font-bold text-slate-900 block">Crear una publicación</span>
            <span className="text-[10px] text-slate-500 font-medium block">Contenido redes e IA</span>
          </button>

          <button
            onClick={() => navigate('/social')}
            className="p-4 rounded-2xl bg-white hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-300 text-left transition-all cursor-pointer shadow-2xs space-y-1"
          >
            <MessageSquare className="w-5 h-5 text-indigo-600 mb-1" />
            <span className="text-xs font-bold text-slate-900 block">Responder mensajes</span>
            <span className="text-[10px] text-slate-500 font-medium block">Buzón unificado</span>
          </button>

          <button
            onClick={() => navigate('/action-center')}
            className="p-4 rounded-2xl bg-white hover:bg-amber-50/50 border border-slate-200 hover:border-amber-300 text-left transition-all cursor-pointer shadow-2xs space-y-1"
          >
            <Zap className="w-5 h-5 text-amber-600 mb-1" />
            <span className="text-xs font-bold text-slate-900 block">Ver mis oportunidades</span>
            <span className="text-[10px] text-slate-500 font-medium block">3 pendientes de revisión</span>
          </button>

          <button
            onClick={() => navigate('/vegen-agent')}
            className="p-4 rounded-2xl bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 text-left transition-all cursor-pointer shadow-2xs space-y-1"
          >
            <Bot className="w-5 h-5 text-emerald-600 mb-1" />
            <span className="text-xs font-bold text-slate-900 block">Preguntar a Vegen</span>
            <span className="text-[10px] text-slate-500 font-medium block">Asistente en vivo</span>
          </button>
        </div>
      </div>

      {/* ADVANCED DISCLOSURE FOOTER BANNER */}
      <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5 text-indigo-600 shrink-0" />
          <span className="text-xs font-bold text-slate-700">
            ¿Quieres ver todas las métricas técnicas, citaciones y matrices de competencia?
          </span>
        </div>
        <button
          onClick={() => setUxDepth('advanced')}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors cursor-pointer shrink-0"
        >
          Activar Advanced Insights
        </button>
      </div>

      {/* OPPORTUNITY DRAWER */}
      <SimpleOpportunityDrawer
        opportunity={selectedOpportunity}
        onClose={() => setSelectedOpportunity(null)}
        onExecuteAction={handleExecuteAction}
      />
    </div>
  );
};
