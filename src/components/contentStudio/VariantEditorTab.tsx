import React, { useState } from 'react';
import { ContentVariant } from '../../mockData/contentStudio';
import {
  Linkedin,
  Instagram,
  Twitter,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  Check,
  Copy,
  Hash,
  Send,
  Zap,
  ThumbsUp
} from 'lucide-react';

interface VariantEditorTabProps {
  variants: ContentVariant[];
  onScheduleVariant: (variant: ContentVariant) => void;
}

const channelIconMap: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  'X (Twitter)': Twitter,
  'Google Business': MapPin,
};

export const VariantEditorTab: React.FC<VariantEditorTabProps> = ({
  variants,
  onScheduleVariant,
}) => {
  const [activeChannel, setActiveChannel] = useState<string>('LinkedIn');
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);
  const [scheduledChannels, setScheduledChannels] = useState<Record<string, boolean>>({});

  const currentVariant = variants.find((v) => v.channel === activeChannel) || variants[0];

  const handleCopy = (text: string, channel: string) => {
    navigator.clipboard.writeText(text);
    setCopiedChannel(channel);
    setTimeout(() => setCopiedChannel(null), 1500);
  };

  const handleSchedule = (variant: ContentVariant) => {
    setScheduledChannels((prev) => ({ ...prev, [variant.channel]: true }));
    onScheduleVariant(variant);
  };

  if (!currentVariant) return null;

  const Icon = channelIconMap[currentVariant.channel] || Linkedin;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col space-y-0">
      {/* Platform Selector Tabs */}
      <div className="flex items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 overflow-x-auto">
        {variants.map((v) => {
          const ChIcon = channelIconMap[v.channel] || Linkedin;
          const isActive = activeChannel === v.channel;
          const isScheduled = scheduledChannels[v.channel];

          return (
            <button
              key={v.channel}
              onClick={() => setActiveChannel(v.channel)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-white text-slate-900 shadow-2xs border border-slate-200'
                  : 'text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              <ChIcon className={`w-4 h-4 ${isActive ? 'text-cyan-700' : 'text-slate-400'}`} />
              <span>{v.channel}</span>
              {isScheduled && (
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Variant View */}
      <div className="p-6 space-y-6">
        {/* Top Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-100 text-cyan-800">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-slate-900">{currentVariant.channel} Optimized Variant</div>
              <div className="text-[11px] text-slate-500 font-medium">Format: {currentVariant.format} • Tone: {currentVariant.tone}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-slate-700">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              <span>{currentVariant.estimatedReachMultiplier}</span>
            </span>
          </div>
        </div>

        {/* Content Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700">
              Generated Post Copy ({currentVariant.characterCount} / {currentVariant.characterLimit} chars)
            </label>
            <button
              onClick={() => handleCopy(currentVariant.content, currentVariant.channel)}
              className="text-xs font-bold text-cyan-800 hover:text-cyan-950 flex items-center gap-1 cursor-pointer"
            >
              {copiedChannel === currentVariant.channel ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 font-sans text-xs text-slate-900 leading-relaxed whitespace-pre-wrap font-medium">
            {currentVariant.content}
          </div>
        </div>

        {/* Hashtags Row */}
        <div className="space-y-1.5">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Hash className="w-3.5 h-3.5 text-slate-400" />
            <span>Recommended Hashtags & Search Tags</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {currentVariant.hashtags.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-cyan-50 border border-cyan-200 text-xs font-bold text-cyan-900"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Scheduling Intelligence & Action Bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Clock className="w-4 h-4 text-cyan-700" />
            <span>AI Recommended Time: <strong className="text-cyan-900">{currentVariant.recommendedPublishTime}</strong></span>
          </div>

          <button
            onClick={() => handleSchedule(currentVariant)}
            disabled={scheduledChannels[currentVariant.channel]}
            className={`px-6 py-3 rounded-xl font-extrabold text-xs flex items-center gap-2 transition-all cursor-pointer ${
              scheduledChannels[currentVariant.channel]
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs'
            }`}
          >
            {scheduledChannels[currentVariant.channel] ? (
              <>
                <Check className="w-4 h-4" />
                <span>Scheduled to Calendar ✓</span>
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4" />
                <span>Schedule to Calendar ({currentVariant.channel})</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
