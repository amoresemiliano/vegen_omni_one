import React from 'react';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { MobileBottomNav } from './MobileBottomNav';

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
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        <TopNav pendingActionsCount={pendingActionsCount} overallScore={overallScore} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-20 md:pb-8 space-y-6 md:space-y-8 bg-[#F7F9FC]">
          {children}
        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
};

