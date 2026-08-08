import React, { useState } from 'react';
import { TrendPoint } from '../../mockData/aiVisibility';
import { TrendingUp, Calendar, Flag, Sparkles } from 'lucide-react';

interface AIVisibilityTrendChartProps {
  trendPoints: TrendPoint[];
}

export const AIVisibilityTrendChart: React.FC<AIVisibilityTrendChartProps> = ({ trendPoints }) => {
  const [range, setRange] = useState<'30' | '60' | '90'>('30');

  const maxScore = 50;
  const minScore = 30;

  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">AI Visibility Trend</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Historical visibility progression and key authority markers
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#121A2D] p-1 rounded-xl border border-[#1E2A45] text-xs font-semibold text-slate-300">
          <button
            onClick={() => setRange('30')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              range === '30' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-white text-slate-400'
            }`}
          >
            Last 30D
          </button>
          <button
            onClick={() => setRange('60')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              range === '60' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-white text-slate-400'
            }`}
          >
            60D
          </button>
          <button
            onClick={() => setRange('90')}
            className={`px-3 py-1 rounded-lg transition-colors ${
              range === '90' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-white text-slate-400'
            }`}
          >
            90D
          </button>
        </div>
      </div>

      {/* Timeline Chart Container */}
      <div className="pt-4 pb-2">
        <div className="relative h-48 w-full flex items-end justify-between gap-2 px-4">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 border-b border-t border-[#1E2A45]">
            <div className="border-b border-[#1E2A45] w-full" />
            <div className="border-b border-[#1E2A45] w-full" />
            <div className="border-b border-[#1E2A45] w-full" />
          </div>

          {/* Bar / Point Nodes */}
          {trendPoints.map((pt, idx) => {
            const heightPercent = ((pt.score - minScore) / (maxScore - minScore)) * 100;

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 relative group z-10">
                {/* Marker Flag */}
                {pt.marker && (
                  <div className="absolute -top-10 bg-amber-500/20 text-amber-300 text-[9px] font-bold px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1 whitespace-nowrap shadow-md">
                    <Flag className="w-2.5 h-2.5 text-amber-400" />
                    <span>{pt.marker}</span>
                  </div>
                )}

                {/* Score Value Callout */}
                <span className="text-xs font-extrabold text-cyan-300 group-hover:scale-110 transition-transform">
                  {pt.score}
                </span>

                {/* Vertical Bar */}
                <div className="w-full max-w-[28px] bg-[#121A2D] h-32 rounded-t-lg flex items-end p-0.5 border border-[#1E2A45] group-hover:border-cyan-400 transition-colors">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-sm transition-all duration-500"
                  />
                </div>

                {/* Date Label */}
                <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">{pt.date}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
