"use client";

import React, { useState } from "react";
import { DetectedObject, DetectedFace } from "@/types/vision";
import { Layers, Box, Smile, Maximize2, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface ImagePreviewOverlayProps {
  imageUrl: string;
  objects?: DetectedObject[];
  faces?: DetectedFace[];
}

export const ImagePreviewOverlay: React.FC<ImagePreviewOverlayProps> = ({
  imageUrl,
  objects = [],
  faces = [],
}) => {
  const [showObjects, setShowObjects] = useState(true);
  const [showFaces, setShowFaces] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  return (
    <div className="glass-panel rounded-3xl p-5 space-y-4 shadow-2xl relative">
      {/* Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-cyber-cyan/20 text-cyber-cyan flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Interactive Image & Bounding Overlay
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {objects.length > 0 && (
            <button
              onClick={() => setShowObjects(!showObjects)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                showObjects
                  ? "bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan shadow-sm"
                  : "bg-slate-900/60 border border-white/10 text-slate-400 opacity-60"
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>Objects ({objects.length})</span>
            </button>
          )}

          {faces.length > 0 && (
            <button
              onClick={() => setShowFaces(!showFaces)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                showFaces
                  ? "bg-cyber-pink/20 border border-cyber-pink/40 text-cyber-pink shadow-sm"
                  : "bg-slate-900/60 border border-white/10 text-slate-400 opacity-60"
              }`}
            >
              <Smile className="w-3.5 h-3.5" />
              <span>Faces ({faces.length})</span>
            </button>
          )}

          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setZoom(Math.min(zoom + 0.25, 2.5))}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(Math.max(zoom - 0.25, 0.75))}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            {zoom !== 1 && (
              <button
                onClick={() => setZoom(1)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                title="Reset Zoom"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Image Container */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-950/90 border border-white/10 flex items-center justify-center min-h-[350px] max-h-[550px] group select-none">
        <div
          className="relative transition-transform duration-200 flex items-center justify-center max-h-[550px] w-full"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* eslint-disable-next-html-img-element */}
          <img
            src={imageUrl}
            alt="Analyzed preview"
            className="max-h-[550px] w-auto max-w-full object-contain mx-auto"
          />

          {/* Object Bounding Boxes */}
          {showObjects &&
            objects.map((obj, i) => {
              const vertices = obj.boundingPoly?.normalizedVertices;
              if (!vertices || vertices.length < 2) return null;

              const minX = Math.min(...vertices.map((v) => v.x ?? 0));
              const maxX = Math.max(...vertices.map((v) => v.x ?? 0));
              const minY = Math.min(...vertices.map((v) => v.y ?? 0));
              const maxY = Math.max(...vertices.map((v) => v.y ?? 0));

              const left = `${minX * 100}%`;
              const top = `${minY * 100}%`;
              const width = `${(maxX - minX) * 100}%`;
              const height = `${(maxY - minY) * 100}%`;

              const key = `obj-${i}`;
              const isHovered = hoveredIndex === key;

              return (
                <div
                  key={key}
                  onMouseEnter={() => setHoveredIndex(key)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ left, top, width, height }}
                  className={`absolute border-2 transition-all cursor-pointer rounded-lg z-10 ${
                    isHovered
                      ? "border-cyber-cyan bg-cyber-cyan/25 shadow-xl shadow-cyber-cyan/40 scale-[1.01]"
                      : "border-cyber-cyan/80 bg-cyber-cyan/10 hover:border-cyber-cyan hover:bg-cyber-cyan/20"
                  }`}
                >
                  <span className="absolute -top-6 left-0 px-2 py-0.5 rounded bg-cyber-cyan text-slate-950 font-extrabold text-[10px] whitespace-nowrap shadow-lg tracking-wide">
                    {obj.name} ({Math.round(obj.score * 100)}%)
                  </span>
                </div>
              );
            })}

          {/* Face Bounding Boxes */}
          {showFaces &&
            faces.map((face, i) => {
              const vertices = face.boundingPoly?.normalizedVertices;
              if (!vertices || vertices.length < 2) return null;

              const minX = Math.min(...vertices.map((v) => v.x ?? 0));
              const maxX = Math.max(...vertices.map((v) => v.x ?? 0));
              const minY = Math.min(...vertices.map((v) => v.y ?? 0));
              const maxY = Math.max(...vertices.map((v) => v.y ?? 0));

              const left = `${minX * 100}%`;
              const top = `${minY * 100}%`;
              const width = `${(maxX - minX) * 100}%`;
              const height = `${(maxY - minY) * 100}%`;

              const key = `face-${i}`;
              const isHovered = hoveredIndex === key;

              return (
                <div
                  key={key}
                  onMouseEnter={() => setHoveredIndex(key)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ left, top, width, height }}
                  className={`absolute border-2 transition-all cursor-pointer rounded-full z-10 ${
                    isHovered
                      ? "border-cyber-pink bg-cyber-pink/25 shadow-xl shadow-cyber-pink/40 scale-[1.02]"
                      : "border-cyber-pink/80 bg-cyber-pink/10 hover:border-cyber-pink hover:bg-cyber-pink/20"
                  }`}
                >
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-cyber-pink text-white font-extrabold text-[10px] whitespace-nowrap shadow-lg tracking-wide">
                    Face #{i + 1} ({face.joyLikelihood === "VERY_LIKELY" ? "Joyful 😀" : "Detected 👤"})
                  </span>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
