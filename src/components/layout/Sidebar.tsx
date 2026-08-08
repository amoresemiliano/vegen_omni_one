import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Network,
  Bot,
  Zap,
  Share2,
  PenTool,
  Calendar,
  Search,
  MapPin,
  MessageSquare,
  Globe,
  Users,
  Database,
  BarChart3,
  Plug,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface NavGroup {
  title: string;
  items: {
    label: string;
    path: string;
    icon: React.ElementType;
    badge?: string;
    isPhase1?: boolean;
  }[];
}

export const Sidebar: React.FC = () => {
  const navGroups: NavGroup[] = [
    {
      title: 'COMMAND & CONTROL',
      items: [
        { label: 'Command Center', path: '/command-center', icon: LayoutDashboard, isPhase1: true },
        { label: 'Presence Map', path: '/presence-map', icon: Network, badge: 'Phase 2' },
        { label: 'AI Visibility', path: '/ai-visibility', icon: Sparkles, badge: 'Phase 3' },
        { label: 'Vegen Agent', path: '/vegen-agent', icon: Bot, badge: 'Phase 4' },
        { label: 'Action Center', path: '/action-center', icon: Zap, badge: 'Phase 4' },
      ],
    },
    {
      title: 'CONTENT & SOCIAL',
      items: [
        { label: 'Social Command', path: '/social', icon: Share2, badge: 'Phase 5' },
        { label: 'Content Studio', path: '/content-studio', icon: PenTool, badge: 'Phase 5' },
        { label: 'Content Calendar', path: '/content-calendar', icon: Calendar, badge: 'Phase 5' },
      ],
    },
    {
      title: 'PRESENCE INTELLIGENCE',
      items: [
        { label: 'Search Intelligence', path: '/search-intelligence', icon: Search, badge: 'Phase 6' },
        { label: 'Local Presence', path: '/local-presence', icon: MapPin, badge: 'Phase 6' },
        { label: 'Reputation', path: '/reputation', icon: MessageSquare, badge: 'Phase 6' },
        { label: 'Website Health', path: '/web-health', icon: Globe, badge: 'Phase 6' },
        { label: 'Competitors', path: '/competitors', icon: Users, badge: 'Phase 6' },
      ],
    },
    {
      title: 'KNOWLEDGE & ANALYTICS',
      items: [
        { label: 'Business Knowledge', path: '/business-knowledge', icon: Database, badge: 'Phase 7' },
        { label: 'Cross Analytics', path: '/analytics', icon: BarChart3, badge: 'Phase 7' },
        { label: 'Integrations (42)', path: '/integrations', icon: Plug, badge: 'Phase 7' },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 z-30 shrink-0 select-none">
      {/* Brand Header with VOO Monogram */}
      <div className="p-5 border-b border-slate-100 flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 via-indigo-600 to-indigo-700 p-0.5 flex items-center justify-center shadow-sm">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-700 to-indigo-700 font-black text-xs tracking-wider">
                VOO
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-slate-900 tracking-tight text-base">VEGEN</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 tracking-wider">
                OMNI ONE
              </span>
            </div>
            <span className="text-[10px] text-slate-500 tracking-wider uppercase font-semibold">
              AI Digital Presence OS
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              {group.title}
            </h3>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-cyan-50/80 text-cyan-800 border border-cyan-200/80 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 transition-colors group-hover:text-cyan-600" />
                    <span>{item.label}</span>
                  </div>
                  {item.isPhase1 && (
                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-xs" />
                  )}
                  {item.badge && !item.isPhase1 && (
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Profile */}
      <div className="p-3.5 border-t border-slate-200 bg-slate-50/50">
        <div className="bg-white rounded-lg p-2.5 flex items-center justify-between border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-600 flex items-center justify-center font-bold text-xs text-white shadow-xs">
              NH
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-900">Nova Hábitat</span>
              <span className="text-[10px] text-slate-500 truncate max-w-[110px]">Real Estate • Madrid</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </aside>
  );
};
