"use client";

import React from "react";
import { DetectedObject, DetectedLabel } from "@/types/vision";
import { Box, Tag, Target } from "lucide-react";

interface ObjectsAndLabelsSectionProps {
  objects?: DetectedObject[];
  labels?: DetectedLabel[];
}

export const ObjectsAndLabelsSection: React.FC<ObjectsAndLabelsSectionProps> = ({
  objects = [],
  labels = [],
}) => {
  return (
    <div className="space-y-6">
      {/* Detected Objects Card */}
      <div className="linear-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/15 text-blue-400 border border-blue-500/20 flex items-center justify-center">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Detected Objects ({objects.length})
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">Localized physical entities identified with bounding box poly</p>
            </div>
          </div>
        </div>

        {objects.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">No localized objects detected.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-80 overflow-y-auto pr-1">
            {objects.map((obj, idx) => {
              const pct = Math.round(obj.score * 100);
              return (
                <div key={idx} className="p-3.5 rounded-2xl bg-zinc-950/60 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-200">
                    <span className="flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 text-blue-400" />
                      {obj.name}
                    </span>
                    <span className="font-mono text-blue-400">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detected Labels Card */}
      <div className="linear-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-600/15 text-violet-400 border border-violet-500/20 flex items-center justify-center">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Semantic Labels ({labels.length})
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">Contextual concepts and visual categories</p>
            </div>
          </div>
        </div>

        {labels.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">No labels detected.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
            {labels.map((lbl, idx) => {
              const pct = Math.round(lbl.score * 100);
              return (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/60 border border-white/[0.06] text-xs">
                  <span className="font-medium text-zinc-200 truncate pr-2">{lbl.description}</span>
                  <span className="font-mono text-zinc-400 text-[11px] px-2 py-0.5 rounded bg-zinc-800 border border-white/[0.04]">
                    {pct}%
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
