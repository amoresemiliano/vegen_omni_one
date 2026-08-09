import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  Edit3,
  Globe,
  MapPin,
  Phone,
  Mail,
  Clock,
  Briefcase,
  Layers,
  Eye,
  Bot,
  Zap,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  Building2,
  Award,
  Link,
  ChevronRight,
  Save,
  X
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

interface KnowledgeItem {
  key: string;
  label: string;
  value: string;
  source: string;
  lastObserved: string;
  confidence: string;
  consistency: 'CONSISTENT' | 'DISCREPANCY' | 'PENDING_SYNC';
  channelCapabilities: {
    canUpdate: boolean;
    canMonitor: boolean;
    requiresManual: boolean;
  };
}

const mockKnowledgeGraph: Record<string, KnowledgeItem[]> = {
  Identity: [
    {
      key: 'name',
      label: 'Nombre Comercial',
      value: 'Nova Hábitat',
      source: 'Google Business & Sitio Web',
      lastObserved: 'Hace 10 min',
      confidence: '100%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'industry',
      label: 'Sector Principal',
      value: 'Desarrollo Inmobiliario Residencial y Passivhaus',
      source: 'Ficha Corporativa',
      lastObserved: 'Ayer',
      confidence: '98%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'slogan',
      label: 'Lema / Promesa de Marca',
      value: 'Hogares sostenibles de alta eficiencia energética y confort Passivhaus.',
      source: 'Sitio Web novahabitat.es',
      lastObserved: 'Hace 1 hora',
      confidence: '95%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
  ],
  Contact: [
    {
      key: 'address',
      label: 'Dirección Showroom',
      value: 'Calle Serrano 45, 28001 Madrid, España',
      source: 'Google Maps & Apple Maps',
      lastObserved: 'Hace 30 min',
      confidence: '100%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'phone',
      label: 'Teléfono Principal',
      value: '+34 912 345 678',
      source: 'Google Business Profile',
      lastObserved: 'Hace 15 min',
      confidence: '100%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp Atención',
      value: '+34 600 123 456',
      source: 'Ficha WhatsApp Business',
      lastObserved: 'Hace 2 horas',
      confidence: '98%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'email',
      label: 'Correo Electrónico',
      value: 'info@novahabitat.es',
      source: 'Sitio Web & Registros',
      lastObserved: 'Hace 1 día',
      confidence: '100%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'hours',
      label: 'Horario Comercial',
      value: 'L-V: 09:00–19:00, S: 10:00–14:00',
      source: 'Google Maps (09:00-19:00) vs Bing (10:00-18:00)',
      lastObserved: 'Hace 45 min',
      confidence: '78%',
      consistency: 'DISCREPANCY',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
  ],
  ServicesAndProducts: [
    {
      key: 'serv_1',
      label: 'Promoción Passivhaus',
      value: 'Viviendas de consumo casi nulo con certificación energética A+',
      source: 'Catálogo novahabitat.es',
      lastObserved: 'Hace 3 horas',
      confidence: '99%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
    {
      key: 'serv_2',
      label: 'Showroom Virtual & Presencial',
      value: 'Asesoramiento personalizado de arquitectura en Serrano 45',
      source: 'Reseñas & Web',
      lastObserved: 'Hace 4 horas',
      confidence: '96%',
      consistency: 'CONSISTENT',
      channelCapabilities: { canUpdate: true, canMonitor: true, requiresManual: false },
    },
  ],
};

export const BusinessKnowledgeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Editable Form State
  const [bizInfo, setBizInfo] = useState({
    name: 'Nova Hábitat',
    activity: 'Desarrollo inmobiliario residencial y viviendas Passivhaus',
    location: 'Madrid, España',
    address: 'Calle Serrano 45, 28001 Madrid',
    website: 'https://novahabitat.es',
    phone: '+34 912 345 678',
    email: 'info@novahabitat.es',
    whatsapp: '+34 600 123 456',
    hours: 'Lunes a Viernes: 09:00 - 19:00 | Sábados: 10:00 - 14:00',
    description: 'Empresa especializada en la promoción y construcción de viviendas sostenibles con certificación Passivhaus en la Comunidad de Madrid, uniendo arquitectura moderna y máxima eficiencia energética.',
  });

  const [hasCorrectedInconsistency, setHasCorrectedInconsistency] = useState(false);

  const handleFixInconsistency = () => {
    setHasCorrectedInconsistency(true);
    setActionFeedback('¡Inconsistencia corregida! Vegen ha programado la actualización del horario unificado (09:00–19:00) en Google Maps, Bing y Apple Maps.');
    setTimeout(() => {
      setActionFeedback(null);
    }, 5000);
  };

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingModalOpen(false);
    setActionFeedback('¡Información de negocio guardada con éxito! Vegen aplicará estos cambios como la nueva Fuente de Verdad Unificada.');
    setTimeout(() => {
      setActionFeedback(null);
    }, 5000);
  };

  return (
    <div className="space-y-6 md:space-y-8 pb-12 max-w-7xl mx-auto px-4 md:px-6 animate-fadeIn">
      {/* Toast Notification */}
      {actionFeedback && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-900 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-emerald-700 animate-slideDown max-w-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-bold leading-snug">{actionFeedback}</span>
        </div>
      )}

      {/* HEADER BAR WITH UX DEPTH SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <Database className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Single Source of Truth Knowledge Engine
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Ajustes y Conocimiento de Negocio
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
          {/* HERO BANNER HEADLINE */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-slate-800 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-800">
              Fuente Única de Verdad
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Todo lo que Vegen sabe de tu negocio, en un solo lugar.
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-2xl">
              Esta información ayuda a Vegen a mantener tus perfiles, contenidos y recomendaciones consistentes en internet, buscadores e inteligencia artificial.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setIsEditingModalOpen(true)}
                className="py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>EDITAR INFORMACIÓN</span>
              </button>
              <button
                onClick={() => setUxDepth('advanced')}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs backdrop-blur-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Layers className="w-3.5 h-3.5 text-cyan-300" />
                <span>VER INFORMACIÓN AVANZADA</span>
              </button>
            </div>
          </div>

          {/* INCONSISTENCY ALERT BANNER IF NOT CORRECTED */}
          {!hasCorrectedInconsistency && (
            <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-amber-100 text-amber-800">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-amber-950 block">
                    Vegen encontró que tu horario no coincide en 3 plataformas.
                  </span>
                  <span className="text-xs text-amber-800 font-medium">
                    Google Maps señala cierre a las 19:00h mientras que Bing Places muestra las 18:00h.
                  </span>
                </div>
              </div>

              <button
                onClick={handleFixInconsistency}
                className="py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2 shrink-0"
              >
                <Zap className="w-4 h-4" />
                <span>CORREGIRLO CON UN CLIC</span>
              </button>
            </div>
          )}

          {/* MAIN SIMPLE BUSINESS INFORMATION CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* TU NEGOCIO */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-black uppercase text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-indigo-600" />
                  Tu Negocio
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Verificado
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Nombre Oficial</span>
                  <span className="font-extrabold text-slate-900 text-sm">{bizInfo.name}</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Qué haces</span>
                  <span className="font-bold text-slate-800">{bizInfo.activity}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Dónde trabajas</span>
                    <span className="font-bold text-slate-800">{bizInfo.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Página Web</span>
                    <a
                      href={bizInfo.website}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-cyan-700 hover:underline flex items-center gap-1"
                    >
                      <span>novahabitat.es</span>
                      <Globe className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Descripción Resumida</span>
                  <p className="font-medium text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200 text-[11px]">
                    "{bizInfo.description}"
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACTO & HORARIOS */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-black uppercase text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-600" />
                  Contacto & Horarios
                </span>
                <span className="text-[10px] font-bold text-cyan-900 bg-cyan-50 px-2 py-0.5 rounded-full border border-cyan-200">
                  Showroom Principal
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Dirección</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {bizInfo.address}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Teléfono</span>
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {bizInfo.phone}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">WhatsApp</span>
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {bizInfo.whatsapp}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Email</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    {bizInfo.email}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Horarios de Atención</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <Clock className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    {bizInfo.hours}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SERVICIOS PRINCIPALES CARD */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-xs font-black uppercase text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-600" />
              Servicios y Especialidades Principales
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-indigo-50/60 rounded-2xl border border-indigo-100 space-y-1">
                <span className="text-xs font-black text-indigo-950 block">Proyectos Residenciales</span>
                <span className="text-[10px] text-indigo-800 font-medium">Obra nueva de alto valor</span>
              </div>
              <div className="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-1">
                <span className="text-xs font-black text-emerald-950 block">Viviendas Sostenibles</span>
                <span className="text-[10px] text-emerald-800 font-medium">Consumo energético casi nulo</span>
              </div>
              <div className="p-3 bg-cyan-50/60 rounded-2xl border border-cyan-100 space-y-1">
                <span className="text-xs font-black text-cyan-950 block">Passivhaus Madrid</span>
                <span className="text-[10px] text-cyan-800 font-medium">Estándar oficial europeo</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-xs font-black text-slate-900 block">Obra Nueva Premium</span>
                <span className="text-[10px] text-slate-600 font-medium">Ubicaciones prime en Serrano</span>
              </div>
            </div>
          </div>

          {/* MASTER SOURCE OF TRUTH CONCEPT BANNER */}
          <div className="bg-gradient-to-r from-cyan-900 via-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-2xs border border-indigo-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-cyan-300 tracking-wider block">
                  One Source of Truth for your entire digital presence
                </span>
                <h3 className="text-lg font-black text-white">
                  "Cambias un dato una vez. Vegen sabe dónde debería actualizarse."
                </h3>
              </div>
              <span className="text-[10px] font-bold bg-white/10 px-3 py-1 rounded-full border border-white/20 self-start sm:self-auto">
                Ecosistema Conectado
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-300 uppercase block">Can update</span>
                <span className="text-white font-bold">Google Maps, Web, Facebook & Instagram</span>
              </div>
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                <span className="text-[10px] font-extrabold text-amber-300 uppercase block">Can monitor</span>
                <span className="text-white font-bold">Modelos de IA (ChatGPT, Perplexity) & Directorios</span>
              </div>
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-1">
                <span className="text-[10px] font-extrabold text-slate-300 uppercase block">Requires manual action</span>
                <span className="text-white font-bold">Revistas impresas & cartelería física</span>
              </div>
            </div>
          </div>

          {/* VEGEN AGENT INTEGRATION CARD */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200 flex items-center gap-1 w-fit">
                <Bot className="w-3.5 h-3.5" />
                Vegen Agent Knowledge Engine
              </span>
              <h4 className="text-sm font-black text-slate-900">
                ¿Qué responde Vegen cuando le preguntas "¿Qué sabes de mi negocio?"?
              </h4>
              <p className="text-xs font-bold text-slate-700 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                "Sé que Nova Hábitat desarrolla proyectos residenciales premium y sostenibles en Madrid, con foco en eficiencia energética y Passivhaus."
              </p>
            </div>

            <button
              onClick={() => navigate('/vegen-agent')}
              className="py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2 shrink-0"
            >
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>HABLAR CON VEGEN</span>
            </button>
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ADVANCED KNOWLEDGE GRAPH VIEW */
        /* ========================================================================= */
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Graph Entity Business Model & Data Confidence
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Mapeo relacional de entidades, fuentes de datos observadas e índice de coherencia
                </p>
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                15 Nodos Entidad
              </span>
            </div>

            {/* ENTITY NODES GRID */}
            <div className="space-y-6">
              {Object.entries(mockKnowledgeGraph).map(([section, items]) => (
                <div key={section} className="space-y-3">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-900 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 inline-block">
                    Nodo Entidad: {section}
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-slate-900">{item.label}</span>
                          <span
                            className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                              item.consistency === 'CONSISTENT'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                            }`}
                          >
                            {item.consistency === 'CONSISTENT' ? 'Verificado (100% Coherencia)' : 'Inconsistencia Detectada'}
                          </span>
                        </div>

                        <p className="text-xs font-bold text-slate-900 bg-white p-2.5 rounded-xl border border-slate-200">
                          {item.value}
                        </p>

                        <div className="grid grid-cols-3 gap-2 text-[10px] pt-1">
                          <div>
                            <span className="text-slate-400 font-bold block">Origen:</span>
                            <span className="text-slate-700 font-bold">{item.source}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block">Última observación:</span>
                            <span className="text-slate-700 font-bold">{item.lastObserved}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-bold block">Confianza IA:</span>
                            <span className="text-indigo-700 font-black">{item.confidence}</span>
                          </div>
                        </div>

                        {/* CAPABILITY BADGES */}
                        <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 text-[9px]">
                          <span className="text-slate-400 font-bold">Capacidad:</span>
                          {item.channelCapabilities.canUpdate && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                              Can update
                            </span>
                          )}
                          {item.channelCapabilities.canMonitor && (
                            <span className="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 font-bold">
                              Can monitor
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EDITING MODAL */}
      {isEditingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-scaleUp max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-indigo-600" />
                Editar Información de Negocio (Fuente Única)
              </h3>
              <button
                onClick={() => setIsEditingModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveInfo} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 mb-1">Nombre Comercial</label>
                  <input
                    type="text"
                    value={bizInfo.name}
                    onChange={(e) => setBizInfo({ ...bizInfo, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Ubicación / Ciudad</label>
                  <input
                    type="text"
                    value={bizInfo.location}
                    onChange={(e) => setBizInfo({ ...bizInfo, location: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Actividad Principal</label>
                <input
                  type="text"
                  value={bizInfo.activity}
                  onChange={(e) => setBizInfo({ ...bizInfo, activity: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Dirección Completa</label>
                <input
                  type="text"
                  value={bizInfo.address}
                  onChange={(e) => setBizInfo({ ...bizInfo, address: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 mb-1">Teléfono</label>
                  <input
                    type="text"
                    value={bizInfo.phone}
                    onChange={(e) => setBizInfo({ ...bizInfo, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={bizInfo.email}
                    onChange={(e) => setBizInfo({ ...bizInfo, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Horarios Unificados</label>
                <input
                  type="text"
                  value={bizInfo.hours}
                  onChange={(e) => setBizInfo({ ...bizInfo, hours: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Descripción de Negocio</label>
                <textarea
                  rows={3}
                  value={bizInfo.description}
                  onChange={(e) => setBizInfo({ ...bizInfo, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-600 resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditingModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black shadow-2xs cursor-pointer flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>GUARDAR Y UNIFICAR FUENTE DE VERDAD</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
