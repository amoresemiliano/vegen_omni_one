import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarGrid } from '../components/contentCalendar/CalendarGrid';
import { BestTimeIntelligenceWidget } from '../components/contentCalendar/BestTimeIntelligenceWidget';
import { mockScheduledPosts, mockCampaigns, ScheduledPost } from '../mockData/contentCalendar';
import { Calendar, Plus, Wand2, Sparkles } from 'lucide-react';

export const ContentCalendarScreen: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<ScheduledPost[]>(mockScheduledPosts);
  const [selectedCampaign, setSelectedCampaign] = useState<string>('All');

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-lg bg-cyan-100 border border-cyan-200 text-cyan-800">
              <Calendar className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Content Calendar & Scheduler
            </h1>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl font-medium">
            Multi-channel campaign scheduler, best time publishing intelligence, and status tracking across all social & digital presence endpoints.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/content-studio')}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Post in Studio</span>
          </button>
        </div>
      </div>

      {/* 1. Best Time Intelligence Widget */}
      <BestTimeIntelligenceWidget />

      {/* 2. Calendar Grid */}
      <CalendarGrid
        posts={posts}
        selectedCampaign={selectedCampaign}
        onSelectCampaign={setSelectedCampaign}
        campaigns={mockCampaigns}
      />
    </div>
  );
};
