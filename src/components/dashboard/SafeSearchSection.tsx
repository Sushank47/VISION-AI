"use client";

import React from "react";
import { SafeSearchAnnotation } from "@/types/vision";
import { ShieldCheck, Lock } from "lucide-react";

interface SafeSearchSectionProps {
  safeSearch?: SafeSearchAnnotation;
}

export const SafeSearchSection: React.FC<SafeSearchSectionProps> = ({ safeSearch }) => {
  const getBadgeStyle = (level?: string) => {
    switch (level) {
      case "VERY_LIKELY":
      case "LIKELY":
        return { label: level.replace("_", " "), color: "bg-rose-500/20 text-rose-300 border-rose-500/30" };
      case "POSSIBLE":
        return { label: "POSSIBLE", color: "bg-amber-500/20 text-amber-300 border-amber-500/30" };
      case "UNLIKELY":
        return { label: "UNLIKELY", color: "bg-zinc-800 text-zinc-300 border-white/[0.06]" };
      default:
        return { label: "SAFE", color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25" };
    }
  };

  const categories = [
    { key: "adult", label: "Adult Content", val: safeSearch?.adult },
    { key: "violence", label: "Violence & Harm", val: safeSearch?.violence },
    { key: "medical", label: "Medical Graphics", val: safeSearch?.medical },
    { key: "spoof", label: "Spoof / Manipulated", val: safeSearch?.spoof },
    { key: "racy", label: "Racy Content", val: safeSearch?.racy },
    { key: "cyberCrime", label: "Cyber Crime & Threat", val: safeSearch?.cyberCrime || "VERY_UNLIKELY" },
  ];

  return (
    <div className="linear-card p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/15 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              SafeSearch & Cyber Security Moderation
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">Content safety evaluation across 6 security risk dimensions</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {categories.map((cat) => {
          const badge = getBadgeStyle(cat.val);
          return (
            <div key={cat.key} className="p-3.5 rounded-2xl bg-zinc-950/60 flex flex-col items-center text-center space-y-2 border border-white/[0.06]">
              <span className="text-xs font-medium text-zinc-300">{cat.label}</span>
              <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${badge.color}`}>
                {badge.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
