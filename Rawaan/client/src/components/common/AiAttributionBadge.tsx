import React, { useState } from 'react';
import { ShieldCheck, Sparkles, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

interface AiAttributionProps {
  attribution?: {
    engine: 'gemini-vertex' | 'deterministic-fallback';
    model: string;
    liveIntegration: boolean;
    credentialsDetected: boolean;
    statusMessage: string;
  };
  toolActivitySummary?: string[];
  compact?: boolean;
}

export const AiAttributionBadge: React.FC<AiAttributionProps> = ({
  attribution,
  toolActivitySummary = [],
  compact = false
}) => {
  const [expanded, setExpanded] = useState(false);

  if (!attribution) return null;

  const isLiveGemini = attribution.engine === 'gemini-vertex' && attribution.liveIntegration;

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-white shadow-xs">
        {isLiveGemini ? (
          <>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span className="text-emerald-900 font-medium">Gemini 2.5 Flash (Vertex AI)</span>
          </>
        ) : (
          <>
            <ShieldCheck className="w-3.5 h-3.5 text-[#B45309]" />
            <span className="text-stone-800 font-medium">Deterministic Constraint Authority</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E7DECE] bg-[#FBF8F3] p-4 text-xs space-y-2.5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isLiveGemini ? (
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          ) : (
            <div className="w-7 h-7 rounded-lg bg-[#FEF3C7] text-[#92400E] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-900 text-sm">
                {isLiveGemini
                  ? 'Gemini 2.5 Flash • Live Google Cloud Vertex AI'
                  : 'Rawaan Deterministic Planning & Validation Authority'}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  isLiveGemini
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                }`}
              >
                {isLiveGemini ? 'Live AI Mode' : 'Verified Deterministic Math'}
              </span>
            </div>
            <p className="text-stone-600 text-[11px] mt-0.5">
              {attribution.statusMessage}
            </p>
          </div>
        </div>

        {toolActivitySummary.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors"
          >
            <span>{toolActivitySummary.length} Tool Executions</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {expanded && toolActivitySummary.length > 0 && (
        <div className="pt-2 border-t border-stone-200 space-y-1.5 animate-fadeIn">
          <p className="text-[11px] font-semibold text-stone-700">Audit Trail & Grounding Operations:</p>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            {toolActivitySummary.map((tool, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[11px] text-stone-600 font-mono bg-white p-1.5 rounded border border-stone-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="break-all">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
