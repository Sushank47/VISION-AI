"use client";

import React from "react";
import { DetectedFace } from "@/types/vision";
import { Smile, Frown, Flame, Zap, HardHat, UserCheck } from "lucide-react";

interface FacesAndEmotionsSectionProps {
  faces?: DetectedFace[];
}

export const FacesAndEmotionsSection: React.FC<FacesAndEmotionsSectionProps> = ({ faces = [] }) => {
  const formatLikelihood = (val?: string) => {
    switch (val) {
      case "VERY_LIKELY":
        return { label: "Very High", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
      case "LIKELY":
        return { label: "High", color: "text-emerald-300 bg-emerald-500/10 border-emerald-500/15" };
      case "POSSIBLE":
        return { label: "Moderate", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" };
      case "UNLIKELY":
        return { label: "Low", color: "text-zinc-400 bg-zinc-800/60 border-white/[0.04]" };
      default:
        return { label: "Very Low", color: "text-zinc-500 bg-zinc-900 border-white/[0.04]" };
    }
  };

  return (
    <div className="linear-card p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600/15 text-violet-400 border border-violet-500/20 flex items-center justify-center">
            <Smile className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              {faces.length === 0 ? "Detected Faces & Expression Metrics : no face has found" : "Detected Faces & Expression Metrics"}
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">Facial recognition, emotion attributes & headwear</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-semibold text-xs">
          <UserCheck className="w-3.5 h-3.5" />
          <span>{faces.length === 0 ? "No Face Identified" : `${faces.length} Face${faces.length === 1 ? "" : "s"} Identified`}</span>
        </div>
      </div>

      {faces.length === 0 ? (
        <div className="text-center py-8 text-zinc-500 text-xs bg-zinc-950/60 rounded-2xl border border-white/[0.06]">
          No face has found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faces.map((face, idx) => {
            const joy = formatLikelihood(face.joyLikelihood);
            const sorrow = formatLikelihood(face.sorrowLikelihood);
            const anger = formatLikelihood(face.angerLikelihood);
            const surprise = formatLikelihood(face.surpriseLikelihood);
            const headwear = formatLikelihood(face.headwearLikelihood);

            return (
              <div key={idx} className="p-4 rounded-2xl bg-zinc-950/60 border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                  <span className="font-bold text-xs text-white">Subject Face #{idx + 1}</span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Confidence: {Math.round((face.detectionConfidence || 0.95) * 100)}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-white/[0.04]">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Smile className="w-3.5 h-3.5 text-amber-400" /> Joy
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${joy.color}`}>
                      {joy.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-white/[0.04]">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Frown className="w-3.5 h-3.5 text-blue-400" /> Sorrow
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${sorrow.color}`}>
                      {sorrow.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-white/[0.04]">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Flame className="w-3.5 h-3.5 text-rose-400" /> Anger
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${anger.color}`}>
                      {anger.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900 border border-white/[0.04]">
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Zap className="w-3.5 h-3.5 text-purple-400" /> Surprise
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${surprise.color}`}>
                      {surprise.label}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <HardHat className="w-3.5 h-3.5 text-zinc-500" /> Headwear Present
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${headwear.color}`}>
                    {headwear.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
