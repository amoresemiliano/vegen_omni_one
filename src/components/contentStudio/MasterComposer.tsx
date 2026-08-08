import React, { useState } from 'react';
import { Sparkles, Wand2, Sliders, Tag, Target, ArrowRight } from 'lucide-react';

interface MasterComposerProps {
  initialTopic?: string;
  onGenerateVariants: (topic: string, coreMessage: string, tone: string, keywords: string[]) => void;
  isGenerating: boolean;
}

export const MasterComposer: React.FC<MasterComposerProps> = ({
  initialTopic = '',
  onGenerateVariants,
  isGenerating,
}) => {
  const [topicTitle, setTopicTitle] = useState(
    initialTopic || 'Passivhaus Certification & 80% Energy Reduction in Pozuelo Luxury Residential'
  );
  const [coreMessage, setCoreMessage] = useState(
    'Nova Hábitat achieves official Passivhaus Plus certification for Pozuelo residential development, reducing occupant heating and cooling energy expenditure by 82% guaranteed.'
  );
  const [tone, setTone] = useState<'Thought Leadership' | 'Executive' | 'Promotional' | 'Technical'>('Thought Leadership');
  const [keywords, setKeywords] = useState<string>('Passivhaus Madrid, Sustainable Homes, ESG Real Estate, Pozuelo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const keywordArray = keywords.split(',').map((k) => k.trim()).filter(Boolean);
    onGenerateVariants(topicTitle, coreMessage, tone, keywordArray);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
            <Wand2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              MASTER CONTENT COMPOSER
            </h2>
            <p className="text-[11px] text-slate-500 font-medium">
              Input a single core idea, press generate, and Vegen will build channel-optimized variants for LinkedIn, Instagram, X, and Google.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Core Topic Title */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            Core Topic or Key Announcement
          </label>
          <input
            type="text"
            value={topicTitle}
            onChange={(e) => setTopicTitle(e.target.value)}
            placeholder="e.g. Passivhaus Madrid Showroom Opening & Energy Savings..."
            className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
            required
          />
        </div>

        {/* Core Message Details */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            Detailed Narrative / Core Data
          </label>
          <textarea
            value={coreMessage}
            onChange={(e) => setCoreMessage(e.target.value)}
            placeholder="Include key performance metrics, dates, architectural specs..."
            className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:border-cyan-500 h-20 resize-none"
            required
          />
        </div>

        {/* Controls Row: Tone & Keywords */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Tone Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-slate-400" />
              <span>Brand Tone & Stance</span>
            </label>
            <div className="flex gap-2 flex-wrap">
              {(['Thought Leadership', 'Executive', 'Promotional', 'Technical'] as const).map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    tone === t
                      ? 'bg-cyan-600 text-white shadow-2xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Keywords for AEO/SEO */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              <span>Target AEO & Search Keywords (Comma Separated)</span>
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. Passivhaus Madrid, Net Zero, ESG Real Estate"
              className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isGenerating}
            className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating Variants...' : 'GENERATE CROSS-CHANNEL VARIANTS'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
