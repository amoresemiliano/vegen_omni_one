import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSocialMessages, mockSocialPerformance, mockSocialInsights, SocialMessage, SocialIntelligenceInsight } from '../mockData/socialCommand';
import { UnifiedSocialInbox } from '../components/social/UnifiedSocialInbox';
import { ChannelPerformanceGrid } from '../components/social/ChannelPerformanceGrid';
import { SocialIntelligenceWidget } from '../components/social/SocialIntelligenceWidget';
import { Share2, Sparkles, Send, CheckCircle2 } from 'lucide-react';

export const SocialCommandScreen: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<SocialMessage[]>(mockSocialMessages);

  const handleReplySent = (messageId: string, replyText: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId) {
          return {
            ...m,
            status: 'RESOLVED' as const,
            suggestedReply: replyText,
          };
        }
        return m;
      })
    );
  };

  const handleInsightAction = (insight: SocialIntelligenceInsight) => {
    // Navigate to Content Studio with topic idea
    navigate(`/content-studio?topic=${encodeURIComponent(insight.title)}`);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-lg bg-cyan-100 border border-cyan-200 text-cyan-800">
              <Share2 className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Social Command Center
            </h1>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl font-medium">
            Unified cross-channel social inbox, sentiment analysis, AI suggested replies, and performance intelligence across all brand accounts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/content-studio')}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Content Studio</span>
          </button>
        </div>
      </div>

      {/* 1. Channel Performance Matrix */}
      <ChannelPerformanceGrid performance={mockSocialPerformance} />

      {/* 2. Vegen Social Intelligence */}
      <SocialIntelligenceWidget
        insights={mockSocialInsights}
        onTakeAction={handleInsightAction}
      />

      {/* 3. Unified Social Inbox */}
      <UnifiedSocialInbox
        messages={messages}
        onReplySent={handleReplySent}
      />
    </div>
  );
};
