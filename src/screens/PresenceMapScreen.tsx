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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Network className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-100 tracking-tight">
              Digital Presence Map
            </h1>
          </div>
          <p className="text-xs text-slate-400 max-w-2xl">
            See where your business exists, where it is weak and where the next opportunity is across 42 monitored digital channels.
          </p>
        </div>

        {/* Global Ecosystem Health Badge */}
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-2.5 self-start md:self-auto">
          <div className="text-right">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
              Ecosystem Health
            </span>
            <span className="text-lg font-black text-cyan-400 font-mono leading-none">
              {overallScore}/100
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 font-bold text-sm">
            +{Math.round(overallScore * 0.15)}%
          </div>
        </div>
      </div>

      {/* Top Summary Metrics Bar (6 Key KPI Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {/* 1. Relevant Channels */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-slate-400">Total Monitored</span>
            <Layers className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-slate-100 font-mono">{totalChannelsCount}</span>
            <span className="text-xs text-slate-400">Channels</span>
          </div>
        </div>

        {/* 2. Active Channels */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-cyan-400">Active</span>
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-cyan-300 font-mono">{activeCount}</span>
            <span className="text-xs text-slate-400">Active</span>
          </div>
        </div>

        {/* 3. Optimized */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/30 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-emerald-400">Optimized</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-emerald-300 font-mono">{optimizedCount}</span>
            <span className="text-xs text-slate-400">Top Tier</span>
          </div>
        </div>

        {/* 4. Missing */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-rose-500/30 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-rose-400">Missing</span>
            <XCircle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-rose-300 font-mono">{missingCount}</span>
            <span className="text-xs text-slate-400">Unclaimed</span>
          </div>
        </div>

        {/* 5. Inconsistent / Issue */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/30 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-amber-400">Inconsistent</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-amber-300 font-mono">{inconsistentCount}</span>
            <span className="text-xs text-slate-400">Issues</span>
          </div>
        </div>

        {/* 6. Opportunities */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-purple-500/30 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-purple-400">Opportunities</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-purple-300 font-mono">{opportunityCount}</span>
            <span className="text-xs text-slate-400">High Yield</span>
          </div>
        </div>
      </div>

      {/* Category Filter Pills & Category Context Summary Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <div className="flex items-center gap-1.5 px-2 text-slate-400 text-xs font-semibold shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 border border-slate-700/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Selected Category Mini Summary */}
        {selectedCategory !== 'All' && (
          <div className="text-xs text-slate-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2 shrink-0">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              Showing <strong className="text-cyan-400 font-mono">{filteredChannels.length}</strong> {selectedCategory} channels
            </span>
          </div>
        )}
      </div>

      {/* Main Area: Presence Network Map + Right Context Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
            <Zap className="w-4 h-4 text-purple-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Top Priority Growth Opportunities
            </h2>
          </div>
          <span className="text-xs text-slate-400">Click card to review action</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Opportunity 1: AI Visibility */}
          <div
            onClick={() => {
              setSelectedChannelId('ai_chatgpt');
              setActiveActionId('act_02');
            }}
            className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-950 text-purple-300 border border-purple-800">
                AI Visibility Gap
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400">+18 Vis Potential</span>
            </div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-cyan-400 transition-colors mb-1">
              ChatGPT & Gemini LLM Citation
            </h3>
            <p className="text-xs text-slate-400 line-clamp-2 mb-3">
              Competitors mentioned in 3 luxury residential queries. Injecting Passivhaus knowledge graph boosts AI share of voice.
            </p>
            <div className="flex items-center text-xs font-bold text-cyan-400 gap-1">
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
            className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
                Local Directory Mismatch
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">3 High-Value Channels</span>
            </div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-amber-300 transition-colors mb-1">
              Apple Maps & Bing Hours Fix
            </h3>
            <p className="text-xs text-slate-400 line-clamp-2 mb-3">
              Mismatched showroom hours causing lost weekend foot traffic in Madrid. One-click sync fixes Apple & Bing profiles.
            </p>
            <div className="flex items-center text-xs font-bold text-amber-400 gap-1">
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
            className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                Content Repurposing
              </span>
              <span className="text-xs font-mono font-bold text-cyan-400">+2.4x Engagement</span>
            </div>
            <h3 className="font-bold text-slate-100 text-sm group-hover:text-cyan-300 transition-colors mb-1">
              LinkedIn & Instagram Adaptor
            </h3>
            <p className="text-xs text-slate-400 line-clamp-2 mb-3">
              Convert Passivhaus architectural post into multi-platform carousel variants to expand investor reach across Spain.
            </p>
            <div className="flex items-center text-xs font-bold text-cyan-400 gap-1">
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
