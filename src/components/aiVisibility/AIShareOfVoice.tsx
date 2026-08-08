import React from 'react';
import { PieChart, Trophy, ShieldAlert, ArrowUpRight, Award, ChevronRight } from 'lucide-react';

interface AIShareOfVoiceProps {
  shareOfVoice: {
    novaHabitat: number;
    habitatPrime: number;
    distritoLiving: number;
    urbaniaMadrid: number;
    others: number;
  };
  yourPosition: number;
  topCompetitor: string;
  biggestGap: string;
}

export const AIShareOfVoice: React.FC<AIShareOfVoiceProps> = ({
  shareOfVoice,
  yourPosition,
  topCompetitor,
  biggestGap,
}) => {
  const items = [
    {
      name: 'Habitat Prime',
      value: shareOfVoice.habitatPrime,
      color: 'bg-amber-500',
      barColor: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-400',
      isYou: false,
      isTop: true,
    },
    {
      name: 'Distrito Living',
      value: shareOfVoice.distritoLiving,
      color: 'bg-purple-500',
      barColor: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-400',
      isYou: false,
      isTop: false,
    },
    {
      name: 'Urbania Madrid',
      value: shareOfVoice.urbaniaMadrid,
      color: 'bg-blue-500',
      barColor: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-400',
      isYou: false,
      isTop: false,
    },
    {
      name: 'Nova Hábitat (You)',
      value: shareOfVoice.novaHabitat,
      color: 'bg-cyan-400',
      barColor: 'from-cyan-400 to-emerald-400',
      textColor: 'text-cyan-400',
      isYou: true,
      isTop: false,
    },
    {
      name: 'Others',
      value: shareOfVoice.others,
      color: 'bg-slate-600',
      barColor: 'from-slate-600 to-slate-700',
      textColor: 'text-slate-400',
      isYou: false,
      isTop: false,
    },
  ];

  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">AI Share of Voice</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Percentage of AI response recommendations captured across 86 monitored strategic prompts in Madrid
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs shrink-0">
          <div className="px-3 py-1.5 rounded-lg bg-[#141C30] border border-[#223050] text-slate-300 flex items-center gap-1.5">
            <span className="text-slate-400">Position:</span>
            <strong className="text-cyan-400 font-bold">#{yourPosition}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#141C30] border border-[#223050] text-slate-300 flex items-center gap-1.5">
            <span className="text-slate-400">Top Competitor:</span>
            <strong className="text-amber-400 font-bold">{topCompetitor}</strong>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Chart + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
        {/* Horizontal Stacked Percentage Bar & List */}
        <div className="lg:col-span-8 space-y-4">
          {/* Segmented Progress Bar */}
          <div className="h-5 w-full bg-[#121A2D] rounded-full overflow-hidden flex p-0.5 border border-[#1E2A45]">
            {items.map((item, idx) => (
              <div
                key={idx}
                style={{ width: `${item.value}%` }}
                className={`h-full bg-gradient-to-r ${item.barColor} transition-all duration-700 relative group cursor-pointer first:rounded-l-full last:rounded-r-full mr-0.5`}
                title={`${item.name}: ${item.value}%`}
              >
                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-[#080C16] text-white text-[10px] font-bold px-2 py-0.5 rounded border border-[#233254] whitespace-nowrap z-20 pointer-events-none shadow-md">
                  {item.name}: {item.value}%
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Breakdown Rows */}
          <div className="space-y-2.5 pt-2">
            {items.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                  item.isYou
                    ? 'bg-cyan-500/10 border-cyan-500/30 font-semibold'
                    : 'bg-[#121A2D]/60 border-[#1E2A45] hover:bg-[#151F36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${item.color} shrink-0`} />
                  <span className={`text-xs ${item.isYou ? 'text-white font-bold' : 'text-slate-300'}`}>
                    {item.name}
                  </span>
                  {item.isYou && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-cyan-400 text-slate-950 uppercase tracking-wider">
                      You
                    </span>
                  )}
                  {item.isTop && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <Trophy className="w-2.5 h-2.5" /> Market Leader
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {/* Mini Visual Bar */}
                  <div className="w-24 sm:w-32 bg-[#0A0E1A] h-2 rounded-full overflow-hidden border border-[#1E2A45]">
                    <div
                      style={{ width: `${(item.value / 35) * 100}%` }}
                      className={`h-full bg-gradient-to-r ${item.barColor}`}
                    />
                  </div>
                  <span className={`text-xs font-black min-w-[36px] text-right ${item.textColor}`}>
                    {item.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Gap & Summary Callout Card */}
        <div className="lg:col-span-4 bg-[#121A2D] p-5 rounded-xl border border-[#1E2A45] flex flex-col justify-between h-full gap-4">
          <div>
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Biggest Opportunity Gap</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1.5">{biggestGap}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              ChatGPT currently assigns 55% of commercial prompt recommendations to Habitat Prime and Distrito Living while omitting Nova Hábitat completely.
            </p>
          </div>

          <div className="p-3 bg-[#0A0E1A] rounded-lg border border-[#1E2A45] flex flex-col gap-1 text-xs">
            <span className="text-slate-400 text-[11px]">Recommended Strategy:</span>
            <span className="text-cyan-300 font-semibold leading-tight">
              Publish structured Passivhaus and sustainability entity schema to bridge the ChatGPT vector lookup gap.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
