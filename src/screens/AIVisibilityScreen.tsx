import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { initialAIVisibilityData, MonitoredPrompt, AIVisibilityState } from '../mockData/aiVisibility';
import { AIVisibilityHeader } from '../components/aiVisibility/AIVisibilityHeader';
import { AIVisibilityHero } from '../components/aiVisibility/AIVisibilityHero';
import { EngineScorecards } from '../components/aiVisibility/EngineScorecards';
import { AIShareOfVoice } from '../components/aiVisibility/AIShareOfVoice';
import { PromptIntelligenceTable } from '../components/aiVisibility/PromptIntelligenceTable';
import { PromptDetailDrawer } from '../components/aiVisibility/PromptDetailDrawer';
import { CitationIntelligence } from '../components/aiVisibility/CitationIntelligence';
import { OpportunityGapAndWins } from '../components/aiVisibility/OpportunityGapAndWins';
import { CompetitorAITable } from '../components/aiVisibility/CompetitorAITable';
import { RecommendedAIActions } from '../components/aiVisibility/RecommendedAIActions';
import { AIVisibilityTrendChart } from '../components/aiVisibility/AIVisibilityTrendChart';
import { MethodologyModal } from '../components/aiVisibility/MethodologyModal';

interface AIVisibilityScreenProps {
  onScoreUpdate?: (score: number) => void;
  onPendingCountUpdate?: (count: number) => void;
}

export const AIVisibilityScreen: React.FC<AIVisibilityScreenProps> = ({
  onScoreUpdate,
  onPendingCountUpdate,
}) => {
  const [searchParams] = useSearchParams();

  // Immutable Base Mock + Session Derived State pattern
  const [sessionData, setSessionData] = useState<AIVisibilityState>(initialAIVisibilityData);
  const [timeframe, setTimeframe] = useState('Last 30 Days');
  const [selectedEngineFilter, setSelectedEngineFilter] = useState<string | null>(null);
  const [activePrompt, setActivePrompt] = useState<MonitoredPrompt | null>(null);
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);

  // Parse URL query parameters if navigated from Presence Map or Command Center
  useEffect(() => {
    const engineParam = searchParams.get('engine');
    const promptParam = searchParams.get('promptId');

    if (engineParam) {
      setSelectedEngineFilter(engineParam);
    }

    if (promptParam) {
      const match = sessionData.prompts.find((p) => p.id === promptParam);
      if (match) setActivePrompt(match);
    }
  }, [searchParams, sessionData.prompts]);

  // Handle Action Completion with realistic modest score increase (e.g. 42 -> 43)
  const handleActionCompleted = (actionId: string, newScore: number) => {
    setSessionData((prev) => ({
      ...prev,
      overallScore: newScore,
    }));

    if (onScoreUpdate) {
      onScoreUpdate(72); // Keep overall platform score aligned or updated
    }
  };

  // Toggle or select engine scorecard filter
  const handleSelectEngineCard = (engineId: string) => {
    const engineObj = sessionData.engines.find((e) => e.id === engineId);
    if (!engineObj) return;

    if (selectedEngineFilter === engineObj.name) {
      setSelectedEngineFilter(null); // Toggle off
    } else {
      setSelectedEngineFilter(engineObj.name);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col pb-16 space-y-8 animate-fadeIn">
      {/* 1. HEADER */}
      <AIVisibilityHeader
        timeframe={timeframe}
        setTimeframe={setTimeframe}
        onOpenMethodology={() => setIsMethodologyOpen(true)}
        selectedEngineFilter={selectedEngineFilter}
        onClearEngineFilter={() => setSelectedEngineFilter(null)}
      />

      <div className="max-w-7xl mx-auto px-6 w-full space-y-8">
        {/* 2. HERO - EXECUTIVE AI VISIBILITY SCORE */}
        <AIVisibilityHero
          score={sessionData.overallScore}
          previousScore={sessionData.previousScore}
          statusText={sessionData.statusText}
          evolutionText={sessionData.evolutionText}
          explanation={sessionData.explanation}
          shareOfVoice={sessionData.shareOfVoice.novaHabitat}
          topCompetitor={sessionData.topCompetitor}
          competitorSoV={sessionData.shareOfVoice.habitatPrime}
          yourPosition={sessionData.yourPosition}
          biggestGap={sessionData.biggestGap}
          onExplorePromptsClick={() => {
            const promptTableEl = document.getElementById('prompt-intelligence-section');
            if (promptTableEl) promptTableEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. ENGINE SCORECARDS (7 Engines) */}
        <EngineScorecards
          engines={sessionData.engines}
          selectedEngineId={
            selectedEngineFilter
              ? sessionData.engines.find((e) => e.name.toLowerCase() === selectedEngineFilter.toLowerCase())?.id || null
              : null
          }
          onSelectEngine={handleSelectEngineCard}
        />

        {/* 4. AI SHARE OF VOICE */}
        <AIShareOfVoice
          shareOfVoice={sessionData.shareOfVoice}
          yourPosition={sessionData.yourPosition}
          topCompetitor={sessionData.topCompetitor}
          biggestGap={sessionData.biggestGap}
        />

        {/* 5. PROMPT INTELLIGENCE TABLE */}
        <div id="prompt-intelligence-section">
          <PromptIntelligenceTable
            prompts={sessionData.prompts}
            selectedEngineFilter={selectedEngineFilter}
            onSelectPrompt={(p) => setActivePrompt(p)}
          />
        </div>

        {/* 7. CITATION INTELLIGENCE */}
        <CitationIntelligence sources={sessionData.citationSources} />

        {/* 8 & 9. OPPORTUNITY GAP & WHERE YOU WIN */}
        <OpportunityGapAndWins
          opportunityGaps={sessionData.opportunityGaps}
          winAreas={sessionData.winAreas}
        />

        {/* 10. COMPETITOR INTELLIGENCE */}
        <CompetitorAITable competitors={sessionData.competitors} />

        {/* 11 & 12. RECOMMENDED ACTIONS & SIMULATION */}
        <RecommendedAIActions
          actions={sessionData.recommendedActions}
          currentScore={sessionData.overallScore}
          onActionCompleted={handleActionCompleted}
        />

        {/* 13. AI VISIBILITY TREND */}
        <AIVisibilityTrendChart trendPoints={sessionData.trendPoints} />
      </div>

      {/* 6. PROMPT DETAIL DRAWER */}
      <PromptDetailDrawer
        prompt={activePrompt}
        onClose={() => setActivePrompt(null)}
        onExecuteRecommendedAction={(actionTitle) => {
          const actionToExec = sessionData.recommendedActions.find((a) => a.title === actionTitle);
          if (actionToExec) {
            handleActionCompleted(actionToExec.id, sessionData.overallScore + 1);
          }
        }}
      />

      {/* 15. METHODOLOGY / TRANSPARENCY MODAL */}
      <MethodologyModal
        isOpen={isMethodologyOpen}
        onClose={() => setIsMethodologyOpen(false)}
      />
    </div>
  );
};
