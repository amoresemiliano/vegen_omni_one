import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MasterComposer } from '../components/contentStudio/MasterComposer';
import { VariantEditorTab } from '../components/contentStudio/VariantEditorTab';
import { mockContentDrafts, ContentVariant } from '../mockData/contentStudio';
import { Sparkles, Wand2, Calendar, ArrowRight } from 'lucide-react';

export const ContentStudioScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const topicParam = searchParams.get('topic') || '';

  const [variants, setVariants] = useState<ContentVariant[]>(mockContentDrafts[0].variants);
  const [isGenerating, setIsGenerating] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const handleGenerateVariants = (
    topic: string,
    coreMessage: string,
    tone: string,
    keywords: string[]
  ) => {
    setIsGenerating(true);
    setTimeout(() => {
      // Simulate rich AI generation adapting to input tone and keywords
      const generated: ContentVariant[] = [
        {
          channel: 'LinkedIn',
          format: 'Executive Thought Leadership',
          tone: `${tone} & Strategic`,
          content: `${topic}\n\nKey Message: ${coreMessage}\n\nStrategic Takeaways for Real Estate Leaders:\n1. High-efficiency envelopes safeguard against energy spikes.\n2. Regulatory compliance (EPBD 2026) boosts institutional valuations in Madrid.\n3. Investor ROI is accelerated through green tax credits.`,
          hashtags: keywords.map((k) => `#${k.replace(/\s+/g, '')}`),
          characterCount: 420,
          characterLimit: 3000,
          recommendedPublishTime: 'Tuesday, 09:30 AM CET',
          estimatedReachMultiplier: '2.8x Engagement',
        },
        {
          channel: 'Instagram',
          format: 'Carousel & Visual Caption',
          tone: `${tone} & Inspiring`,
          content: `✨ ${topic}\n\n${coreMessage}\n\nSwipe to explore architectural drawings & thermal imaging! 🌿`,
          hashtags: keywords.map((k) => `#${k.replace(/\s+/g, '')}`),
          characterCount: 220,
          characterLimit: 2200,
          recommendedPublishTime: 'Wednesday, 07:15 PM CET',
          estimatedReachMultiplier: '3.4x Saves',
        },
        {
          channel: 'X (Twitter)',
          format: 'Multi-tweet Thread',
          tone: `${tone} & Data-Driven`,
          content: `1/2 ${topic}\n\n${coreMessage}\n\n2/2 Key keywords tracked: ${keywords.join(', ')}. Learn more at novahabitat.es`,
          hashtags: keywords.slice(0, 3).map((k) => `#${k.replace(/\s+/g, '')}`),
          characterCount: 280,
          characterLimit: 800,
          recommendedPublishTime: 'Thursday, 01:00 PM CET',
          estimatedReachMultiplier: '1.9x Retweets',
        },
        {
          channel: 'Google Business',
          format: 'Local Event & Offer',
          tone: `${tone} & Direct`,
          content: `${topic}: ${coreMessage}. Visit our Madrid innovation center today!`,
          hashtags: keywords.slice(0, 2).map((k) => `#${k.replace(/\s+/g, '')}`),
          characterCount: 180,
          characterLimit: 1500,
          recommendedPublishTime: 'Monday, 10:00 AM CET',
          estimatedReachMultiplier: '+28 Walk-ins',
        },
      ];

      setVariants(generated);
      setIsGenerating(false);
      setSuccessNotice('4 channel-optimized variants generated successfully!');
      setTimeout(() => setSuccessNotice(null), 3000);
    }, 1000);
  };

  const handleScheduleVariant = (variant: ContentVariant) => {
    setSuccessNotice(`Scheduled "${variant.channel}" variant to Content Calendar!`);
    setTimeout(() => setSuccessNotice(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-2 rounded-lg bg-cyan-100 border border-cyan-200 text-cyan-800">
              <Wand2 className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Content Studio
            </h1>
          </div>
          <p className="text-xs text-slate-600 max-w-2xl font-medium">
            AI-powered Master Composer to transform core ideas into platform-tailored content variants for LinkedIn, Instagram, X, and Google Business.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/content-calendar')}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-cyan-400" />
            <span>View Content Calendar</span>
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {successNotice && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs flex items-center justify-between shadow-2xs animate-fadeIn">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>{successNotice}</span>
          </div>
          <button
            onClick={() => navigate('/content-calendar')}
            className="text-emerald-900 underline font-extrabold flex items-center gap-1 cursor-pointer"
          >
            <span>Go to Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. Master Composer */}
      <MasterComposer
        initialTopic={topicParam}
        onGenerateVariants={handleGenerateVariants}
        isGenerating={isGenerating}
      />

      {/* 2. Generated Channel Variant Editor */}
      <VariantEditorTab
        variants={variants}
        onScheduleVariant={handleScheduleVariant}
      />
    </div>
  );
};
