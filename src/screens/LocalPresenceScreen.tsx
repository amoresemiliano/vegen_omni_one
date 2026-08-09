import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Globe,
  Phone,
  Building2,
  Bot,
  Zap,
  Eye,
  Layers,
  ChevronRight,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { useUXDepth } from '../context/UXDepthContext';

interface DirectoryPlatform {
  name: string;
  category: string;
  status: 'Correcto' | 'Incoherente' | 'Revision';
  hoursStatus: string;
  addressStatus: string;
  lastSync: string;
  actionRequired?: string;
}

const mockDirectories: DirectoryPlatform[] = [
  { name: 'Google Business Profile', category: 'Buscador & Mapas', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hoy, 08:00' },
  { name: 'Google Maps', category: 'Navegación GPS', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hoy, 08:00' },
  { name: 'Apple Maps', category: 'Navegación iOS', status: 'Incoherente', hoursStatus: 'L-V 09:00-18:00, S CERRADO', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 3 días', actionRequired: 'Corregir horarios fin de semana' },
  { name: 'Bing Places', category: 'Buscador & Mapas', status: 'Incoherente', hoursStatus: 'L-V 08:30-17:00, S CERRADO', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 5 días', actionRequired: 'Sincronizar horarios de tarde' },
  { name: 'TripAdvisor', category: 'Opiniones & Turismo', status: 'Incoherente', hoursStatus: 'L-S CERRADO', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 12 días', actionRequired: 'Reactivar estado de apertura' },
  { name: 'TomTom', category: 'GPS Vehicular', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Ayer' },
  { name: 'HERE Technologies', category: 'GPS Vehicular', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Ayer' },
  { name: 'Waze', category: 'Navegación Móvil', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hoy' },
  { name: 'Foursquare', category: 'Local Directory', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 2 días' },
  { name: 'Yelp', category: 'Directorio Comercial', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 4 días' },
  { name: 'Páginas Amarillas', category: 'Directorio Local', status: 'Correcto', hoursStatus: 'L-V 09:00-19:00, S 10:00-14:00', addressStatus: 'Serrano 45, Madrid', lastSync: 'Hace 6 días' },
];

export const LocalPresenceScreen: React.FC = () => {
  const navigate = useNavigate();
  const { uxDepth, setUxDepth } = useUXDepth();

  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const handleFixAllInconsistencies = () => {
    setActionFeedback('¡Sincronización enviada a Vegen! Se están actualizando los datos maestros en Apple Maps, Bing Places y TripAdvisor.');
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
          <span className="text-xs font-bold">{actionFeedback}</span>
        </div>
      )}

      {/* HEADER BAR WITH UX DEPTH SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 md:p-6 rounded-3xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
              <MapPin className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Local Presence & Directory Sync
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            Presencia Local y Directorios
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
          <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-lg border border-emerald-800/50 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-700">
              Resumen para PyMEs
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              ¿Tu negocio muestra la información correcta donde tus clientes te buscan?
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-medium leading-relaxed max-w-2xl">
              Tu información está correcta en la mayoría de los sitios, pero encontramos 3 diferencias que conviene corregir para evitar clientes desorientados.
            </p>
          </div>

          {/* SIMPLE STATUS CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-white border border-emerald-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Google Maps</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-black text-[10px]">
                  Bien
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Horario e información oficial sincronizados.
              </p>
              <div className="pt-2 text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>100% Correcto</span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow-2xs space-y-3 hover:border-amber-400 transition-all">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Apple Maps</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                  Necesita corrección
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Sábados aparece como "Cerrado" (debería ser 10:00-14:00).
              </p>
              <div className="pt-2 text-[10px] text-amber-800 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Diferencia en horario</span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow-2xs space-y-3 hover:border-amber-400 transition-all">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">Bing Places</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                  Necesita corrección
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Muestra cierre a las 17:00 en lugar de las 19:00.
              </p>
              <div className="pt-2 text-[10px] text-amber-800 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Horario de tarde desfasado</span>
              </div>
            </div>

            <div className="p-5 rounded-3xl bg-white border border-amber-200 shadow-2xs space-y-3 hover:border-amber-400 transition-all">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs text-slate-900">TripAdvisor</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-black text-[10px]">
                  Necesita corrección
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Marcado como cerrado temporalmente por falta de actividad.
              </p>
              <div className="pt-2 text-[10px] text-amber-800 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Estado de apertura erróneo</span>
              </div>
            </div>
          </div>

          {/* MASTER BUSINESS DATA & DIRECT ACTION CARD */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  Datos Oficiales Maestros de Nova Hábitat
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1">
                  Información Maestra a Sincronizar en todos los Canales
                </h3>
              </div>

              <button
                onClick={handleFixAllInconsistencies}
                className="py-3 px-5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>CORREGIR CON VEGEN</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Nombre Comercial</span>
                </div>
                <div className="font-bold text-slate-900">Nova Hábitat Real Estate S.L.</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Dirección Showroom</span>
                </div>
                <div className="font-bold text-slate-900">Calle Serrano 45, 28001 Madrid</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Horario de Atención</span>
                </div>
                <div className="font-bold text-slate-900">L-V 09:00 - 19:00 | S 10:00 - 14:00</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Teléfono & Web</span>
                </div>
                <div className="font-bold text-slate-900">+34 912 345 678 • novahabitat.es</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold leading-relaxed flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                "Un cliente podría pensar que estás cerrado cuando todavía atiendes en tus oficinas de Madrid."
              </span>
            </div>
          </div>

          {/* PROGRESSIVE DISCLOSURE FOOTER */}
          <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="text-xs font-bold text-slate-700">
                ¿Quieres inspeccionar los 11 directorios, historiales de actualización y estados de API individualmente?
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
        /* ADVANCED INSIGHTS VIEW (FULL 11 PLATFORMS MATRIX) */
        /* ========================================================================= */
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Plataformas Conectadas</span>
              <div className="text-2xl font-black text-slate-900">11 / 11</div>
              <span className="text-[10px] text-emerald-600 font-bold">100% Cobertura de red</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Consistencia de Datos</span>
              <div className="text-2xl font-black text-amber-700">81%</div>
              <span className="text-[10px] text-amber-600 font-bold">3 plataformas incoherentes</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Última Auditoría API</span>
              <div className="text-base font-black text-indigo-700">Hoy, 08:30</div>
              <span className="text-[10px] text-slate-500 font-medium">Verificación automática</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Solicitudes Sync</span>
              <div className="text-2xl font-black text-cyan-800">3 Pendientes</div>
              <span className="text-[10px] text-cyan-700 font-bold">Listas para despacho</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                  Auditoría Detallada por Plataforma
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Estado individual de campos de ubicación, teléfono y horarios en 11 directorios
                </p>
              </div>

              <button
                onClick={handleFixAllInconsistencies}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ejecutar Multi-Sync API</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Plataforma</th>
                    <th className="py-3 px-4">Categoría</th>
                    <th className="py-3 px-4 text-center">Estado Sync</th>
                    <th className="py-3 px-4">Horarios Registrados</th>
                    <th className="py-3 px-4">Dirección</th>
                    <th className="py-3 px-4 text-right">Sincronización</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                  {mockDirectories.map((dir, i) => (
                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {dir.name}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                        {dir.category}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-black text-[10px] ${
                          dir.status === 'Correcto'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}>
                          {dir.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-700">
                        {dir.hoursStatus}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 text-[11px]">
                        {dir.addressStatus}
                      </td>
                      <td className="py-3.5 px-4 text-right text-[11px]">
                        {dir.status === 'Incoherente' ? (
                          <button
                            onClick={handleFixAllInconsistencies}
                            className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10px] cursor-pointer"
                          >
                            Corregir
                          </button>
                        ) : (
                          <span className="text-slate-400 font-medium">Sincronizado</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
