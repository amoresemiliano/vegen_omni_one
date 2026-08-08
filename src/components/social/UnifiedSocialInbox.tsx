import React, { useState } from 'react';
import { SocialMessage } from '../../mockData/socialCommand';
import {
  Linkedin,
  Instagram,
  Twitter,
  Star,
  Youtube,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Send,
  Clock,
  Filter,
  Search,
  ThumbsUp,
  AlertCircle
} from 'lucide-react';

interface UnifiedSocialInboxProps {
  messages: SocialMessage[];
  onReplySent: (messageId: string, replyText: string) => void;
}

const channelIconMap: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  Instagram: Instagram,
  'X (Twitter)': Twitter,
  'Google Reviews': Star,
  YouTube: Youtube,
};

const channelBadgeColorMap: Record<string, string> = {
  LinkedIn: 'bg-sky-50 text-sky-800 border-sky-200',
  Instagram: 'bg-pink-50 text-pink-800 border-pink-200',
  'X (Twitter)': 'bg-slate-100 text-slate-800 border-slate-200',
  'Google Reviews': 'bg-amber-50 text-amber-800 border-amber-200',
  YouTube: 'bg-rose-50 text-rose-800 border-rose-200',
};

export const UnifiedSocialInbox: React.FC<UnifiedSocialInboxProps> = ({
  messages,
  onReplySent,
}) => {
  const [selectedChannelFilter, setSelectedChannelFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [activeMessageId, setActiveMessageId] = useState<string>(messages[0]?.id || '');
  const [customReplyText, setCustomReplyText] = useState<string>('');
  const [sendingId, setSendingId] = useState<string | null>(null);

  const filteredMessages = messages.filter((m) => {
    const channelMatch = selectedChannelFilter === 'All' || m.channel === selectedChannelFilter;
    const statusMatch = selectedStatusFilter === 'All' || m.status === selectedStatusFilter;
    return channelMatch && statusMatch;
  });

  const activeMessage = messages.find((m) => m.id === activeMessageId) || filteredMessages[0] || null;

  const handleSendReply = (msgId: string, textToSend: string) => {
    setSendingId(msgId);
    setTimeout(() => {
      onReplySent(msgId, textToSend);
      setSendingId(null);
      setCustomReplyText('');
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden flex flex-col lg:flex-row min-h-[620px]">
      {/* Left List Pane (Messages Inbox) */}
      <div className="w-full lg:w-5/12 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col bg-slate-50/50">
        {/* List Header & Filters */}
        <div className="p-4 border-b border-slate-200 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-700" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                UNIFIED SOCIAL INBOX
              </h3>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
              {messages.filter((m) => m.status === 'UNREAD').length} Unread
            </span>
          </div>

          {/* Channel Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
            {['All', 'LinkedIn', 'Instagram', 'X (Twitter)', 'Google Reviews'].map((ch) => (
              <button
                key={ch}
                onClick={() => setSelectedChannelFilter(ch)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedChannelFilter === ch
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Message Cards Scroll Area */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-200">
          {filteredMessages.map((msg) => {
            const Icon = channelIconMap[msg.channel] || MessageSquare;
            const channelBadgeClass = channelBadgeColorMap[msg.channel] || 'bg-slate-100 text-slate-800 border-slate-200';
            const isSelected = activeMessage?.id === msg.id;

            return (
              <div
                key={msg.id}
                onClick={() => {
                  setActiveMessageId(msg.id);
                  setCustomReplyText('');
                }}
                className={`p-4 transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-cyan-50/70 border-l-4 border-l-cyan-600'
                    : 'hover:bg-slate-100/60 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${channelBadgeClass}`}>
                      <Icon className="w-3 h-3" />
                      <span>{msg.channel}</span>
                    </span>
                    <span className="text-[11px] font-bold text-slate-900 truncate">
                      {msg.author}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium shrink-0">
                    {msg.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-2 font-medium">
                  {msg.content}
                </p>

                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400 font-medium">
                    Signal: <strong className="text-slate-700">{msg.engagement}</strong>
                  </span>

                  {msg.status === 'RESOLVED' ? (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Replied</span>
                    </span>
                  ) : (
                    <span className="text-amber-700 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                      Action Needed
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Detail & AI Reply Pane */}
      {activeMessage ? (
        <div className="w-full lg:w-7/12 p-6 flex flex-col justify-between bg-white">
          <div className="space-y-6">
            {/* Header / Author Details */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Received on {activeMessage.channel}
                  </span>
                  <span className="text-xs text-slate-300">•</span>
                  <span className="text-xs text-slate-500">{activeMessage.timestamp}</span>
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  {activeMessage.author}
                </h3>
                <span className="text-xs font-mono text-cyan-800 font-semibold block">
                  {activeMessage.authorHandle}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Potential Audience Reach
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-extrabold text-slate-800 inline-block shadow-2xs">
                  {activeMessage.reach}
                </span>
              </div>
            </div>

            {/* Original Message Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Original Incoming Message
              </span>
              <p className="text-sm text-slate-800 leading-relaxed font-medium">
                "{activeMessage.content}"
              </p>
            </div>

            {/* Vegen AI Suggested Response */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-cyan-800">
                  <Sparkles className="w-4 h-4 text-cyan-600" />
                  <span>VEGEN AI SUGGESTED RESPONSE</span>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Brand Safety Approved
                </span>
              </div>

              <div className="bg-cyan-50/60 rounded-xl p-4 border border-cyan-200 space-y-3">
                <p className="text-xs text-slate-800 leading-relaxed font-semibold">
                  {customReplyText || activeMessage.suggestedReply}
                </p>

                <div className="pt-2 border-t border-cyan-200/80 flex items-center justify-between text-[11px] text-slate-600">
                  <span>Tone: Executive, Courteous & Actionable</span>
                  <button
                    onClick={() => setCustomReplyText(activeMessage.suggestedReply)}
                    className="text-cyan-800 hover:text-cyan-950 font-bold underline cursor-pointer"
                  >
                    Edit Draft
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Edit Textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600">
                Customize Reply Before Sending (Optional)
              </label>
              <textarea
                value={customReplyText}
                onChange={(e) => setCustomReplyText(e.target.value)}
                placeholder="Click 'Edit Draft' above or type custom additions here..."
                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-cyan-500 h-20 resize-none font-medium"
              />
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4 mt-6">
            <div className="text-xs text-slate-500 font-medium">
              Action will post directly to <strong className="text-slate-800">{activeMessage.channel}</strong> API.
            </div>

            <button
              onClick={() => handleSendReply(activeMessage.id, customReplyText || activeMessage.suggestedReply)}
              disabled={sendingId === activeMessage.id || activeMessage.status === 'RESOLVED'}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                activeMessage.status === 'RESOLVED'
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs'
              }`}
            >
              {sendingId === activeMessage.id ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" />
                  <span>Publishing Reply...</span>
                </>
              ) : activeMessage.status === 'RESOLVED' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Reply Published ✓</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Approve & Publish Reply</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full lg:w-7/12 p-12 flex items-center justify-center text-slate-400 text-xs font-medium">
          Select a social message from the inbox to review AI responses.
        </div>
      )}
    </div>
  );
};
