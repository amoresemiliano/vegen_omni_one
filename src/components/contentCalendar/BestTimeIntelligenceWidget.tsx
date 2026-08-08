import React from 'react';
import { Sparkles, Clock, Users, Zap, CheckCircle2 } from 'lucide-react';

export const BestTimeIntelligenceWidget: React.FC = () => {
  const recommendations = [
    {
      channel: 'LinkedIn',
      bestSlot: 'Tuesdays & Thursdays, 08:30 AM – 10:00 AM CET',
      reasoning: 'Executive audience in Madrid active before morning meetings.',
      reachMultiplier: '+32% Engagement Peak',
    },
    {
      channel: 'Instagram',
      bestSlot: 'Wednesdays & Sundays, 07:00 PM – 09:00 PM CET',
      reasoning: 'Peak visual carousel consumption for homebuyers & architects.',
      reachMultiplier: '+45% Saves & Shares',
    },
    {
      channel: 'X (Twitter)',
      bestSlot: 'Weekdays, 12:30 PM – 02:00 PM CET',
      reasoning: 'Midday news cycle & ESG policy discussion peak.',
      reachMultiplier: '+22% Retweets',
    },
    {
      channel: 'Google Business',
      bestSlot: 'Mondays & Fridays, 09:00 AM CET',
      reasoning: 'High weekend/week-start search intent for local showrooms.',
      reachMultiplier: '+28% Maps Direction Clicks',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            BEST TIME PUBLISHING INTELLIGENCE
          </h3>
        </div>
        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
          Audience Heatmap Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {recommendations.map((rec) => (
          <div
            key={rec.channel}
            className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900">{rec.channel}</span>
                <span className="text-[10px] font-extrabold text-cyan-800 bg-cyan-50 px-1.5 py-0.5 rounded border border-cyan-200">
                  {rec.reachMultiplier}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Clock className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                <span>{rec.bestSlot}</span>
              </div>

              <p className="text-[11px] text-slate-500 font-medium mt-1.5 leading-snug">
                {rec.reasoning}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-200/80 text-[10px] text-emerald-700 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Auto-applied to Calendar scheduler</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
