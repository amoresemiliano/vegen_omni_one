import React, { useState } from 'react';
import { initialCommandCenterData, ActionItem } from '../mockData/commandCenter';
import { HeroPresenceScore } from '../components/commandCenter/HeroPresenceScore';
import { ExecutiveKpiGrid } from '../components/commandCenter/ExecutiveKpiGrid';
import { TodaysIntelligence } from '../components/commandCenter/TodaysIntelligence';
import { ActionDrawer } from '../components/commandCenter/ActionDrawer';
import { CheckCircle2 } from 'lucide-react';

interface CommandCenterScreenProps {
  onScoreUpdate: (score: number) => void;
  onPendingCountUpdate: (count: number) => void;
}

export const CommandCenterScreen: React.FC<CommandCenterScreenProps> = ({
  onScoreUpdate,
  onPendingCountUpdate,
}) => {
  const [data, setData] = useState(initialCommandCenterData);
  const [selectedAction, setSelectedAction] = useState<ActionItem | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);

  // Handle action approval and live state execution
  const handleApproveAction = (actionId: string) => {
    setData((prev) => {
      const updatedActions = prev.actions.map((act) =>
        act.id === actionId
          ? {
              ...act,
              status: 'Completed' as const,
              completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          : act
      );

      const remainingPending = updatedActions.filter((a) => a.status !== 'Completed').length;
      const newScore = Math.min(100, prev.overallScore + 1);

      // Update subscores (e.g. brand consistency or AI visibility)
      const updatedSubscores = prev.subScores.map((sub) => {
        if (actionId === 'act_01' && sub.id === 'consistency') {
          return { ...sub, score: sub.score + 10, status: 'good' as const, detail: 'Showroom hours unified on Google, Apple & Bing' };
        }
        if (actionId === 'act_02' && sub.id === 'ai_visibility') {
          return { ...sub, score: sub.score + 12, status: 'good' as const, detail: 'AI Entity Page published & vector indexed' };
        }
        return sub;
      });

      // Update parent layout counters
      onScoreUpdate(newScore);
      onPendingCountUpdate(remainingPending);

      return {
        ...prev,
        overallScore: newScore,
        subScores: updatedSubscores,
        intelligenceSummary: {
          ...prev.intelligenceSummary,
          pendingCount: remainingPending,
        },
        actions: updatedActions,
      };
    });

    // Show temporary success toast
    const targetAct = data.actions.find((a) => a.id === actionId);
    setShowSuccessToast(`Action "${targetAct?.title}" executed successfully! Digital Presence Score boosted to 73/100.`);

    setTimeout(() => {
      setShowSuccessToast(null);
    }, 5000);
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      {/* Success Notification Toast */}
      {showSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F1626] border border-emerald-500/50 text-emerald-300 px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-xs">
            <span className="font-extrabold text-white block">Action Completed & Live</span>
            <span>{showSuccessToast}</span>
          </div>
        </div>
      )}

      {/* Hero Section: Digital Presence Score */}
      <HeroPresenceScore
        overallScore={data.overallScore}
        previousScore={data.previousScore}
        activeChannels={data.activeChannels}
        totalChannels={data.totalChannels}
        subScores={data.subScores}
      />

      {/* 8 Executive KPIs Grid */}
      <ExecutiveKpiGrid metrics={data.kpiMetrics} />

      {/* Today's Intelligence Section */}
      <TodaysIntelligence
        signalsAnalyzed={data.intelligenceSummary.signalsAnalyzed}
        pendingCount={data.actions.filter((a) => a.status !== 'Completed').length}
        highImpactCount={data.intelligenceSummary.highImpactCount}
        actions={data.actions}
        onSelectAction={(action) => setSelectedAction(action)}
        onReviewAll={() => {
          const firstPending = data.actions.find((a) => a.status !== 'Completed') || data.actions[0];
          setSelectedAction(firstPending);
        }}
      />

      {/* Slide-over Action Drawer */}
      <ActionDrawer
        action={selectedAction}
        onClose={() => setSelectedAction(null)}
        onApproveAndExecute={(actionId) => {
          handleApproveAndExecute(actionId);
        }}
      />
    </div>
  );

  function handleApproveAndExecute(actionId: string) {
    handleApproveAction(actionId);
    // Keep drawer open so user can inspect completed state
    setSelectedAction((prev) => (prev ? { ...prev, status: 'Completed' } : null));
  }
};
