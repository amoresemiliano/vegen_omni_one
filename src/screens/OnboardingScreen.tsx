import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Building2,
  MapPin,
  Target,
  Globe,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Search,
  Check
} from 'lucide-react';

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);

  // Step 1: Business Type
  const [businessType, setBusinessType] = useState<string>('Desarrollo inmobiliario residencial');

  // Step 2: Location
  const [city, setCity] = useState<string>('Madrid');
  const [country, setCountry] = useState<string>('España');
  const [isOnlineMulti, setIsOnlineMulti] = useState<boolean>(false);

  // Step 3: Goals (Max 3)
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    'Conseguir más clientes',
    'Ser más visible',
    'Ahorrar tiempo en marketing',
  ]);

  // Step 4: Current Presence Platforms
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'NO_LO_SE',
  ]);

  const goalOptions = [
    'Conseguir más clientes',
    'Ser más visible',
    'Mejorar mis redes',
    'Tener mejores reseñas',
    'Aparecer mejor en Google',
    'Saber qué hace mi competencia',
    'Ahorrar tiempo en marketing',
    'No estoy seguro — ayúdame',
  ];

  const platformOptions = [
    'Tengo una página web',
    'Google',
    'Instagram',
    'Facebook',
    'LinkedIn',
    'TikTok',
    'YouTube',
    'Otra plataforma',
  ];

  const toggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter((g) => g !== goal));
    } else {
      if (selectedGoals.length < 3) {
        setSelectedGoals([...selectedGoals, goal]);
      }
    }
  };

  const togglePlatform = (plat: string) => {
    if (plat === 'NO_LO_SE') {
      setSelectedPlatforms(['NO_LO_SE']);
      return;
    }
    const filtered = selectedPlatforms.filter((p) => p !== 'NO_LO_SE');
    if (filtered.includes(plat)) {
      setSelectedPlatforms(filtered.filter((p) => p !== plat));
    } else {
      setSelectedPlatforms([...filtered, plat]);
    }
  };

  const handleFinishOnboarding = () => {
    navigate('/discovering');
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Container Box */}
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 md:p-10 space-y-8 animate-fadeIn">
        {/* Brand Header */}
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
                Configuración Inicial de Negocio
              </span>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all ${
                  s === step
                    ? 'w-6 bg-cyan-600'
                    : s < step
                    ? 'w-2 bg-emerald-500'
                    : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Business Focus */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block">
                Paso 1 de 5
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Cuéntanos de tu negocio.
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                No necesitas saber de marketing o tecnología. Cuéntanos lo que haces y Vegen se ocupa del resto.
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                ¿A qué se dedica tu negocio?
              </label>
              <input
                type="text"
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                placeholder="Ej. Tengo una inmobiliaria, Soy arquitecto, Tengo una cafetería..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500 shadow-2xs"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-[11px] text-slate-400 font-semibold">Sugerencias rápidas:</span>
                {['Desarrollo inmobiliario', 'Estudio de Arquitectura', 'Clínica Dental', 'Restaurante'].map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => setBusinessType(sug)}
                    className="text-[11px] font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Location */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block">
                Paso 2 de 5
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                ¿Dónde trabajas?
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Esto ayuda a Vegen a analizar la presencia local y competidores en tu zona.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Ciudad principal</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ej. Madrid, Barcelona, Valencia..."
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">País</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Ej. España"
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={isOnlineMulti}
                onChange={(e) => setIsOnlineMulti(e.target.checked)}
                className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-slate-800">
                Ofrezco servicios online / en múltiples ciudades
              </span>
            </label>
          </div>
        )}

        {/* STEP 3: Goals */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block">
                Paso 3 de 5
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                ¿Qué te gustaría conseguir?
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Elige hasta 3 prioridades principales. Puedes cambiar tus objetivos más adelante.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {goalOptions.map((goal) => {
                const isSelected = selectedGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-cyan-50 border-cyan-300 text-cyan-900 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{goal}</span>
                    {isSelected && <Check className="w-4 h-4 text-cyan-700 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Current Presence */}
        {step === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block">
                Paso 4 de 5
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                ¿Dónde apareces hoy?
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Selecciona las plataformas donde ya tienes presencia, o deja que Vegen lo investigue por ti.
              </p>
            </div>

            {/* Special Highlighted Card: NO LO SÉ - REVÍSALO TÚ */}
            <button
              type="button"
              onClick={() => togglePlatform('NO_LO_SE')}
              className={`w-full p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center justify-between ${
                selectedPlatforms.includes('NO_LO_SE')
                  ? 'bg-cyan-50/90 border-cyan-600 text-cyan-950 shadow-md'
                  : 'bg-slate-50 border-cyan-200 text-slate-800 hover:bg-cyan-50/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-100 text-cyan-800">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">
                    NO LO SÉ — REVÍSALO TÚ
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    Vegen puede buscar automáticamente dónde aparece tu negocio en Internet e IA.
                  </div>
                </div>
              </div>
              {selectedPlatforms.includes('NO_LO_SE') && (
                <CheckCircle2 className="w-5 h-5 text-cyan-700 shrink-0 ml-2" />
              )}
            </button>

            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center py-1">
              O selecciona las que ya conoces:
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {platformOptions.map((plat) => {
                const isSelected = selectedPlatforms.includes(plat);
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => togglePlatform(plat)}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-50 border-cyan-300 text-cyan-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {plat}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Business Discovery Preview */}
        {step === 5 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200 inline-block">
                Paso 5 de 5
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                ¿Es este tu negocio?
              </h1>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Confirmamos el perfil de demostración para iniciar el análisis automático.
              </p>
            </div>

            {/* Business Discovery Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-50/80 via-white to-indigo-50/50 border border-cyan-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-600 flex items-center justify-center font-black text-base text-white shadow-xs">
                    NH
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">Nova Hábitat</h3>
                    <span className="text-xs font-semibold text-cyan-800">novahabitat.es</span>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Perfil Detectado</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-cyan-100 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Sector</span>
                  <span className="font-bold text-slate-800">{businessType || 'Desarrollo inmobiliario'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Ubicación</span>
                  <span className="font-bold text-slate-800">{city}, {country}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishOnboarding}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 text-white font-black text-xs shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Sí, este es mi negocio (Iniciar)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
