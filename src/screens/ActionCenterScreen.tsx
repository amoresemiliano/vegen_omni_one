import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Layers,
  Filter,
  Search,
  CheckCircle2,
  Clock,
  Play,
  XCircle,
  AlertTriangle,
  Bot,
  Zap,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  X,
  HelpCircle,
} from 'lucide-react';
import { ActionItem, AutonomyLevel, ActionStatus, ActionCategory } from '../mockData/unifiedActions';

interface ActionCenterScreenProps {
  actions: ActionItem[];
  onApproveAction: (actionId: string) => void;
  onDismissAction: (actionId: string) => void;
  onExecuteAction: (actionId: string) => void;
}

export const ActionCenterScreen: React.FC<ActionCenterScreenProps> = ({
  actions,
  onApproveAction,
  onDismissAction,
  onExecuteAction,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL query params
  const initialFilterParam = searchParams.get('filter') || 'all';
  const initialCategoryParam = searchParams.get('category') || 'all';
  const initialActionIdParam = searchParams.get('actionId') || null;

  const [activeFilterTab, setActiveFilterTab] = useState<string>(initialFilterParam);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategoryParam);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActionForModal, setSelectedActionForModal] = useState<ActionItem | null>(() => {
    if (initialActionIdParam) {
      return actions.find((a) => a.id === initialActionIdParam) || null;
    }
    return null;
  });

  // Category Options
  const categories: ActionCategory[] = ['AI', 'Social', 'Local', 'Search', 'Reputation', 'Content', 'Website'];

  // Filter logic
  const filteredActions = useMemo(() => {
    return actions.filter((act) => {
      // Filter tab check
      if (activeFilterTab === 'approval' && act.status !== 'Waiting Approval') return false;
      if (activeFilterTab === 'running' && !['Executing', 'Approved', 'Scheduled'].includes(act.status)) return false;
      if (activeFilterTab === 'completed' && act.status !== 'Completed') return false;
      if (activeFilterTab === 'dismissed' && !['Dismissed', 'Failed'].includes(act.status)) return false;

      // Category check
      if (selectedCategory !== 'all' && act.category !== selectedCategory) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          act.title.toLowerCase().includes(q) ||
          act.description.toLowerCase().includes(q) ||
          act.source.toLowerCase().includes(q) ||
          act.category.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [actions, activeFilterTab, selectedCategory, searchQuery]);

  const approvalCount = actions.filter((a) => a.status === 'Waiting Approval').length;
  const runningCount = actions.filter((a) => ['Executing', 'Approved', 'Scheduled'].includes(a.status)).length;
  const completedCount = actions.filter((a) => a.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-[#070A14] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* 1. Header */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-400 border border-indigo-500/30 shrink-0">
            <Layers className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black text-white tracking-tight">ACTION CENTER</h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                Operational Control Plane
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Centralized governance, approval management, and execution monitoring across all digital channels
            </p>
          </div>
        </div>

        {/* Action Counter Pills */}
        <div className="flex items-center gap-3 text-xs">
          <div className="bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-slate-400">Needs Approval:</span>
            <strong className="text-amber-300 font-bold">{approvalCount}</strong>
          </div>

          <div className="bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-400">Running:</span>
            <strong className="text-cyan-300 font-bold">{runningCount}</strong>
          </div>

          <div className="bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-400">Completed:</span>
            <strong className="text-emerald-400 font-bold">{completedCount}</strong>
          </div>
        </div>
      </div>

      {/* 2. Filters & Controls Bar */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-5 shadow-lg space-y-4">
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilterTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFilterTab === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              All Actions ({actions.length})
            </button>

            <button
              onClick={() => setActiveFilterTab('approval')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeFilterTab === 'approval'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              <span>Needs Approval</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-950/40 text-amber-300">
                {approvalCount}
              </span>
            </button>

            <button
              onClick={() => setActiveFilterTab('running')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeFilterTab === 'running'
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              <span>Running / Queued</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-cyan-950/40 text-cyan-300">
                {runningCount}
              </span>
            </button>

            <button
              onClick={() => setActiveFilterTab('completed')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFilterTab === 'completed'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md shadow-emerald-500/20'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              Completed ({completedCount})
            </button>

            <button
              onClick={() => setActiveFilterTab('dismissed')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeFilterTab === 'dismissed'
                  ? 'bg-slate-700 text-white font-black'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              Dismissed / Failed
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter actions..."
              className="w-full bg-[#121A2D] border border-[#1E2A45] focus:border-cyan-400 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase shrink-0 mr-1">
            Category:
          </span>

          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg font-bold shrink-0 transition-colors ${
              selectedCategory === 'all'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
            }`}
          >
            All Categories
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg font-bold shrink-0 transition-colors ${
                selectedCategory === cat
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                  : 'bg-[#121A2D] text-slate-400 hover:text-white border border-[#1E2A45]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Action Items List Table / Cards */}
      <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 bg-[#0E1526] border-b border-[#1E2A45] flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
          <span>Displaying {filteredActions.length} Action Items</span>
          <span>Unified Governance Matrix</span>
        </div>

        {filteredActions.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <Layers className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">No actions found matching active filters.</p>
            <p className="text-xs text-slate-500">Try adjusting your status tab or category selection.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#1E2A45]">
            {filteredActions.map((action) => (
              <div
                key={action.id}
                className="p-5 hover:bg-[#121A2D]/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs group"
              >
                {/* Left Col: Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Source Badge */}
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-extrabold">
                      {action.source}
                    </span>

                    {/* Category Badge */}
                    <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-[10px] font-extrabold">
                      {action.category}
                    </span>

                    {/* Autonomy Level */}
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black border ${
                        action.autonomyLevel === 'AUTO'
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                          : action.autonomyLevel === 'APPROVAL_REQUIRED'
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                      }`}
                    >
                      {action.autonomyLevel === 'AUTO'
                        ? 'AUTO'
                        : action.autonomyLevel === 'APPROVAL_REQUIRED'
                        ? 'APPROVAL REQUIRED'
                        : 'MANUAL'}
                    </span>

                    {/* Created By */}
                    <span className="text-[10px] text-slate-500 font-medium">
                      by <strong className="text-slate-300">{action.createdBy}</strong>
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed line-clamp-2">
                      {action.description}
                    </p>
                  </div>

                  {/* Signals */}
                  {action.signals && action.signals.length > 0 && (
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 pt-1">
                      <span className="font-bold text-slate-500">Key Signal:</span>
                      <span className="text-slate-300">{action.signals[0]}</span>
                    </div>
                  )}
                </div>

                {/* Right Col: Status & Controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1E2A45]">
                  {/* Status Indicator */}
                  <div className="text-left sm:text-right space-y-1">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold border ${
                        action.status === 'Waiting Approval'
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : action.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : action.status === 'Executing'
                          ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {action.status === 'Executing' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />}
                      {action.status}
                    </span>
                    <span className="text-[10px] text-slate-500 block font-medium">
                      {action.createdAt}
                    </span>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedActionForModal(action)}
                      className="py-2 px-3 rounded-xl bg-[#121A2D] hover:bg-[#1A2642] text-slate-300 font-bold text-xs border border-[#1E2A45] flex items-center gap-1 transition-colors"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    {action.status === 'Waiting Approval' && (
                      <button
                        onClick={() => onApproveAction(action.id)}
                        className="py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all"
                      >
                        <Play className="w-3.5 h-3.5 fill-slate-950" />
                        <span>Approve</span>
                      </button>
                    )}

                    {action.status === 'Waiting Approval' && (
                      <button
                        onClick={() => onDismissAction(action.id)}
                        className="p-2 rounded-xl bg-[#121A2D] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-[#1E2A45] transition-colors"
                        title="Dismiss action"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Action Detail Modal */}
      {selectedActionForModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0A0E1A] border border-[#1E2A45] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 p-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#1E2A45]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    {selectedActionForModal.source}
                  </span>
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                    {selectedActionForModal.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    Priority: <strong className="text-white">{selectedActionForModal.priority}</strong>
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white">{selectedActionForModal.title}</h2>
              </div>

              <button
                onClick={() => setSelectedActionForModal(null)}
                className="p-1.5 rounded-lg bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-4 text-xs text-slate-300">
              {/* Description */}
              <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Description
                </span>
                <p className="leading-relaxed text-slate-200">{selectedActionForModal.description}</p>
              </div>

              {/* Objective */}
              <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Strategic Objective
                </span>
                <p className="font-semibold text-cyan-300">{selectedActionForModal.objective}</p>
              </div>

              {/* Steps */}
              <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-2">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Execution Steps
                </span>
                <div className="space-y-2">
                  {selectedActionForModal.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 bg-[#121A2D] rounded-lg border border-[#1E2A45] flex items-center gap-3 text-slate-200"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#1A2642] text-cyan-400 font-bold flex items-center justify-center text-[10px] shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Signals & Outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    Expected Outcome
                  </span>
                  <p className="text-emerald-400 font-bold">{selectedActionForModal.expectedOutcome}</p>
                </div>

                <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                    Observed Outcome
                  </span>
                  <p className="text-slate-300">{selectedActionForModal.observedOutcome}</p>
                </div>
              </div>

              {/* Explainability */}
              <div className="p-4 bg-[#0E1526] rounded-xl border border-[#1E2B48] space-y-2">
                <span className="text-[10px] font-extrabold text-purple-400 uppercase tracking-wider block flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Why Vegen Recommends This
                </span>
                <div className="space-y-1.5 text-[11px] text-slate-300">
                  <p><strong className="text-cyan-300">Observed:</strong> {selectedActionForModal.whyExplanation.observed}</p>
                  <p><strong className="text-amber-300">Competitive Evidence:</strong> {selectedActionForModal.whyExplanation.competitiveEvidence}</p>
                  <p><strong className="text-indigo-300">Authority Gap:</strong> {selectedActionForModal.whyExplanation.authorityGap}</p>
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="pt-4 border-t border-[#1E2A45] flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedActionForModal(null)}
                className="py-2.5 px-4 rounded-xl bg-[#162036] hover:bg-[#202E4D] text-slate-400 hover:text-white font-bold text-xs"
              >
                Close
              </button>

              {selectedActionForModal.status === 'Waiting Approval' && (
                <button
                  onClick={() => {
                    onApproveAction(selectedActionForModal.id);
                    setSelectedActionForModal(null);
                  }}
                  className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Approve & Execute</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
