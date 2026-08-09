import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Zap, PenTool, Share2, Bot, Layers, Eye } from 'lucide-react';
import { useUXDepth } from '../../context/UXDepthContext';

export const MobileBottomNav: React.FC = () => {
  const { uxDepth, setUxDepth } = useUXDepth();

  const mobileNavItems = [
    { label: 'Inicio', path: '/home', icon: Home },
    { label: 'Acciones', path: '/action-center', icon: Zap, badge: '3' },
    { label: 'Contenido', path: '/content-studio', icon: PenTool },
    { label: 'Mensajes', path: '/social', icon: Share2, badge: '2' },
    { label: 'Vegen', path: '/vegen-agent', icon: Bot },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg select-none">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all relative ${
                isActive
                  ? 'text-cyan-700 font-extrabold'
                  : 'text-slate-500 font-medium hover:text-slate-800'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-600 scale-110' : ''}`} />
                  {item.badge && (
                    <span className="absolute -top-1 -right-2 text-[8px] font-black px-1 py-0.2 bg-amber-500 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] tracking-tight mt-0.5">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}

      {/* Mode Switcher Toggle Button */}
      <button
        onClick={() => setUxDepth(uxDepth === 'simple' ? 'advanced' : 'simple')}
        className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
          uxDepth === 'advanced' ? 'text-indigo-600 font-extrabold' : 'text-slate-500'
        }`}
        title="Cambiar vista"
      >
        {uxDepth === 'simple' ? (
          <Layers className="w-5 h-5 text-indigo-600" />
        ) : (
          <Eye className="w-5 h-5 text-cyan-600" />
        )}
        <span className="text-[10px] tracking-tight mt-0.5">
          {uxDepth === 'simple' ? 'Avanzado' : 'Simple'}
        </span>
      </button>
    </div>
  );
};
