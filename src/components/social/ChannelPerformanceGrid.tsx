import React from 'react';
import { SocialChannelPerformance } from '../../mockData/socialCommand';
import {
  Linkedin,
  Instagram,
  Twitter,
  Star,
  Youtube,
  TrendingUp,
  Users,
  Eye,
  Award
} from 'lucide-react';

interface ChannelPerformanceGridProps {
  performance: SocialChannelPerformance[];
}

const iconMap: Record<string, React.ElementType> = {
  Linkedin,
  Instagram,
  Twitter,
  Star,
  Youtube,
};

export const ChannelPerformanceGrid: React.FC<ChannelPerformanceGridProps> = ({ performance }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          CROSS-CHANNEL SOCIAL PERFORMANCE MATRIX
        </h3>
        <span className="text-[11px] font-semibold text-slate-400">Live API Sync</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {performance.map((item) => {
          const Icon = iconMap[item.iconName] || Linkedin;

          return (
            <div
              key={item.channel}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-cyan-50 border border-cyan-100 text-cyan-800">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-900">{item.channel}</span>
                  </div>

                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {item.healthScore}% Health
                  </span>
                </div>

                <div className="space-y-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Audience / Followers</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-slate-900 font-mono">{item.followers}</span>
                      <span className="text-[10px] font-bold text-emerald-700">{item.followerGrowth}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                    <div>
                      <span className="text-[9px] text-slate-400 font-medium block">Engagement</span>
                      <span className="font-bold text-slate-800">{item.engagementRate}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 font-medium block">Mo. Reach</span>
                      <span className="font-bold text-slate-800">{item.reachMonthly}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100">
                <span className="text-[9px] text-slate-400 font-medium block">Top Performing Format</span>
                <span className="text-[10px] font-bold text-cyan-800 truncate block">
                  {item.topFormat}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
