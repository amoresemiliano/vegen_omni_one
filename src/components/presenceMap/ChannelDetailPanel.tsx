import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ChannelNode, ChannelStatus } from '../../mockData/presenceMap';
import {
  X,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Bot,
  Search,
  Share2,
  MapPin,
  MessageSquare,
  Database,
  Building2,
  ExternalLink,
  Layers,
} from 'lucide-react';

interface ChannelDetailPanelProps {
  channel: ChannelNode | null;
  onClose: () => void;
  onOpenActionDrawer: (actionId: string) => void;
}

export const ChannelDetailPanel: React.FC<ChannelDetailPanelProps> = ({
  channel,
  onClose,
  onOpenActionDrawer,
}) => {
  if (!channel) return null;

  const getStatusBadge = (status: ChannelStatus) => {
    switch (status) {
      case 'OPTIMIZED':
        return {
          bg: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
          icon: ShieldCheck,
          label: 'OPTIMIZED',
        };
      case 'CONNECTED':
        return {
          bg: 'bg-cyan-950/80 text-cyan-300 border-cyan-800',
          icon: CheckCircle2,
          label: 'CONNECTED',
        };
      case 'DETECTED':
        return {
          bg: 'bg-slate-900 text-slate-300 border-slate-700',
          icon: Layers,
          label: 'DETECTED',
        };
      case 'ISSUE':
        return {
          bg: 'bg-amber-950/80 text-amber-300 border-amber-800',
          icon: AlertTriangle,
          label: 'ISSUE / INCONSISTENT',
        };
      case 'MISSING':
        return {
          bg: 'bg-rose-950/80 text-rose-300 border-rose-800',
          icon: X,
          label: 'MISSING',
        };
      case 'OPPORTUNITY':
        return {
          bg: 'bg-purple-950/80 text-purple-300 border-purple-800',
          icon: Sparkles,
          label: 'HIGH OPPORTUNITY',
        };
    }
  };

  const getImportanceBadge = (importance: string) => {
    switch (importance) {
      case 'CRITICAL':
        return 'bg-rose-950 text-rose-300 border-rose-800';
      case 'HIGH':
        return 'bg-amber-950 text-amber-300 border-amber-800';
      case 'MEDIUM':
        return 'bg-slate-800 text-slate-300 border-slate-700';
      default:
        return 'bg-slate-900 text-slate-400 border-slate-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Social':
        return Share2;
      case 'Search':
        return Search;
      case 'Local':
        return MapPin;
      case 'AI':
        return Bot;
      case 'Reviews':
        return MessageSquare;
      case 'Directories':
        return Database;
      case 'Marketplaces':
        return Building2;
      default:
        return Layers;
    }
  };

  const statusInfo = getStatusBadge(channel.status);
  const StatusIcon = statusInfo.icon;
  const CategoryIcon = getCategoryIcon(channel.category);

  return (
    <div className="w-full lg:w-[420px] bg-slate-950/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden flex flex-col transition-all duration-300">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/60">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-cyan-400">
            <CategoryIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-lg leading-tight">{channel.name}</h3>
            <span className="text-xs font-medium text-slate-400">{channel.category} Channel</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          title="Close Intelligence Panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body Content */}
      <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-280px)]">
        {/* Status & Strategic Hierarchy Badges */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Channel Status
            </span>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-bold ${statusInfo.bg}`}>
              <StatusIcon className="w-3.5 h-3.5" />
              <span>{statusInfo.label}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Strategic Priority
            </span>
            <span className={`inline-block px-2.5 py-1 rounded-md border text-xs font-bold uppercase ${getImportanceBadge(channel.importance)}`}>
              {channel.importance}
            </span>
          </div>
        </div>

        {/* Channel Health / Visibility Score */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300">Channel Optimization Index</span>
            <span className="font-mono font-bold text-cyan-400 text-sm">{channel.score}/100</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                channel.score >= 80
                  ? 'bg-emerald-500'
                  : channel.score >= 60
                  ? 'bg-cyan-500'
                  : channel.score >= 40
                  ? 'bg-amber-500'
                  : 'bg-rose-500'
              }`}
              style={{ width: `${Math.max(8, channel.score)}%` }}
            />
          </div>
        </div>

        {/* Overview Description */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Channel Overview</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{channel.details.description}</p>
        </div>

        {/* Why it Matters (Strategic Insight) */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
            <Sparkles className="w-4 h-4" />
            <span>Strategic Strategic Insight</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed font-medium">
            "{channel.details.whyItMatters}"
          </p>
        </div>

        {/* Issue Specific Contrast Box (If Issue exists) */}
        {channel.status === 'ISSUE' && (
          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Detected Inconsistency / Mismatch</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">Master Data</span>
                <span className="text-emerald-400 font-mono font-medium">Mon-Fri 09:00-19:00</span>
              </div>
              <div className="bg-slate-950/80 p-2.5 rounded-lg border border-amber-900/60">
                <span className="text-[10px] text-amber-400 block font-semibold uppercase">{channel.name}</span>
                <span className="text-amber-300 font-mono font-medium">Mon-Fri 10:00-18:00</span>
              </div>
            </div>
            <p className="text-[11px] text-amber-200/80 italic">
              {channel.details.issueDetails || 'Inconsistent hours detected across synchronized public channels.'}
            </p>
          </div>
        )}

        {/* Observed Telemetry */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Observed Telemetry</h4>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 font-mono">
            {channel.details.observedMetrics}
          </div>
        </div>

        {/* Potential Impact */}
        <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-800/40 flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-cyan-400 shrink-0" />
          <div>
            <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider block">
              Estimated Growth Impact
            </span>
            <span className="text-xs font-bold text-slate-200">{channel.details.potentialImpact}</span>
          </div>
        </div>
      </div>

      {/* Footer CTA Button */}
      <div className="p-5 border-t border-slate-800/80 bg-slate-900/80 flex flex-col gap-2">
        {channel.category === 'AI' && (
          <RouterLink
            to={`/ai-visibility?engine=${encodeURIComponent(channel.name)}`}
            className="w-full py-2.5 px-4 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>View in AI Visibility Module</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </RouterLink>
        )}

        {channel.linkedActionId ? (
          <button
            onClick={() => onOpenActionDrawer(channel.linkedActionId!)}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <span>
              {channel.status === 'ISSUE' ? 'Review Fix Action' : 'Review Opportunity Action'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => onOpenActionDrawer('act_02')} // Fallback trigger
            className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Trigger Channel Optimization</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        )}
      </div>
    </div>
  );
};
