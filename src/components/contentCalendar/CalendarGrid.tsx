import React, { useState } from 'react';
import { ScheduledPost } from '../../mockData/contentCalendar';
import {
  Linkedin,
  Instagram,
  Twitter,
  MapPin,
  Youtube,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar as CalendarIcon,
  Filter,
  Tag,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface CalendarGridProps {
  posts: ScheduledPost[];
  selectedCampaign: string;
  onSelectCampaign: (campaign: string) => void;
  campaigns: { id: string; name: string; postCount: number; color: string }[];
}

const channelIconMap: Record<string, React.ElementType> = {
  Linkedin,
  Instagram,
  Twitter,
  MapPin,
  Youtube,
};

const statusBadgeMap: Record<string, { bg: string; text: string; border: string }> = {
  SCHEDULED: { bg: 'bg-cyan-50', text: 'text-cyan-800', border: 'border-cyan-200' },
  PUBLISHED: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
  NEEDS_APPROVAL: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200' },
  DRAFT: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
};

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  posts,
  selectedCampaign,
  onSelectCampaign,
  campaigns,
}) => {
  // Default to LIST (Agenda/Stream) on mobile, MONTH on desktop
  const [viewMode, setViewMode] = useState<'MONTH' | 'LIST'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'LIST' : 'MONTH'
  );

  const filteredPosts = posts.filter(
    (p) => selectedCampaign === 'All' || p.campaignName === selectedCampaign
  );

  // Simple August 2026 calendar days setup (August 1st 2026 is Saturday, so 31 days)
  const daysInAugust = Array.from({ length: 31 }, (_, i) => i + 1);

  // Group posts for Stream / Agenda View
  const todayPosts = filteredPosts.filter((p) => p.scheduledDate === '2026-08-08');
  const tomorrowPosts = filteredPosts.filter((p) => p.scheduledDate === '2026-08-09');
  const upcomingPosts = filteredPosts.filter(
    (p) => p.scheduledDate !== '2026-08-08' && p.scheduledDate !== '2026-08-09'
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-0">
      {/* Calendar Header & View Switcher */}
      <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-100 border border-cyan-200 text-cyan-800">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                August 2026 Content Schedule
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                {posts.filter((p) => p.status === 'SCHEDULED').length} Scheduled
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Multi-channel publishing schedule synchronized with Vegen AI Best Time Intelligence.
            </p>
          </div>
        </div>

        {/* Campaign Filter & View Toggle */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Campaign Selector */}
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs">
            <Tag className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedCampaign}
              onChange={(e) => onSelectCampaign(e.target.value)}
              className="bg-transparent text-slate-800 text-xs font-bold focus:outline-none cursor-pointer pr-1"
            >
              <option value="All">All Campaigns</option>
              {campaigns.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* View Toggle Buttons */}
          <div className="flex items-center p-1 bg-slate-200/60 rounded-xl text-xs font-bold">
            <button
              onClick={() => setViewMode('MONTH')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === 'MONTH' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Month Grid
            </button>
            <button
              onClick={() => setViewMode('LIST')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === 'LIST' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Stream List
            </button>
          </div>
        </div>
      </div>

      {/* Month View Grid */}
      {viewMode === 'MONTH' ? (
        <div className="p-4 overflow-x-auto">
          {/* Days of week header */}
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wider min-w-[700px]">
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
            <div>Sun</div>
          </div>

          {/* August Calendar Days */}
          <div className="grid grid-cols-7 gap-2 min-w-[700px]">
            {/* Empty offset for Saturday start */}
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={`offset-${i}`} className="min-h-[100px] bg-slate-50/30 rounded-xl p-2 border border-slate-100/50 opacity-40" />
            ))}

            {daysInAugust.map((dayNum) => {
              const dayString = `2026-08-${dayNum < 10 ? '0' + dayNum : dayNum}`;
              const dayPosts = filteredPosts.filter((p) => p.scheduledDate === dayString);
              const isToday = dayNum === 8;

              return (
                <div
                  key={dayNum}
                  className={`min-h-[110px] rounded-xl p-2 border flex flex-col justify-between transition-all ${
                    isToday
                      ? 'bg-cyan-50/40 border-cyan-300 shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-xs font-black rounded-md px-1.5 py-0.5 ${
                        isToday ? 'bg-cyan-600 text-white' : 'text-slate-700'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {dayPosts.length > 0 && (
                      <span className="text-[9px] font-extrabold text-cyan-800 font-mono">
                        {dayPosts.length} post{dayPosts.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1 overflow-y-auto max-h-[85px] scrollbar-none">
                    {dayPosts.map((post) => {
                      const Icon = channelIconMap[post.channel] || Linkedin;
                      const statusStyle = statusBadgeMap[post.status] || statusBadgeMap['SCHEDULED'];

                      return (
                        <div
                          key={post.id}
                          className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1 shadow-2xs group hover:bg-slate-100 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-900 truncate">
                              <Icon className="w-3 h-3 text-cyan-700 shrink-0" />
                              <span className="truncate">{post.channel}</span>
                            </span>
                            <span className="text-[9px] font-mono text-slate-500 font-semibold shrink-0">
                              {post.scheduledTime}
                            </span>
                          </div>

                          <p className="text-[10px] text-slate-700 font-medium line-clamp-1 leading-snug">
                            {post.title}
                          </p>

                          {post.bestTimeBadge && (
                            <span className="text-[8px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded px-1 block truncate">
                              {post.bestTimeBadge}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Stream List View */
        <div className="divide-y divide-slate-200">
          {filteredPosts.map((post) => {
            const Icon = channelIconMap[post.channel] || Linkedin;
            const statusStyle = statusBadgeMap[post.status] || statusBadgeMap['SCHEDULED'];

            return (
              <div key={post.id} className="p-4 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-extrabold text-slate-900">{post.channel}</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs font-bold text-cyan-800">{post.campaignName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                      {post.status.replace('_', ' ')}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900">{post.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                    {post.contentSnippet}
                  </p>
                </div>

                <div className="text-right space-y-1 shrink-0">
                  <div className="text-xs font-bold text-slate-900 font-mono">
                    {post.scheduledDate} at {post.scheduledTime}
                  </div>
                  {post.bestTimeBadge && (
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block">
                      {post.bestTimeBadge}
                    </span>
                  )}
                  <div className="text-[10px] text-slate-400 font-medium">Author: {post.author}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
