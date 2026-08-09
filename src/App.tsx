import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UXDepthProvider } from './context/UXDepthContext';
import { AppLayout } from './components/layout/AppLayout';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { DiscoveringScreen } from './screens/DiscoveringScreen';
import { SimpleHomeScreen } from './screens/SimpleHomeScreen';
import { CommandCenterScreen } from './screens/CommandCenterScreen';
import { PresenceMapScreen } from './screens/PresenceMapScreen';
import { AIVisibilityScreen } from './screens/AIVisibilityScreen';
import { VegenAgentScreen } from './screens/VegenAgentScreen';
import { ActionCenterScreen } from './screens/ActionCenterScreen';
import { SocialCommandScreen } from './screens/SocialCommandScreen';
import { ContentStudioScreen } from './screens/ContentStudioScreen';
import { ContentCalendarScreen } from './screens/ContentCalendarScreen';
import { SearchIntelligenceScreen } from './screens/SearchIntelligenceScreen';
import { LocalPresenceScreen } from './screens/LocalPresenceScreen';
import { ReputationScreen } from './screens/ReputationScreen';
import { WebHealthScreen } from './screens/WebHealthScreen';
import { CompetitorsScreen } from './screens/CompetitorsScreen';
import { BusinessKnowledgeScreen } from './screens/BusinessKnowledgeScreen';
import { CrossAnalyticsScreen } from './screens/CrossAnalyticsScreen';
import { IntegrationsScreen } from './screens/IntegrationsScreen';
import { GenericPlaceholderScreen } from './screens/GenericPlaceholderScreen';
import { initialUnifiedActions, ActionItem } from './mockData/unifiedActions';

export const App: React.FC = () => {
  const [overallScore, setOverallScore] = useState(72);
  const [actionsList, setActionsList] = useState<ActionItem[]>(initialUnifiedActions);

  const pendingActionsCount = actionsList.filter((a) => a.status === 'Waiting Approval').length;

  const handleApproveAction = (actionId: string) => {
    setActionsList((prev) =>
      prev.map((act) =>
        act.id === actionId
          ? {
              ...act,
              status: 'Completed',
              executedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              observedOutcome: 'Executed & verified across active integration channel APIs.',
            }
          : act
      )
    );
    setOverallScore((prev) => Math.min(100, prev + 1));
  };

  const handleDismissAction = (actionId: string) => {
    setActionsList((prev) =>
      prev.map((act) => (act.id === actionId ? { ...act, status: 'Dismissed' } : act))
    );
  };

  const handleExecuteAction = (actionId: string) => {
    setActionsList((prev) =>
      prev.map((act) => (act.id === actionId ? { ...act, status: 'Executing' } : act))
    );
  };

  return (
    <UXDepthProvider>
      <BrowserRouter>
        <AppLayout pendingActionsCount={pendingActionsCount} overallScore={overallScore}>
          <Routes>
            {/* Default redirect to Simple Home */}
            <Route path="/" element={<Navigate to="/home" replace />} />

            {/* Phase 5.5 Onboarding & Simple Flow */}
            <Route path="/onboarding" element={<OnboardingScreen />} />
            <Route path="/discovering" element={<DiscoveringScreen />} />
            <Route path="/home" element={<SimpleHomeScreen />} />

            {/* Phase 1 Main Screen */}
            <Route
              path="/command-center"
              element={
                <CommandCenterScreen
                  onScoreUpdate={(score) => setOverallScore(score)}
                  onPendingCountUpdate={() => {}}
                />
              }
            />

            {/* Phase 2 Main Screen */}
            <Route
              path="/presence-map"
              element={
                <PresenceMapScreen
                  onScoreUpdate={(score) => setOverallScore(score)}
                  onPendingCountUpdate={() => {}}
                />
              }
            />

            {/* Phase 3 Main Screen */}
            <Route
              path="/ai-visibility"
              element={
                <AIVisibilityScreen
                  onScoreUpdate={(score) => setOverallScore(score)}
                  onPendingCountUpdate={() => {}}
                />
              }
            />

            {/* Phase 4 Main Screens */}
            <Route
              path="/vegen-agent"
              element={
                <VegenAgentScreen
                  actions={actionsList}
                  onApproveAction={handleApproveAction}
                  onDismissAction={handleDismissAction}
                />
              }
            />

            <Route
              path="/action-center"
              element={
                <ActionCenterScreen
                  actions={actionsList}
                  onApproveAction={handleApproveAction}
                  onDismissAction={handleDismissAction}
                  onExecuteAction={handleExecuteAction}
                />
              }
            />

            {/* Phase 5 Main Screens */}
            <Route path="/social" element={<SocialCommandScreen />} />
            <Route path="/content-studio" element={<ContentStudioScreen />} />
            <Route path="/content-calendar" element={<ContentCalendarScreen />} />

            {/* Phase 6 Main Screens */}
            <Route path="/search-intelligence" element={<SearchIntelligenceScreen />} />
            <Route path="/local-presence" element={<LocalPresenceScreen />} />
            <Route path="/reputation" element={<ReputationScreen />} />
            <Route path="/web-health" element={<WebHealthScreen />} />
            <Route path="/competitors" element={<CompetitorsScreen />} />

            {/* Phase 7 Main Screens */}
            <Route path="/business-knowledge" element={<BusinessKnowledgeScreen />} />
            <Route path="/analytics" element={<CrossAnalyticsScreen />} />
            <Route path="/integrations" element={<IntegrationsScreen />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </UXDepthProvider>
  );
};

export default App;

