import React, { useState } from 'react';
import { initialChannels, ChannelCategory, ChannelNode, ChannelStatus } from '../mockData/presenceMap';
import { initialCommandCenterData, ActionItem } from '../mockData/commandCenter';
import { PresenceMapCanvas } from '../components/presenceMap/PresenceMapCanvas';
import { ChannelDetailPanel } from '../components/presenceMap/ChannelDetailPanel';
import { ActionDrawer } from '../components/commandCenter/ActionDrawer';
import {
  Network,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Filter,
  ArrowRight,
  ShieldCheck,
  Layers,
  Zap,
  Info,
} from 'lucide-react';

interface PresenceMapScreenProps {
  onScoreUpdate?: (newScore: number) => void;
  onPendingCountUpdate?: (count: number) => void;
}

export const PresenceMapScreen: React.FC<PresenceMapScreenProps> = ({
  onScoreUpdate,
  onPendingCountUpdate,
}) => {
  // State for channels dataset (allowing live updates upon action execution)
  const [channels, setChannels] = useState<ChannelNode[]>(initialChannels);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<ChannelCategory | 'All'>('All');

  // Channel panel state - default to ChatGPT for investor demo
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>('ai_chatgpt');

  // Action Drawer state
  const [activeActionId, setActiveActionId] = useState<string | null>(null);
  const [actionsList, setActionsList] = useState<ActionItem[]>(initialCommandCenterData.actions);

  // Calculate live summary stats from current channels dataset
  const totalChannelsCount = channels.length;
  const optimizedCount = channels.filter((c) => c.status === 'OPTIMIZED').length;
  const connectedCount = channels.filter((c) => c.status === 'CONNECTED').length;
  const activeCount = optimizedCount + connectedCount;
  const missingCount = channels.filter((c) => c.status === 'MISSING').length;
  const inconsistentCount = channels.filter((c) => c.status === 'ISSUE').length;

  // Total opportunities (primary OPPORTUNITY or overlay flag)
  const opportunityCount = channels.filter(
    (c) => c.status === 'OPPORTUNITY' || c.hasOpportunityOverlay
  ).length;

  // Selected channel object
  const selectedChannel = channels.find((c) => c.id === selectedChannelId) || null;

  // Calculate overall presence score
  const calculateOverallScore = (channelSet: ChannelNode[]) => {
    const total = channelSet.reduce((acc, c) => acc + c.score, 0);
    return Math.round(total / channelSet.length);
  };

  const overallScore = calculateOverallScore(channels);

  // Category filter items
  const categories: Array<{ label: string; value: ChannelCategory | 'All' }> = [
    { label: 'All (42)', value: 'All' },
    { label: 'Social', value: 'Social' },
    { label: 'Search', value: 'Search' },
    { label: 'Local', value: 'Local' },
    { label: 'AI', value: 'AI' },
    { label: 'Reviews', value: 'Reviews' },
    { label: 'Directories', value: 'Directories' },
    { label: 'Marketplaces', value: 'Marketplaces' },
  ];

  // Currently filtered channels subset for stats
  const filteredChannels = selectedCategory === 'All'
    ? channels
    : channels.filter((c) => c.category === selectedCategory);

  // Active action item for drawer
  const activeDrawerAction = actionsList.find((a) => a.id === activeActionId) || null;

  // Mobile simple view state for full map expansion
  const [showFullMapMobile, setShowFullMapMobile] = useState(false);

  // Handle action execution from drawer
  const handleExecuteAction = (actionId: string) => {
    // 1. Update action state
    const updatedActions: ActionItem[] = actionsList.map((a) => {
      if (a.id === actionId) {
        return {
          ...a,
          status: 'Completed' as const,
          completedAt: new Date().toISOString(),
        };
      }
      return a;
    });
    setActionsList(updatedActions);

    // 2. Update channel status live if linked
    const updatedChannels = channels.map((c) => {
      if (c.linkedActionId === actionId) {
        return {
          ...c,
          status: 'CONNECTED' as const,
          score: Math.min(100, c.score + 25),
          details: {
            ...c.details,
            whyItMatters: 'Verified and synchronized following Vegen Agent execution.',
          },
        };
      }
      return c;
    });

    setChannels(updatedChannels);

    // 3. Update global scores
    const newOverallScore = calculateOverallScore(updatedChannels);
    if (onScoreUpdate) onScoreUpdate(newOverallScore);

    const pendingCount = updatedActions.filter((a) => a.status === 'Waiting Approval').length;
    if (onPendingCountUpdate) onPendingCountUpdate(pendingCount);

    // Close drawer
    setActiveActionId(null);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-lg bg-cyan-100 border border-cyan-200 text-cyan-800">
              <Network className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Digital Presence Map
            </h1>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl font-medium">
            See where your business exists, where it is weak and where the next opportunity is across 42 monitored digital channels.
          </p>
        </div>

        {/* Global Ecosystem Health Badge */}
        <div className="flex items-center gap-3 bg-white border border-slate-200 shadow-2xs rounded-2xl px-4 py-2.5 self-start md:self-auto">
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Ecosystem Health
            </span>
            <span className="text-lg font-black text-cyan-800 font-mono leading-none">
              {overallScore}/100
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-800 font-bold text-sm">
            +{Math.round(overallScore * 0.15)}%
          </div>
        </div>
      </div>

      {/* Top Summary Metrics Bar (6 Key KPI Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {/* 1. Relevant Channels */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-500">Total Monitored</span>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-900 font-mono">{totalChannelsCount}</span>
            <span className="text-xs font-semibold text-slate-500">Channels</span>
          </div>
        </div>

        {/* 2. Active Channels */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-cyan-300 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-cyan-800">Active</span>
            <CheckCircle2 className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-cyan-900 font-mono">{activeCount}</span>
            <span className="text-xs font-semibold text-slate-500">Active</span>
          </div>
        </div>

        {/* 3. Optimized */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-emerald-800">Optimized</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-emerald-900 font-mono">{optimizedCount}</span>
            <span className="text-xs font-semibold text-slate-500">Top Tier</span>
          </div>
        </div>

        {/* 4. Missing */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-rose-800">Missing</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-rose-900 font-mono">{missingCount}</span>
            <span className="text-xs font-semibold text-slate-500">Unclaimed</span>
          </div>
        </div>

        {/* 5. Inconsistent / Issue */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-amber-300 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-amber-800">Inconsistent</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-amber-900 font-mono">{inconsistentCount}</span>
            <span className="text-xs font-semibold text-slate-500">Issues</span>
          </div>
        </div>

        {/* 6. Opportunities */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-300 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-indigo-800">Opportunities</span>
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-indigo-900 font-mono">{opportunityCount}</span>
            <span className="text-xs font-semibold text-slate-500">High Yield</span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills & Category Context Summary Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 shadow-2xs rounded-2xl p-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <div className="flex items-center gap-1.5 px-2 text-slate-500 text-xs font-bold shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200/70 text-slate-700 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Selected Category Mini Summary */}
        {selectedCategory !== 'All' && (
          <div className="text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 flex items-center gap-2 shrink-0 font-medium">
            <Info className="w-3.5 h-3.5 text-cyan-700" />
            <span>
              Showing <strong className="text-cyan-800 font-mono">{filteredChannels.length}</strong> {selectedCategory} channels
            </span>
          </div>
        )}
      </div>

      {/* Mobile Simple Presence Overview (Directive 11) */}
      <div className="md:hidden space-y-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
            Resumen de Presencia Digital
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
            5 Áreas Clave
          </span>
        </div>

        <div className="space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-800">Redes Sociales</span>
            <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
              Bien (92/100)
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-800">Google y Búsquedas</span>
            <span className="text-amber-800 font-extrabold bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[11px]">
              Necesita atención
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-800">Presencia Local (Mapas)</span>
            <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
              Bien (85/100)
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-800">Inteligencia Artificial</span>
            <span className="text-indigo-800 font-extrabold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 text-[11px]">
              Puede mejorar
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="font-bold text-slate-800">Reputación y Reseñas</span>
            <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
              Excelente (96/100)
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowFullMapMobile(!showFullMapMobile)}
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <Network className="w-4 h-4 text-cyan-400" />
          <span>{showFullMapMobile ? 'OCULTAR MAPA RADIAL' : 'VER MAPA COMPLETO (42 NODOS)'}</span>
        </button>
      </div>

      {/* Main Area: Presence Network Map + Right Context Panel */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${!showFullMapMobile ? 'hidden md:grid' : ''}`}>
        {/* Main Radial 2D SVG Map Visualizer (8 Cols or 12 Cols depending on selection) */}
        <div className={selectedChannel ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <PresenceMapCanvas
            channels={channels}
            selectedCategory={selectedCategory}
            selectedChannelId={selectedChannelId}
            onSelectChannel={(ch) => setSelectedChannelId(ch.id)}
            overallScore={overallScore}
          />
        </div>

        {/* Right Side Channel Intelligence Panel (4 Cols) */}
        {selectedChannel && (
          <div className="lg:col-span-4 sticky top-6">
            <ChannelDetailPanel
              channel={selectedChannel}
              onClose={() => setSelectedChannelId(null)}
              onOpenActionDrawer={(actionId) => setActiveActionId(actionId)}
            />
          </div>
        )}
      </div>

      {/* Bottom Secondary Strip: Top Opportunities */}
      <div className="pt-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Top Priority Growth Opportunities
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Click card to review action</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Opportunity 1: AI Visibility */}
          <div
            onClick={() => {
              setSelectedChannelId('ai_chatgpt');
              setActiveActionId('act_02');
            }}
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 transition-all cursor-pointer group shadow-2xs hover:shadow-xs"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                AI Visibility Gap
              </span>
              <span className="text-xs font-mono font-bold text-emerald-700">+18 Vis Potential</span>
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-cyan-800 transition-colors mb-1">
              ChatGPT & Gemini LLM Citation
            </h3>
            <p className="text-xs text-slate-600 line-clamp-2 mb-3">
              Competitors mentioned in 3 luxury residential queries. Injecting Passivhaus knowledge graph boosts AI share of voice.
            </p>
            <div className="flex items-center text-xs font-bold text-cyan-800 gap-1">
              <span>Review AI Action</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Opportunity 2: Missing Local Listings */}
          <div
            onClick={() => {
              setSelectedChannelId('loc_apple_maps');
              setActiveActionId('act_01');
            }}
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-amber-300 transition-all cursor-pointer group shadow-2xs hover:shadow-xs"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                Local Directory Mismatch
              </span>
              <span className="text-xs font-mono font-bold text-amber-700">3 High-Value Channels</span>
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-800 transition-colors mb-1">
              Apple Maps & Bing Hours Fix
            </h3>
            <p className="text-xs text-slate-600 line-clamp-2 mb-3">
              Mismatched showroom hours causing lost weekend foot traffic in Madrid. One-click sync fixes Apple & Bing profiles.
            </p>
            <div className="flex items-center text-xs font-bold text-amber-700 gap-1">
              <span>Review Local Fix</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Opportunity 3: Social & Authority */}
          <div
            onClick={() => {
              setSelectedChannelId('soc_linkedin');
              setActiveActionId('act_03');
            }}
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-cyan-300 transition-all cursor-pointer group shadow-2xs hover:shadow-xs"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-200">
                Content Repurposing
              </span>
              <span className="text-xs font-mono font-bold text-cyan-700">+2.4x Engagement</span>
            </div>
            <h3 className="font-bold text-slate-900 text-sm group-hover:text-cyan-800 transition-colors mb-1">
              LinkedIn & Instagram Adaptor
            </h3>
            <p className="text-xs text-slate-600 line-clamp-2 mb-3">
              Convert Passivhaus architectural post into multi-platform carousel variants to expand investor reach across Spain.
            </p>
            <div className="flex items-center text-xs font-bold text-cyan-800 gap-1">
              <span>Review Content Action</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Drawer Modal for Seamless Execution */}
      <ActionDrawer
        onClose={() => setActiveActionId(null)}
        action={activeDrawerAction}
        onApproveAndExecute={handleExecuteAction}
      />
    </div>
  );
};
