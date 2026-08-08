import React, { useState } from 'react';
import { Send, Sparkles, Bot, Zap, ArrowRight, CornerDownLeft, CheckCircle2 } from 'lucide-react';

interface ConversationalInputProps {
  onBuildPlanFromObjective: (objectiveText: string) => void;
}

interface SimulatedMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  objectiveBreakdown?: {
    priorities: string[];
    suggestedPlanTitle: string;
  };
}

export const ConversationalInput: React.FC<ConversationalInputProps> = ({
  onBuildPlanFromObjective,
}) => {
  const [inputText, setInputText] = useState('');
  const [chatHistory, setChatHistory] = useState<SimulatedMessage[]>([]);

  const presets = [
    'How can we improve AI visibility?',
    'What should I prioritize this week?',
    'Why did our Search Visibility fall?',
    'Create a plan to increase qualified leads.',
    'Show me what competitors are doing better.',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: SimulatedMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setInputText('');

    // Generate simulated response based on query
    setTimeout(() => {
      let agentReply: SimulatedMessage;

      if (query.toLowerCase().includes('lead') || query.toLowerCase().includes('increase')) {
        agentReply = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: 'To pursue this objective ("Improve qualified lead generation in Madrid"), I would prioritize:',
          objectiveBreakdown: {
            priorities: [
              '1. AI Recommendation Visibility (Capture Passivhaus buyer queries)',
              '2. Search Visibility (Optimize penthouse landing page snippet markup)',
              '3. Local Google Business Optimization (Convert Salamanca showroom reviews)',
              '4. High-performing LinkedIn Content Repurposing',
              '5. Review Response Velocity & Reputation Reinforcement',
            ],
            suggestedPlanTitle: 'Madrid Qualified Lead Acquisition Plan',
          },
        };
      } else if (query.toLowerCase().includes('ai') || query.toLowerCase().includes('visibility')) {
        agentReply = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: 'To elevate Nova Hábitat’s AI Visibility (currently 42 score / 18% SOV), I recommend:',
          objectiveBreakdown: {
            priorities: [
              '1. Build Passivhaus Authority Hub with schema.org JSON-LD entity markup',
              '2. Submit corporate sustainability profiles to passivhaus.es directory',
              '3. Expand 15 structured Q&A accordions on energy certificates',
            ],
            suggestedPlanTitle: 'Passivhaus AI Authority Plan',
          },
        };
      } else {
        agentReply = {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: `Analyzed objective: "${query}". Based on 1,248 signals collected across 42 channels, here is the prioritized action path:`,
          objectiveBreakdown: {
            priorities: [
              '1. Resolve Local Channel Discrepancies (Sync Apple Maps & Bing Places)',
              '2. Execute Passivhaus AI Authority Plan (+8 pts potential visibility)',
              '3. Convert Pending Google Lead Reviews (2 active inquiries)',
            ],
            suggestedPlanTitle: 'Integrated Digital Strategy Plan',
          },
        };
      }

      setChatHistory((prev) => [...prev, agentReply]);
    }, 600);
  };

  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1E2A45]">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-bold text-white tracking-tight">STRATEGIC OBJECTIVE INTERACTION</h2>
        </div>
        <span className="text-[10px] text-slate-400 font-semibold bg-[#121A2D] px-2.5 py-1 rounded border border-[#1E2A45]">
          Executive Agent Terminal
        </span>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        {presets.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="text-xs bg-[#121A2D] hover:bg-[#18233C] text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-[#1E2A45] transition-colors font-medium flex items-center gap-1.5"
          >
            <Zap className="w-3 h-3 text-cyan-400 shrink-0" />
            <span>“{p}”</span>
          </button>
        ))}
      </div>

      {/* Chat History Output */}
      {chatHistory.length > 0 && (
        <div className="space-y-3 pt-2 max-h-80 overflow-y-auto">
          {chatHistory.map((msg) => (
            <div
              key={msg.id}
              className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200 ml-8'
                  : 'bg-[#121A2D] border-[#1E2A45] text-slate-200 mr-8'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-[11px]">
                <span className={msg.sender === 'user' ? 'text-cyan-400' : 'text-amber-300'}>
                  {msg.sender === 'user' ? 'User Objective' : 'Vegen Agent Response'}
                </span>
              </div>
              <p>{msg.text}</p>

              {msg.objectiveBreakdown && (
                <div className="pt-2 border-t border-[#1E2A45] space-y-3">
                  <ul className="space-y-1.5 font-medium text-slate-300">
                    {msg.objectiveBreakdown.priorities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() =>
                      onBuildPlanFromObjective(msg.objectiveBreakdown!.suggestedPlanTitle)
                    }
                    className="py-2 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 hover:from-amber-400 hover:to-orange-400 transition-all"
                  >
                    <span>BUILD PLAN</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Input Box */}
      <div className="relative flex items-center">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask Vegen or give it an objective (e.g. 'Improve qualified lead generation in Madrid')..."
          className="w-full bg-[#121A2D] border border-[#1E2A45] focus:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors pr-12"
        />

        <button
          onClick={() => handleSend()}
          className="absolute right-2 p-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
