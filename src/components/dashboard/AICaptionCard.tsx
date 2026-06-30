"use client";

import React, { useState } from "react";
import { GeminiAnalysis } from "@/types/vision";
import { Sparkles, Copy, Check, Tag, Eye, MessageSquareText } from "lucide-react";

interface AICaptionCardProps {
  ai: GeminiAnalysis;
}

export const AICaptionCard: React.FC<AICaptionCardProps> = ({ ai }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ai.caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="linear-card p-6 space-y-5">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/15 text-blue-400 border border-blue-500/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">Image Caption & AI Insights</h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-semibold border border-emerald-500/20">
                {Math.round((ai.confidence || 0.96) * 100)}% Confidence
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">Gemini Multi-Modal Natural Language Synthesis</p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs font-semibold transition-all cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy Caption"}</span>
        </button>
      </div>

      {/* Main Caption Box */}
      <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/[0.08] space-y-1.5">
        <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
          <MessageSquareText className="w-3.5 h-3.5" /> Natural Description
        </p>
        <p className="text-base text-white font-medium leading-relaxed">
          &ldquo;{ai.caption}&rdquo;
        </p>
      </div>

      {/* Executive Insights & Alt Text Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/[0.06] space-y-1.5">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Executive Summary</p>
          <p className="text-xs text-zinc-300 leading-normal">{ai.summary}</p>
        </div>

        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/[0.06] space-y-1.5">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-blue-400" /> Accessibility Alt Text
          </p>
          <p className="text-xs text-zinc-300 font-mono bg-zinc-950/80 p-2.5 rounded-xl border border-white/[0.06]">
            {ai.altText}
          </p>
        </div>
      </div>

      {/* Tags Cloud */}
      {ai.tags && ai.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Tag className="w-3.5 h-3.5 text-zinc-500" />
          {ai.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-lg bg-white/[0.04] text-zinc-300 text-xs border border-white/[0.08] font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
