import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plug,
  CheckCircle2,
  AlertCircle,
  Eye,
  Layers,
  Bot,
  Zap,
  Search,
  Share2,
  MessageSquare,
  Globe,
  MapPin,
  Sparkles,
  Shield,
  RefreshCw,
  X,
  ExternalLink,
  ChevronRight,
  Filter
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

type ConnectionStatus = 'CONNECTED' | 'RECOMMENDED' | 'AVAILABLE' | 'COMING_SOON';

interface IntegrationProvider {
  id: string;
  name: string;
  category: 'SOCIAL' | 'SEARCH' | 'LOCAL' | 'AI' | 'REVIEWS' | 'MESSAGING' | 'ADS' | 'PORTALS';
  status: ConnectionStatus;
  capabilities: {
    observe: boolean;
    manage: boolean;
    publish: boolean;
    respond: boolean;
    analyze: boolean;
  };
  lastSync?: string;
  permissionsNeeded?: string[];
  recommendedReason?: string;
}

const mockProviders: IntegrationProvider[] = [
  // LOCAL & SEARCH
  {
    id: 'google_business',
    name: 'Google Business Profile',
    category: 'LOCAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: true, respond: true, analyze: true },
    lastSync: 'Hace 5 minutos',
    permissionsNeeded: ['business.manage', 'reviews.read_write'],
  },
  {
    id: 'google_maps',
    name: 'Google Maps & Local',
    category: 'LOCAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: true, respond: true, analyze: true },
    lastSync: 'Hace 10 minutos',
  },
  {
    id: 'apple_maps',
    name: 'Apple Maps',
    category: 'LOCAL',
    status: 'RECOMMENDED',
    category_label: 'LOCAL',
    capabilities: { observe: true, manage: true, publish: false, respond: false, analyze: true },
    recommendedReason: 'Corregir horario y ubicación en dispositivos iOS.',
  } as any,
  {
    id: 'bing_places',
    name: 'Bing Places for Business',
    category: 'LOCAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: false, respond: false, analyze: true },
    lastSync: 'Hace 1 hora',
  },

  // REVIEWS
  {
    id: 'google_reviews',
    name: 'Google Reviews',
    category: 'REVIEWS',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: false, publish: false, respond: true, analyze: true },
    lastSync: 'Hace 2 minutos',
  },
  {
    id: 'trustpilot',
    name: 'Trustpilot',
    category: 'REVIEWS',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: false, publish: false, respond: true, analyze: true },
    lastSync: 'Ayer',
  },

  // SOCIAL
  {
    id: 'instagram',
    name: 'Instagram Business',
    category: 'SOCIAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: true, respond: true, analyze: true },
    lastSync: 'Hace 15 minutos',
  },
  {
    id: 'facebook_page',
    name: 'Facebook Pages',
    category: 'SOCIAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: true, respond: true, analyze: true },
    lastSync: 'Hace 20 minutos',
  },
  {
    id: 'linkedin_company',
    name: 'LinkedIn Company',
    category: 'SOCIAL',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: true, publish: true, respond: false, analyze: true },
    lastSync: 'Hace 1 hora',
  },
  {
    id: 'tiktok_business',
    name: 'TikTok Business',
    category: 'SOCIAL',
    status: 'RECOMMENDED',
    capabilities: { observe: true, manage: false, publish: true, respond: false, analyze: true },
    recommendedReason: 'Publicar visitas virtuales en formato vídeo vertical.',
  },

  // AI & SEARCH
  {
    id: 'chatgpt_monitor',
    name: 'ChatGPT & OpenAI',
    category: 'AI',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: false, publish: false, respond: false, analyze: true },
    lastSync: 'En tiempo real (Monitoreo IA)',
  },
  {
    id: 'perplexity_ai',
    name: 'Perplexity AI',
    category: 'AI',
    status: 'CONNECTED',
    capabilities: { observe: true, manage: false, publish: false, respond: false, analyze: true },
    lastSync: 'En tiempo real',
  },
  {
    id: 'claude_ai',
    name: 'Claude (Anthropic)',
    category: 'AI',
    status: 'AVAILABLE',
    capabilities: { observe: true, manage: false, publish: false, respond: false, analyze: true },
  },

  // MESSAGING
  {
    id: 'whatsapp_business',
    name: 'WhatsApp Business API',
    category: 'MESSAGING',
    status: 'RECOMMENDED',
    capabilities: { observe: true, manage: true, publish: false, respond: true, analyze: true },
    recommendedReason: 'Atender consultas inmediatas de compradores en Madrid.',
  },
  {
    id: 'telegram_channel',
    name: 'Telegram Business',
    category: 'MESSAGING',
    status: 'AVAILABLE',
    capabilities: { observe: true, manage: false, publish: true, respond: true, analyze: true },
  },

  // PORTALS
  {
    id: 'idealista',
    name: 'Idealista / Fotocasa Feed',
    category: 'PORTALS',
    status: 'RECOMMENDED',
    capabilities: { observe: true, manage: false, publish: true, respond: false, analyze: true },
    recommendedReason: 'Sincronizar disponibilidad de promociones en portales.',
  },
];

export const IntegrationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('ALL');
  const [connectingProvider, setConnectingProvider] = useState<IntegrationProvider | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const connectedCount = mockProviders.filter((p) => p.status === 'CONNECTED').length;
  const recommendedCount = mockProviders.filter((p) => p.status === 'RECOMMENDED').length;
  const availableCount = mockProviders.filter((p) => p.status === 'AVAILABLE').length;

  const topRecommendation = mockProviders.find((p) => p.status === 'RECOMMENDED');

  const filteredProviders = mockProviders.filter((p) => {
    if (selectedCategoryFilter === 'ALL') return true;
    return p.category === selectedCategoryFilter;
  });

  const handleSimulateConnection = () => {
    if (!connectingProvider) return;
    const name = connectingProvider.name;
    setConnectingProvider(null);
    setActionFeedback(`¡Conexión simulada con éxito! Vegen ahora puede observar y gestionar ${name}.`);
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
          <span className="text-xs font-bold leading-snug">{actionFeedback}</span>
        </div>
      )}

      {/* HEADER BAR WITH UX DEPTH SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-800">
              <Plug className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Ecosystem Connectivity Hub
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Canales e Integraciones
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
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-cyan-950 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-700">
                Ecosistema Digital Unificado
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                Conecta los lugares donde vive tu negocio.
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                ¿Dónde puede Vegen observar o ayudarte a gestionar tu negocio? Unifica mapas, redes, opiniones y mensajería en un solo lugar.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 text-xs">
              <div className="text-center px-2">
                <span className="text-2xl font-black text-emerald-300 block">{connectedCount}</span>
                <span className="text-[9px] font-bold uppercase text-slate-300">Conectados</span>
              </div>
              <div className="h-8 w-px bg-white/20"></div>
              <div className="text-center px-2">
                <span className="text-2xl font-black text-amber-300 block">{recommendedCount}</span>
                <span className="text-[9px] font-bold uppercase text-slate-300">Recomendados</span>
              </div>
              <div className="h-8 w-px bg-white/20"></div>
              <div className="text-center px-2">
                <span className="text-2xl font-black text-slate-300 block">{availableCount}</span>
                <span className="text-[9px] font-bold uppercase text-slate-300">Disponibles</span>
              </div>
            </div>
          </div>

          {/* TOP RECOMMENDATION CARD */}
          {topRecommendation && (
            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-100 text-amber-800">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                    RECOMENDACIÓN DESTACADA
                  </span>
                  <h3 className="text-sm font-black text-amber-950 mt-1">
                    Conectar {topRecommendation.name}
                  </h3>
                  <p className="text-xs text-amber-800 font-medium">
                    {topRecommendation.recommendedReason}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setConnectingProvider(topRecommendation)}
                className="py-2.5 px-5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center gap-2 shrink-0"
              >
                <Plug className="w-4 h-4" />
                <span>CONECTAR</span>
              </button>
            </div>
          )}

          {/* CATEGORY FILTER TABS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-bold no-scrollbar">
            {['ALL', 'LOCAL', 'SOCIAL', 'REVIEWS', 'AI', 'MESSAGING', 'PORTALS'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer shrink-0 ${
                  selectedCategoryFilter === cat
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat === 'ALL' ? 'Todos los Canales' : cat}
              </button>
            ))}
          </div>

          {/* PROVIDERS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProviders.map((provider) => (
              <div
                key={provider.id}
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between space-y-4 hover:border-indigo-300 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase text-slate-400">
                      {provider.category}
                    </span>
                    <span
                      className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                        provider.status === 'CONNECTED'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : provider.status === 'RECOMMENDED'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {provider.status === 'CONNECTED'
                        ? 'Conectado'
                        : provider.status === 'RECOMMENDED'
                        ? 'Recomendado'
                        : 'Disponible'}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-black text-slate-900">{provider.name}</h4>
                    {provider.lastSync && (
                      <span className="text-[10px] text-slate-400 font-medium block">
                        Sincronización: {provider.lastSync}
                      </span>
                    )}
                  </div>

                  {/* CAPABILITIES BADGES */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-bold">
                    {provider.capabilities.observe && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                        Observe ✓
                      </span>
                    )}
                    {provider.capabilities.manage && (
                      <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                        Manage ✓
                      </span>
                    )}
                    {provider.capabilities.publish && (
                      <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-700 border border-cyan-200">
                        Publish ✓
                      </span>
                    )}
                    {provider.capabilities.respond && (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Respond ✓
                      </span>
                    )}
                  </div>
                </div>

                {provider.status !== 'CONNECTED' ? (
                  <button
                    onClick={() => setConnectingProvider(provider)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plug className="w-3.5 h-3.5 text-cyan-400" />
                    <span>CONECTAR CANAL</span>
                  </button>
                ) : (
                  <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Integración activa</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ========================================================================= */
        /* ADVANCED INTEGRATIONS VIEW */
        /* ========================================================================= */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Matriz de Capacidades y Permisos Técnicos de Integración
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Estado de permisos API, capacidades activas y canal abstracto de sincronización
                </p>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                {mockProviders.length} Proveedores Soportados
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">Canal / Proveedor</th>
                    <th className="py-3.5 px-4">Categoría</th>
                    <th className="py-3.5 px-4">Estado Conexión</th>
                    <th className="py-3.5 px-4">Capacidades Soportadas</th>
                    <th className="py-3.5 px-4">Sincronización</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {mockProviders.map((provider) => (
                    <tr key={provider.id}>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{provider.name}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-500 text-[10px]">{provider.category}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                            provider.status === 'CONNECTED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {provider.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[10px]">
                        <div className="flex gap-1 font-bold">
                          {provider.capabilities.observe && <span className="text-slate-700">Obs</span>}
                          {provider.capabilities.manage && <span className="text-indigo-700">Mng</span>}
                          {provider.capabilities.publish && <span className="text-cyan-700">Pub</span>}
                          {provider.capabilities.respond && <span className="text-emerald-700">Rsp</span>}
                          {provider.capabilities.analyze && <span className="text-amber-700">Anl</span>}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-[10px] text-slate-500 font-bold">
                        {provider.lastSync || 'Disponible para simulación'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MOCK CONNECTION MODAL */}
      {connectingProvider && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-scaleUp">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-cyan-100 text-cyan-800">
                  <Plug className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-slate-900">
                  Conectar {connectingProvider.name}
                </h3>
              </div>
              <button
                onClick={() => setConnectingProvider(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-50/80 border border-cyan-200 space-y-2">
              <div className="flex items-center gap-2 text-cyan-950 font-black text-xs">
                <Shield className="w-4 h-4 text-cyan-700 shrink-0" />
                <span>Política de Seguridad e Integración</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                "Vegen solo solicitará los permisos necesarios para proporcionar esta funcionalidad en novahabitat.es."
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <span className="font-extrabold text-slate-900 uppercase text-[10px]">Permisos a solicitar en la demo:</span>
              <ul className="space-y-1 font-semibold text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Lectura de métricas y reseñas públicas de la marca</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Publicación y respuesta bajo supervisión de Vegen</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 flex justify-end gap-3 border-t border-slate-100">
              <button
                onClick={() => setConnectingProvider(null)}
                className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleSimulateConnection}
                className="py-2.5 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-2xs cursor-pointer flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>SIMULAR CONEXIÓN</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
