import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { CommandCenterScreen } from './screens/CommandCenterScreen';
import { GenericPlaceholderScreen } from './screens/GenericPlaceholderScreen';

export const App: React.FC = () => {
  const [overallScore, setOverallScore] = useState(72);
  const [pendingActionsCount, setPendingActionsCount] = useState(4);

  return (
    <BrowserRouter>
      <AppLayout pendingActionsCount={pendingActionsCount} overallScore={overallScore}>
        <Routes>
          {/* Default redirect to Command Center */}
          <Route path="/" element={<Navigate to="/command-center" replace />} />

          {/* Phase 1 Main Screen */}
          <Route
            path="/command-center"
            element={
              <CommandCenterScreen
                onScoreUpdate={(score) => setOverallScore(score)}
                onPendingCountUpdate={(count) => setPendingActionsCount(count)}
              />
            }
          />

          {/* Phase 2-7 Architectural Placeholder Screens */}
          <Route path="/presence-map" element={<GenericPlaceholderScreen />} />
          <Route path="/ai-visibility" element={<GenericPlaceholderScreen />} />
          <Route path="/vegen-agent" element={<GenericPlaceholderScreen />} />
          <Route path="/action-center" element={<GenericPlaceholderScreen />} />
          <Route path="/social" element={<GenericPlaceholderScreen />} />
          <Route path="/content-studio" element={<GenericPlaceholderScreen />} />
          <Route path="/content-calendar" element={<GenericPlaceholderScreen />} />
          <Route path="/search-intelligence" element={<GenericPlaceholderScreen />} />
          <Route path="/local-presence" element={<GenericPlaceholderScreen />} />
          <Route path="/reputation" element={<GenericPlaceholderScreen />} />
          <Route path="/web-health" element={<GenericPlaceholderScreen />} />
          <Route path="/competitors" element={<GenericPlaceholderScreen />} />
          <Route path="/business-knowledge" element={<GenericPlaceholderScreen />} />
          <Route path="/analytics" element={<GenericPlaceholderScreen />} />
          <Route path="/integrations" element={<GenericPlaceholderScreen />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/command-center" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
};

export default App;
