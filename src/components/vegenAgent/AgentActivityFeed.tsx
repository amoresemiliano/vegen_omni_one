import React from 'react';
import { Activity, Bot, Clock, AlertTriangle, Sparkles, CheckCircle2, MessageSquare, MapPin, Share2 } from 'lucide-react';

export interface ActivityFeedItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: 'ai' | 'local' | 'reputation' | 'social' | 'system';
  badge?: string;
}

const mockFeedItems: ActivityFeedItem[] = [
  {
    id: 'f1',
    time: '09:03',
    title: 'Prepared Passivhaus Authority Plan',
    description: 'Awaiting executive approval to publish structured entity content.',
    type: 'ai',
    badge: 'AWAITING APPROVAL',
  },
  {
    id: 'f2',
    time: '08:51',
    title: 'Identified 5 Third-Party Source Gaps',
    description: 'Competitors cited on passivhaus.es and arquitecturaydiseno.es.',
    type: 'ai',
  },
  {
    id: 'f3',
    time: '08:46',
    title: 'Compared 86 Monitored Prompts',
    description: 'Nova Hábitat omitted from 5/8 strategic ChatGPT & Gemini responses.',
    type: 'ai',
  },
  {
    id: 'f4',
    time: '08:42',
    title: 'Detected AI Visibility Opportunity',
    description: 'High buyer intent detected around Madrid sustainable developments.',
    type: 'ai',
  },
  {
    id: 'f5',
    time: '08:20',
    title: 'Detected Opening Hours Mismatch',
    description: 'Apple Maps listed showroom as Closed on Saturdays while Google shows Open.',
    type: 'local',
  },
  {
    id: 'f6',
    time: '07:45',
    title: 'Detected New Google Review Inquiry',
    description: 'Carlos M. inquired about Barrio Salamanca penthouse launch dates.',
    type: 'reputation',
  },
  {
    id: 'f7',
    time: 'Yesterday',
    title: 'LinkedIn Post Outperformed by 2.4x',
    description: 'Passivhaus educational breakdown achieved 89% positive sentiment.',
    type: 'social',
  },
];

export const AgentActivityFeed: React.FC = () => {
  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1E2A45]">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-bold text-white tracking-tight">AGENT ACTIVITY TIMELINE</h2>
        </div>
        <span className="text-[11px] text-slate-400 font-semibold bg-[#121A2D] px-2.5 py-1 rounded border border-[#1E2A45]">
          Real-Time Log
        </span>
      </div>

      {/* Timeline List */}
      <div className="space-y-3 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-[#1E2A45] pl-2">
        {mockFeedItems.map((item) => (
          <div key={item.id} className="flex items-start gap-3 relative z-10 text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 ring-4 ring-[#0D1322] shrink-0 mt-1" />

            <div className="flex-1 bg-[#121A2D] p-3 rounded-xl border border-[#1E2A45] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white">{item.title}</span>
                <span className="text-[10px] text-slate-500 font-medium shrink-0">{item.time}</span>
              </div>
              <p className="text-[11px] text-slate-400">{item.description}</p>
              {item.badge && (
                <span className="inline-block text-[9px] font-extrabold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 mt-1">
                  {item.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
