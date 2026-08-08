import React, { useMemo, useState } from 'react';
import {
  ChannelNode,
  ChannelCategory,
  ChannelStatus,
  StrategicImportance,
} from '../../mockData/presenceMap';
import {
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Sparkles,
  Search,
  Share2,
  MapPin,
  Bot,
  MessageSquare,
  Database,
  Building2,
  Eye,
  Zap,
} from 'lucide-react';

interface PresenceMapCanvasProps {
  channels: ChannelNode[];
  selectedCategory: ChannelCategory | 'All';
  selectedChannelId: string | null;
  onSelectChannel: (channel: ChannelNode) => void;
  overallScore: number;
}

export const PresenceMapCanvas: React.FC<PresenceMapCanvasProps> = ({
  channels,
  selectedCategory,
  selectedChannelId,
  onSelectChannel,
  overallScore,
}) => {
  const [hoveredNode, setHoveredNode] = useState<ChannelNode | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // SVG dimensions
  const width = 1000;
  const height = 800;
  const centerX = width / 2;
  const centerY = height / 2;

  // Category angle definitions around the radial map
  const categoryAngles: Record<ChannelCategory, number> = {
    AI: 200, // Left
    Local: 140, // Top-Left
    Search: 80, // Top
    Social: 25, // Top-Right
    Marketplaces: 330, // Right
    Directories: 270, // Bottom-Right
    Reviews: 220, // Bottom-Left / Center-Bottom
  };

  // Compute node coordinates deterministically
  const positionedNodes = useMemo(() => {
    // Group channels by category
    const grouped: Record<ChannelCategory, ChannelNode[]> = {
      Social: [],
      Search: [],
      Local: [],
      AI: [],
      Reviews: [],
      Directories: [],
      Marketplaces: [],
    };

    channels.forEach((c) => {
      if (grouped[c.category]) {
        grouped[c.category].push(c);
      }
    });

    const result: Array<{ node: ChannelNode; x: number; y: number; angle: number }> = [];

    Object.entries(grouped).forEach(([cat, catChannels]) => {
      const categoryAngle = categoryAngles[cat as ChannelCategory];
      const baseRad = (categoryAngle * Math.PI) / 180;
      const count = catChannels.length;

      // Distribute nodes in two radial bands around the category angle
      catChannels.forEach((channel, idx) => {
        // Spread angle range: -28 deg to +28 deg
        const spreadDeg = count > 1 ? -28 + (idx / (count - 1)) * 56 : 0;
        const totalRad = ((categoryAngle + spreadDeg) * Math.PI) / 180;

        // Radius distance: prominent nodes or inner band vs outer band
        const innerBandRadius = 240;
        const outerBandRadius = 330;
        const isInner = idx % 2 === 0 || channel.isProminent;
        const distance = isInner ? innerBandRadius : outerBandRadius;

        // Slight offset jitter based on ID for natural visual balance
        const idHash = channel.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const radiusOffset = (idHash % 15) - 7;
        const finalDist = distance + radiusOffset;

        const x = centerX + finalDist * Math.cos(totalRad);
        const y = centerY + finalDist * Math.sin(totalRad);

        result.push({
          node: channel,
          x,
          y,
          angle: categoryAngle + spreadDeg,
        });
      });
    });

    return result;
  }, [channels, centerX, centerY]);

  // Compute category hub positions
  const categoryHubs = useMemo(() => {
    return Object.entries(categoryAngles).map(([category, angle]) => {
      const rad = (angle * Math.PI) / 180;
      const hubDist = 150;
      return {
        category: category as ChannelCategory,
        x: centerX + hubDist * Math.cos(rad),
        y: centerY + hubDist * Math.sin(rad),
      };
    });
  }, [centerX, centerY]);

  // Status visual mapping helper
  const getStatusVisuals = (status: ChannelStatus) => {
    switch (status) {
      case 'OPTIMIZED':
        return {
          stroke: '#10B981', // Emerald
          fill: '#064E3B',
          text: 'text-emerald-400',
          bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
          label: 'Optimized',
          badgeClass: 'bg-emerald-950 text-emerald-300 border-emerald-800',
        };
      case 'CONNECTED':
        return {
          stroke: '#06B6D4', // Cyan
          fill: '#164E63',
          text: 'text-cyan-400',
          bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
          label: 'Connected',
          badgeClass: 'bg-cyan-950 text-cyan-300 border-cyan-800',
        };
      case 'DETECTED':
        return {
          stroke: '#94A3B8', // Slate
          fill: '#1E293B',
          text: 'text-slate-300',
          bg: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
          label: 'Detected',
          badgeClass: 'bg-slate-900 text-slate-300 border-slate-700',
        };
      case 'ISSUE':
        return {
          stroke: '#F59E0B', // Amber
          fill: '#78350F',
          text: 'text-amber-400',
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
          label: 'Inconsistent / Issue',
          badgeClass: 'bg-amber-950 text-amber-300 border-amber-800',
        };
      case 'MISSING':
        return {
          stroke: '#F43F5E', // Rose
          fill: '#881337',
          text: 'text-rose-400',
          bg: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
          label: 'Missing',
          badgeClass: 'bg-rose-950 text-rose-300 border-rose-800',
        };
      case 'OPPORTUNITY':
        return {
          stroke: '#A855F7', // Indigo/Purple
          fill: '#581C87',
          text: 'text-purple-400',
          bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
          label: 'High Opportunity',
          badgeClass: 'bg-purple-950 text-purple-300 border-purple-800',
        };
      default:
        return {
          stroke: '#64748B',
          fill: '#1E293B',
          text: 'text-slate-400',
          bg: 'bg-slate-800 text-slate-300 border-slate-700',
          label: status,
          badgeClass: 'bg-slate-900 text-slate-300 border-slate-700',
        };
    }
  };

  const getCategoryIcon = (category: ChannelCategory) => {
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
    }
  };

  return (
    <div className="relative w-full rounded-2xl border border-slate-800/80 bg-slate-950/90 backdrop-blur-md overflow-hidden shadow-2xl">
      {/* Background Grid Accent Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      {/* Map Interactive Controls */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-lg p-1.5 shadow-lg backdrop-blur-md text-xs text-slate-300">
        <span className="px-2 font-medium text-slate-400">Map Scale:</span>
        <button
          onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
          className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-mono"
          title="Zoom Out"
        >
          -
        </button>
        <span className="w-10 text-center font-mono font-medium text-cyan-400">
          {Math.round(zoomLevel * 100)}%
        </span>
        <button
          onClick={() => setZoomLevel((z) => Math.min(1.3, z + 0.1))}
          className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-mono"
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={() => setZoomLevel(1)}
          className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* SVG Container */}
      <div className="w-full h-auto flex justify-center items-center py-2 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[1000px] h-auto transition-transform duration-300 ease-out select-none"
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
        >
          <defs>
            {/* Center Pulsing Radial Gradient */}
            <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#070A12" stopOpacity="0" />
            </radialGradient>

            {/* Glowing Line Gradient */}
            <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Background Concentric Orbit Rings */}
          <circle cx={centerX} cy={centerY} r={150} fill="none" stroke="#334155" strokeDasharray="3 3" strokeOpacity="0.35" />
          <circle cx={centerX} cy={centerY} r={240} fill="none" stroke="#1E293B" strokeDasharray="4 4" strokeOpacity="0.5" />
          <circle cx={centerX} cy={centerY} r={330} fill="none" stroke="#1E293B" strokeDasharray="2 6" strokeOpacity="0.4" />

          {/* Background Radial Center Glow */}
          <circle cx={centerX} cy={centerY} r={180} fill="url(#centerGlow)" />

          {/* Category Connecting Lines & Category Hub Badges */}
          {categoryHubs.map((hub) => {
            const isCategoryActive = selectedCategory === 'All' || selectedCategory === hub.category;
            const CategoryIcon = getCategoryIcon(hub.category);

            return (
              <g key={`hub-${hub.category}`} className="transition-opacity duration-300">
                {/* Line from center to category hub */}
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={hub.x}
                  y2={hub.y}
                  stroke={isCategoryActive ? 'url(#lineGlow)' : '#1E293B'}
                  strokeWidth={isCategoryActive ? 2 : 1}
                  strokeDasharray={isCategoryActive ? undefined : '2 2'}
                  opacity={isCategoryActive ? 0.8 : 0.2}
                />

                {/* Category Hub Ring */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={22}
                  fill={isCategoryActive ? '#0F172A' : '#090D16'}
                  stroke={isCategoryActive ? '#38BDF8' : '#334155'}
                  strokeWidth={1.5}
                  opacity={isCategoryActive ? 1 : 0.3}
                />

                {/* Category Icon */}
                <foreignObject
                  x={hub.x - 10}
                  y={hub.y - 10}
                  width={20}
                  height={20}
                  className="pointer-events-none"
                  opacity={isCategoryActive ? 1 : 0.3}
                >
                  <CategoryIcon className="w-5 h-5 text-cyan-400" />
                </foreignObject>

                {/* Category Label */}
                <text
                  x={hub.x}
                  y={hub.y + 34}
                  textAnchor="middle"
                  fill={isCategoryActive ? '#94A3B8' : '#475569'}
                  fontSize={11}
                  fontWeight={600}
                  letterSpacing="0.05em"
                  opacity={isCategoryActive ? 1 : 0.3}
                >
                  {hub.category.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Channel Node Connecting Lines */}
          {positionedNodes.map(({ node, x, y }) => {
            const isCategoryActive = selectedCategory === 'All' || selectedCategory === node.category;
            const isSelected = selectedChannelId === node.id;
            const isHovered = hoveredNode?.id === node.id;

            const categoryHub = categoryHubs.find((h) => h.category === node.category);
            const hubX = categoryHub ? categoryHub.x : centerX;
            const hubY = categoryHub ? categoryHub.y : centerY;

            return (
              <line
                key={`line-${node.id}`}
                x1={hubX}
                y1={hubY}
                x2={x}
                y2={y}
                stroke={isSelected ? '#38BDF8' : isCategoryActive ? '#334155' : '#1E293B'}
                strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 1}
                strokeDasharray={node.status === 'MISSING' ? '3 3' : undefined}
                opacity={isCategoryActive ? (isSelected || isHovered ? 1 : 0.5) : 0.15}
                className="transition-all duration-200"
              />
            );
          })}

          {/* Central Nova Hábitat Master Node */}
          <g className="cursor-pointer">
            {/* Outer Pulsing Aura */}
            <circle cx={centerX} cy={centerY} r={58} fill="none" stroke="#38BDF8" strokeWidth={1} strokeDasharray="6 6" className="animate-[spin_20s_linear_infinite] opacity-60" />
            <circle cx={centerX} cy={centerY} r={52} fill="#0F172A" stroke="#0284C7" strokeWidth={2.5} className="shadow-2xl" />

            {/* Central Emblem Text */}
            <text x={centerX} y={centerY - 10} textAnchor="middle" fill="#F8FAFC" fontSize={14} fontWeight={800} letterSpacing="0.02em">
              NOVA HÁBITAT
            </text>
            <text x={centerX} y={centerY + 8} textAnchor="middle" fill="#06B6D4" fontSize={10} fontWeight={600} letterSpacing="0.05em">
              ECOSYSTEM CORE
            </text>
            <text x={centerX} y={centerY + 24} textAnchor="middle" fill="#94A3B8" fontSize={9} fontWeight={500}>
              Index: {overallScore}/100
            </text>
          </g>

          {/* Individual Channel Nodes */}
          {positionedNodes.map(({ node, x, y }) => {
            const isCategoryActive = selectedCategory === 'All' || selectedCategory === node.category;
            const isSelected = selectedChannelId === node.id;
            const isHovered = hoveredNode?.id === node.id;

            const visuals = getStatusVisuals(node.status);
            const nodeRadius = node.isProminent ? 16 : 13;

            return (
              <g
                key={`node-${node.id}`}
                onClick={() => onSelectChannel(node)}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer transition-transform duration-200"
                style={{
                  opacity: isCategoryActive ? (selectedCategory !== 'All' ? 1 : 0.95) : 0.2,
                }}
              >
                {/* Glow ring for hovered or selected nodes */}
                {(isSelected || isHovered) && (
                  <circle
                    cx={x}
                    cy={y}
                    r={nodeRadius + 7}
                    fill="none"
                    stroke={visuals.stroke}
                    strokeWidth={2}
                    className="animate-pulse"
                    opacity={0.8}
                  />
                )}

                {/* Base Node Circle */}
                <circle
                  cx={x}
                  cy={y}
                  r={nodeRadius}
                  fill={visuals.fill}
                  stroke={isSelected ? '#38BDF8' : visuals.stroke}
                  strokeWidth={isSelected ? 2.5 : node.isProminent ? 2 : 1.5}
                  className="transition-all duration-200"
                />

                {/* Opportunity Pulse Overlay indicator if applicable */}
                {node.hasOpportunityOverlay && node.status !== 'OPTIMIZED' && (
                  <circle
                    cx={x + nodeRadius * 0.7}
                    cy={y - nodeRadius * 0.7}
                    r={4}
                    fill="#A855F7"
                    stroke="#0F172A"
                    strokeWidth={1}
                  />
                )}

                {/* Status Indicator Icon Shape inside node */}
                {node.status === 'OPTIMIZED' && (
                  <circle cx={x} cy={y} r={nodeRadius - 7} fill="#10B981" />
                )}
                {node.status === 'CONNECTED' && (
                  <circle cx={x} cy={y} r={nodeRadius - 7} fill="#06B6D4" />
                )}
                {node.status === 'ISSUE' && (
                  <polygon
                    points={`${x},${y - 5} ${x + 5},${y + 4} ${x - 5},${y + 4}`}
                    fill="#F59E0B"
                  />
                )}
                {node.status === 'MISSING' && (
                  <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} stroke="#F43F5E" strokeWidth={2} />
                )}
                {node.status === 'OPPORTUNITY' && (
                  <circle cx={x} cy={y} r={nodeRadius - 7} fill="#A855F7" />
                )}
                {node.status === 'DETECTED' && (
                  <circle cx={x} cy={y} r={nodeRadius - 8} fill="#94A3B8" />
                )}

                {/* Node Text Label */}
                <text
                  x={x}
                  y={y + nodeRadius + 14}
                  textAnchor="middle"
                  fill={isSelected ? '#38BDF8' : isHovered ? '#F8FAFC' : '#CBD5E1'}
                  fontSize={node.isProminent ? 11 : 10}
                  fontWeight={node.isProminent || isSelected ? 700 : 500}
                  className="pointer-events-none drop-shadow-md"
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating Tooltip Hover Card */}
      {hoveredNode && (
        <div className="absolute bottom-4 left-4 z-30 max-w-sm bg-slate-900/95 border border-slate-700/80 rounded-xl p-3 shadow-2xl backdrop-blur-md text-xs pointer-events-none animate-in fade-in duration-150">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2 mb-2">
            <span className="font-bold text-slate-100 text-sm">{hoveredNode.name}</span>
            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold uppercase tracking-wider ${
                getStatusVisuals(hoveredNode.status).bg
              }`}
            >
              {getStatusVisuals(hoveredNode.status).label}
            </span>
          </div>
          <p className="text-slate-300 line-clamp-2 mb-2">{hoveredNode.details.whyItMatters}</p>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Category: <strong className="text-slate-200">{hoveredNode.category}</strong></span>
            <span>Score: <strong className="text-cyan-400 font-mono">{hoveredNode.score}/100</strong></span>
          </div>
        </div>
      )}

      {/* Interactive Legend Bar */}
      <div className="border-t border-slate-800/80 bg-slate-950/80 px-6 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-slate-400 font-medium">Node States:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-slate-300">Optimized</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block"></span>
            <span className="text-slate-300">Connected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block"></span>
            <span className="text-slate-300">Detected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
            <span className="text-slate-300">Inconsistent / Issue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
            <span className="text-slate-300">Missing</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block"></span>
            <span className="text-slate-300">High Opportunity</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-slate-400 border-l border-slate-800 pl-4">
          <span className="font-medium">Strategic Hierarchy:</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-200 border border-slate-700">
            Prominent Node = Core Strategic Channel
          </span>
        </div>
      </div>
    </div>
  );
};
