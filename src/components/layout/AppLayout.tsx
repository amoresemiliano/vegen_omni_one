import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

interface AppLayoutProps {
  children: React.ReactNode;
  pendingActionsCount: number;
  overallScore: number;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, pendingActionsCount, overallScore }) => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F7F9FC]">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <TopNav pendingActionsCount={pendingActionsCount} overallScore={overallScore} />
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-[#F7F9FC]">
          {children}
        </main>
      </div>
    </div>
  );
};
