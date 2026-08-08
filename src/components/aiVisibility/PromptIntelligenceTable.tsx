import React, { useState } from 'react';
import { MonitoredPrompt } from '../../mockData/aiVisibility';
import {
  Search,
  SlidersHorizontal,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ExternalLink,
  Tag,
} from 'lucide-react';

interface PromptIntelligenceTableProps {
  prompts: MonitoredPrompt[];
  selectedEngineFilter: string | null;
  onSelectPrompt: (prompt: MonitoredPrompt) => void;
}

export const PromptIntelligenceTable: React.FC<PromptIntelligenceTableProps> = ({
  prompts,
  selectedEngineFilter,
  onSelectPrompt,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [intentFilter, setIntentFilter] = useState<string>('All');

  // Filter prompts
  const filteredPrompts = prompts.filter((p) => {
    const matchesEngine = !selectedEngineFilter || p.engineName.toLowerCase().includes(selectedEngineFilter.toLowerCase()) || p.engineId.toLowerCase().includes(selectedEngineFilter.toLowerCase());
    const matchesSearch = p.text.toLowerCase().includes(searchTerm.toLowerCase()) || p.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIntent = intentFilter === 'All' || p.intent === intentFilter;

    return matchesEngine && matchesSearch && matchesIntent;
  });

  const getResultBadge = (result: string) => {
    switch (result) {
      case 'Not Mentioned':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center gap-1.5 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            Not Mentioned
          </span>
        );
      case 'Mentioned (#2)':
      case 'Mentioned (#3)':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 w-fit">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            {result}
          </span>
        );
      case 'Partial Mention':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1.5 w-fit">
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            Partial Mention
          </span>
        );
      case 'Snippet Citation':
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1.5 w-fit">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Snippet Citation
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300">
            {result}
          </span>
        );
    }
  };

  const getOpportunityBadge = (opp: string) => {
    if (opp === 'CRITICAL') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-950 text-rose-300 border border-rose-800 tracking-wider">
          CRITICAL
        </span>
      );
    }
    if (opp === 'HIGH') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-950 text-amber-300 border border-amber-800 tracking-wider">
          HIGH
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-950 text-blue-300 border border-blue-800 tracking-wider">
        MEDIUM
      </span>
    );
  };

  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col gap-5">
      {/* Table Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Prompt Intelligence</h2>
            <span className="text-xs bg-[#1A2642] text-cyan-300 font-bold px-2 py-0.5 rounded-full border border-[#2B3F6C]">
              {filteredPrompts.length} Prompts
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time evaluation of high-intent search & recommendation prompts queried by potential clients
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search prompt keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#121A2D] border border-[#1E2A45] text-xs text-white placeholder-slate-500 rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-cyan-500 transition-colors w-48 sm:w-64"
            />
          </div>

          {/* Intent Filter */}
          <div className="flex items-center gap-1.5 bg-[#121A2D] px-3 py-2 rounded-xl border border-[#1E2A45] text-xs text-slate-300">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={intentFilter}
              onChange={(e) => setIntentFilter(e.target.value)}
              className="bg-transparent text-xs text-slate-200 focus:outline-none cursor-pointer pr-1"
            >
              <option value="All" className="bg-[#0D1322]">All Intents</option>
              <option value="Commercial Investigation" className="bg-[#0D1322]">Commercial Investigation</option>
              <option value="High Intent / Commercial" className="bg-[#0D1322]">High Intent / Commercial</option>
              <option value="Informational" className="bg-[#0D1322]">Informational</option>
              <option value="Entity Evaluation" className="bg-[#0D1322]">Entity Evaluation</option>
              <option value="Transactional" className="bg-[#0D1322]">Transactional</option>
            </select>
          </div>
        </div>
      </div>

      {/* Prompts List / Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1E2A45] text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4">Strategic Prompt</th>
              <th className="py-3 px-3">Engine</th>
              <th className="py-3 px-3">Intent</th>
              <th className="py-3 px-3">Nova Hábitat</th>
              <th className="py-3 px-3">Top Competitors Mentioned</th>
              <th className="py-3 px-3 text-center">Opportunity</th>
              <th className="py-3 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A2640]">
            {filteredPrompts.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-400 text-xs">
                  No strategic prompts match the current search or filters.
                </td>
              </tr>
            ) : (
              filteredPrompts.map((prompt) => (
                <tr
                  key={prompt.id}
                  onClick={() => onSelectPrompt(prompt)}
                  className="hover:bg-[#121A2E] transition-colors cursor-pointer group"
                >
                  {/* Prompt Text */}
                  <td className="py-4 px-4 max-w-sm">
                    <div className="font-semibold text-xs text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-2">
                      “{prompt.text}”
                    </div>
                  </td>

                  {/* Engine Badge */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#141C30] text-slate-200 border border-[#233252]">
                      {prompt.engineName}
                    </span>
                  </td>

                  {/* Intent Type */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <Tag className="w-3 h-3 text-slate-500" />
                      {prompt.intent}
                    </span>
                  </td>

                  {/* Nova Result */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    {getResultBadge(prompt.novaResult)}
                  </td>

                  {/* Competitors Mentioned */}
                  <td className="py-4 px-3">
                    <div className="flex flex-wrap gap-1 text-[11px]">
                      {prompt.competitorsMentioned.map((comp, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-[#162036] text-amber-300/90 border border-amber-500/20 font-medium"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Opportunity Level */}
                  <td className="py-4 px-3 text-center whitespace-nowrap">
                    {getOpportunityBadge(prompt.opportunity)}
                  </td>

                  {/* Action Link */}
                  <td className="py-4 px-3 text-right whitespace-nowrap">
                    <button className="text-xs text-cyan-400 font-semibold group-hover:text-cyan-300 flex items-center gap-1 justify-end ml-auto">
                      <span>Analyze</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
