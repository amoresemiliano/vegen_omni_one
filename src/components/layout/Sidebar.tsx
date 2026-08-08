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
    <aside className="w-64 bg-[#0A0E1A] border-r border-[#1E2A45] flex flex-col h-screen sticky top-0 z-30 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-[#1E2A45]/80 flex flex-col gap-1">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 via-indigo-500 to-purple-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-[#070A12] rounded-[6px] flex items-center justify-center">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-black text-sm tracking-widest">
                VO
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-slate-100 tracking-tight text-base">VEGEN</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 tracking-wider">
                OMNI ONE
              </span>
            </div>
            <span className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">
              AI Digital Presence OS
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              {group.title}
            </h3>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/15 to-indigo-500/10 text-cyan-300 border border-cyan-500/30 shadow-md shadow-cyan-500/5'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-[#151F36]/60 border border-transparent'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 transition-colors group-hover:text-cyan-400" />
                    <span>{item.label}</span>
                  </div>
                  {item.isPhase1 && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-sm shadow-cyan-400" />
                  )}
                  {item.badge && !item.isPhase1 && (
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/60">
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
      <div className="p-3.5 border-t border-[#1E2A45] bg-[#070A12]/80">
        <div className="glass-card rounded-lg p-2.5 flex items-center justify-between border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center font-bold text-xs text-white">
              NH
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-200">Nova Hábitat</span>
              <span className="text-[10px] text-slate-400 truncate max-w-[110px]">Real Estate • Madrid</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </div>
      </div>
    </aside>
  );
};
