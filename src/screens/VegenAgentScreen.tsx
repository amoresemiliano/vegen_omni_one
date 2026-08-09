import React, { useState } from 'react';
import { AgentHeader } from '../components/vegenAgent/AgentHeader';
import { ExecutiveBrief } from '../components/vegenAgent/ExecutiveBrief';
import { PriorityCard } from '../components/vegenAgent/PriorityCard';
import { ExecutionTimeline, TimelineStep } from '../components/vegenAgent/ExecutionTimeline';
import { AgentActivityFeed } from '../components/vegenAgent/AgentActivityFeed';
import { ConversationalInput } from '../components/vegenAgent/ConversationalInput';
import { AgentControlPanel } from '../components/vegenAgent/AgentControlPanel';
import { AgentPlanDrawer } from '../components/vegenAgent/AgentPlanDrawer';
import { ActionItem } from '../mockData/unifiedActions';
import { useNavigate } from 'react-router-dom';

interface VegenAgentScreenProps {
  actions: ActionItem[];
  onApproveAction: (actionId: string) => void;
  onDismissAction: (actionId: string) => void;
}

export const VegenAgentScreen: React.FC<VegenAgentScreenProps> = ({
  actions,
  onApproveAction,
  onDismissAction,
}) => {
  const navigate = useNavigate();
  const [selectedActionForPlan, setSelectedActionForPlan] = useState<ActionItem | null>(null);
  const [isPlanDrawerOpen, setIsPlanDrawerOpen] = useState(false);

  // Active execution simulation state
  const [activePlanTitle, setActivePlanTitle] = useState<string | null>(null);
  const [timelineSteps, setTimelineSteps] = useState<TimelineStep[]>([]);

  // Open drawer for plan review
  const handleReviewPlanForAction = (actionId: string) => {
    const act = actions.find((a) => a.id === actionId);
    if (act) {
      setSelectedActionForPlan(act);
      setIsPlanDrawerOpen(true);
    }
  };

  // Handle plan approval from drawer
  const handleApprovePlan = (actionId: string) => {
    const act = actions.find((a) => a.id === actionId);
    if (!act) return;

    onApproveAction(actionId);

    // Trigger active timeline simulation
    setActivePlanTitle(act.title);
    setTimelineSteps([
      { id: '1', title: 'Analyzing topical gaps & market signals', status: 'COMPLETED', timeLabel: 'Completed 2m ago' },
      { id: '2', title: 'Building structured entity graph & schema payload', status: 'COMPLETED', timeLabel: 'Completed 1m ago' },
      { id: '3', title: 'Dispatching API updates across target channels', status: 'EXECUTING', timeLabel: 'Running' },
      { id: '4', title: 'Preparing supporting social content distribution', status: 'QUEUED' },
      { id: '5', title: 'Scheduling monitoring cycle for future validation', status: 'QUEUED' },
    ]);

    // Progress step 3 after 2s
    setTimeout(() => {
      setTimelineSteps((prev) =>
        prev.map((s, idx) =>
          idx === 2
            ? { ...s, status: 'COMPLETED', timeLabel: 'Completed just now' }
            : idx === 3
            ? { ...s, status: 'EXECUTING', timeLabel: 'Running' }
            : s
        )
      );
    }, 2500);

    // Progress step 4 after 5s
    setTimeout(() => {
      setTimelineSteps((prev) =>
        prev.map((s, idx) =>
          idx === 3
            ? { ...s, status: 'COMPLETED', timeLabel: 'Completed just now' }
            : idx === 4
            ? { ...s, status: 'EXECUTING', timeLabel: 'Running' }
            : s
        )
      );
    }, 5000);
  };

  // Handle building a plan from conversational objective
  const handleBuildPlanFromObjective = (objectiveTitle: string) => {
    // Find or construct a mock action item for this plan
    const actionToReview = actions.find((a) => a.id === 'act_02') || actions[0];
    setSelectedActionForPlan({
      ...actionToReview,
      title: objectiveTitle,
      objective: `Execute high-impact operational roadmap for ${objectiveTitle}.`,
    });
    setIsPlanDrawerOpen(true);
  };

  const pendingCount = actions.filter((a) => a.status === 'Waiting Approval').length;
  const completedCount = actions.filter((a) => a.status === 'Completed').length;

  return (
    <div className="min-h-screen bg-[#070A14] text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* 1. Header */}
      <AgentHeader
        activeChannelsCount={42}
        signalsAnalyzedCount={1248}
        openOpportunitiesCount={7}
        issuesCount={2}
        pendingApprovalsCount={pendingCount}
        completedThisWeekCount={completedCount + 10}
      />

      {/* 2. Executive Brief */}
      <ExecutiveBrief
        openOpportunitiesCount={7}
        issuesCount={2}
        pendingApprovalsCount={pendingCount}
        onSelectPriority={(category) => {
          if (category === 'AI Visibility') handleReviewPlanForAction('act_02');
          else if (category === 'Local Consistency') handleReviewPlanForAction('act_01');
          else if (category === 'Content Opportunity') handleReviewPlanForAction('act_03');
          else handleReviewPlanForAction('act_04');
        }}
      />

      {/* 3. Live Active Timeline Simulation (if active) */}
      {activePlanTitle && timelineSteps.length > 0 && (
        <ExecutionTimeline
          planTitle={activePlanTitle}
          steps={timelineSteps}
        />
      )}

      {/* 4. Priority Cards Grid & Control Panel Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Cards Column (2 Cols on Large) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white tracking-tight">
              STRATEGIC OPERATIONAL PRIORITIES
            </h2>
            <span className="text-xs text-slate-400 font-semibold">
              Ordenadas por Impacto Estimado y Urgencia
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority 1: AI Visibility */}
            <PriorityCard
              title="Oportunidad de Visibilidad en IA"
              badgeText="OPORTUNIDAD PRINCIPAL"
              badgeType="critical"
              impactLevel="HIGH"
              description="Tres competidores directos aparecen en búsquedas de vivienda ecológica en Madrid donde Nova Hábitat aún no figura."
              observedGapText="Nova Hábitat aparece en el 18% de consultas frente al 31% del líder del mercado"
              recommendationItems={[
                'Crear Centro de Conocimiento Passivhaus',
                'Reforzar presencia en medios y portales',
                'Ampliar información de sostenibilidad de viviendas',
              ]}
              onViewAnalysis={() => navigate('/ai-visibility')}
              onReviewPlan={() => handleReviewPlanForAction('act_02')}
            />

            {/* Priority 2: Local Consistency */}
            <PriorityCard
              title="Showroom Hours Discrepancy"
              badgeText="HIGH IMPACT ISSUE"
              badgeType="high"
              impactLevel="HIGH"
              description="Showroom opening hours are marked as Closed on Saturdays on Apple Maps while Google profile shows Open."
              observedGapText="-18% foot-traffic intent retention on weekend inquiries"
              recommendationItems={[
                'Sync 12 directory listing APIs',
                'Push Master Hours payload across Apple & Bing',
                'Verify status response from listings',
              ]}
              onViewAnalysis={() => navigate('/presence-map')}
              onReviewPlan={() => handleReviewPlanForAction('act_01')}
            />

            {/* Priority 3: Content Opportunity */}
            <PriorityCard
              title="Passivhaus Content Repurposing"
              badgeText="CONTENT OPPORTUNITY"
              badgeType="medium"
              impactLevel="MEDIUM"
              description="LinkedIn post on Passivhaus standards generated 2.4x average engagement among architects."
              observedGapText="High organic demand on educational technical content"
              recommendationItems={[
                'Format Instagram carousel slides',
                'Format X (Twitter) educational thread',
                'Queue cross-channel publication',
              ]}
              onViewAnalysis={() => navigate('/action-center?category=Social')}
              onReviewPlan={() => handleReviewPlanForAction('act_03')}
            />

            {/* Priority 4: Reputation Reinforcement */}
            <PriorityCard
              title="Salamanca Penthouse Lead Reviews"
              badgeText="REPUTATION CONVERSION"
              badgeType="high"
              impactLevel="MEDIUM"
              description="Two 5-star Google Business reviews received asking directly for Barrio Salamanca sales launch dates."
              observedGapText="100% response velocity maintains +12% local pack signal"
              recommendationItems={[
                'Draft personalized dossier response',
                'Provide direct showroom contact line',
                'Publish response to Google Maps profile',
              ]}
              onViewAnalysis={() => navigate('/action-center?category=Reputation')}
              onReviewPlan={() => handleReviewPlanForAction('act_04')}
            />
          </div>

          {/* Conversational Terminal */}
          <ConversationalInput
            onBuildPlanFromObjective={handleBuildPlanFromObjective}
          />

          {/* Agent Activity Feed */}
          <AgentActivityFeed />
        </div>

        {/* Right Sidebar: Control Panel */}
        <div>
          <AgentControlPanel
            actions={actions}
            onApproveAction={handleApprovePlan}
            onSelectAction={(act) => {
              setSelectedActionForPlan(act);
              setIsPlanDrawerOpen(true);
            }}
          />
        </div>
      </div>

      {/* Plan Drawer Modal */}
      <AgentPlanDrawer
        actionItem={selectedActionForPlan}
        isOpen={isPlanDrawerOpen}
        onClose={() => setIsPlanDrawerOpen(false)}
        onApprovePlan={handleApprovePlan}
        onDismissPlan={onDismissAction}
      />
    </div>
  );
};
