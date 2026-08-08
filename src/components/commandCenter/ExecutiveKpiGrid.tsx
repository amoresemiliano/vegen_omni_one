import React from 'react';
import { KpiMetric } from '../../mockData/commandCenter';
import {
  Globe,
  Users,
  TrendingUp,
  MessageSquare,
  Star,
  Search,
  Bot,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface ExecutiveKpiGridProps {
  metrics: KpiMetric[];
}

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Users,
  TrendingUp,
  MessageSquare,
  Star,
  Search,
  Bot,
  Target,
};

export const ExecutiveKpiGrid: React.FC<ExecutiveKpiGridProps> = ({ metrics }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          EXECUTIVE PERFORMANCE METRICS (CROSS-CHANNEL)
        </h3>
        <span className="text-[11px] text-slate-400 font-medium">Trailing 30 Days</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {metrics.map((kpi) => {
          const Icon = iconMap[kpi.iconName] || Globe;
          return (
            <div
              key={kpi.id}
              className="bg-white rounded-xl p-3.5 flex flex-col justify-between border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 rounded-lg bg-cyan-50 border border-cyan-100 text-cyan-700">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div
                  className={`flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    kpi.isPositive
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-rose-700 bg-rose-50'
                  }`}
                >
                  {kpi.isPositive ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  <span>{kpi.change}</span>
                </div>
              </div>

              <div>
                <div className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
                  {kpi.value}
                </div>
                <div className="text-[11px] font-bold text-slate-700 truncate">
                  {kpi.label}
                </div>
                <div className="text-[9px] text-slate-500 truncate mt-0.5">
                  {kpi.subtext}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
