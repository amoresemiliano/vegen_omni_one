import React from 'react';
import { CitationSource } from '../../mockData/aiVisibility';
import {
  Globe,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  Link,
  Sparkles,
  Info,
} from 'lucide-react';

interface CitationIntelligenceProps {
  sources: CitationSource[];
}

export const CitationIntelligence: React.FC<CitationIntelligenceProps> = ({ sources }) => {
  return (
    <div className="bg-[#0D1322] border border-[#1E2A45] rounded-2xl p-6 shadow-lg flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1E2A45]">
        <div>
          <div className="flex items-center gap-2">
            <Link className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Citation Intelligence</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Which sources shape AI visibility? Observed domain citations and potential authority signals
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-[#121A2D] px-3.5 py-2 rounded-xl border border-[#1E2A45] text-amber-300 font-medium">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Probabilistic Authority Signals</span>
        </div>
      </div>

      {/* Probabilistic Disclaimer Callout Banner */}
      <div className="p-3.5 bg-[#121A2E] rounded-xl border border-[#1E2B48] flex items-start gap-3 text-xs text-slate-300 leading-relaxed">
        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-white font-semibold">Observation Pattern:</strong> Vegen identified a strong correlation between competitor mentions and third-party authority across these sources. Strengthening presence in these external nodes is likely to elevate LLM entity recognition.
        </p>
      </div>

      {/* Sources Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#1E2A45] text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4">Observed Source Domain</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Authority Score</th>
              <th className="py-3 px-3">Citation Strength</th>
              <th className="py-3 px-3">Competitors Present</th>
              <th className="py-3 px-3 text-right">Nova Hábitat Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1A2640]">
            {sources.map((src) => (
              <tr key={src.id} className="hover:bg-[#121A2E] transition-colors">
                {/* Domain & URL */}
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <div className="font-bold text-xs text-white hover:text-cyan-300 transition-colors">
                        {src.domain}
                      </div>
                      <div className="text-[10px] text-slate-500 line-clamp-1">{src.urlExample}</div>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="py-4 px-3 whitespace-nowrap">
                  <span className="text-xs text-slate-300 font-medium">{src.category}</span>
                </td>

                {/* Authority Score */}
                <td className="py-4 px-3 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-[#0A0E1A] h-2 rounded-full overflow-hidden border border-[#1E2A45]">
                      <div
                        style={{ width: `${src.authorityScore}%` }}
                        className="h-full bg-cyan-400"
                      />
                    </div>
                    <span className="text-xs font-bold text-white">{src.authorityScore}</span>
                  </div>
                </td>

                {/* Citation Strength */}
                <td className="py-4 px-3 whitespace-nowrap">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      src.citationStrength === 'CRITICAL'
                        ? 'bg-rose-950 text-rose-300 border-rose-800'
                        : src.citationStrength === 'HIGH'
                        ? 'bg-amber-950 text-amber-300 border-amber-800'
                        : 'bg-blue-950 text-blue-300 border-blue-800'
                    }`}
                  >
                    {src.citationStrength}
                  </span>
                </td>

                {/* Competitors Present */}
                <td className="py-4 px-3">
                  <div className="flex flex-wrap gap-1 text-[11px]">
                    {src.competitorsPresent.map((c, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#162036] text-amber-300/90 border border-amber-500/20 font-medium"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Nova Status */}
                <td className="py-4 px-3 text-right whitespace-nowrap">
                  {src.novaStatus === 'Missing' ? (
                    <span className="px-2.5 py-1 rounded text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30 inline-flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Missing Citation
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 inline-flex items-center gap-1">
                      Weak Presence
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
