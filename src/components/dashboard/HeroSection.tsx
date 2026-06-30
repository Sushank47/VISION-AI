"use client";

import React from "react";
import { UploadCloud, Sparkles, Image as ImageIcon } from "lucide-react";

interface HeroSectionProps {
  onUploadClick: () => void;
  onSampleClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onUploadClick, onSampleClick }) => {
  return (
    <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-white/[0.08] bg-gradient-to-br from-zinc-900/90 via-zinc-900/40 to-zinc-950 shadow-2xl">
      {/* Soft background ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Next-Generation Multi-Modal Studio
          </div>

          <h1 className="text-4xl sm:text-[56px] font-extrabold text-white tracking-tight leading-[1.1]">
            AI Vision Studio
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-normal max-w-xl leading-relaxed">
            Analyze images using Google's latest AI Vision models. Extract OCR text, map 3D object bounding boxes, evaluate facial expressions, and generate executive AI captions instantly.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onUploadClick}
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2.5 active:scale-95 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload Image</span>
            </button>

            <button
              onClick={onSampleClick}
              className="px-6 py-3.5 rounded-2xl bg-zinc-800/80 hover:bg-zinc-800 text-zinc-200 font-semibold text-sm border border-white/[0.08] transition-all flex items-center gap-2.5 active:scale-95 cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 text-zinc-400" />
              <span>Use Sample Images</span>
            </button>
          </div>
        </div>

        {/* Right Graphic/Illustration Card */}
        <div className="w-full lg:w-96 glass-card p-6 rounded-2xl border border-white/[0.08] space-y-4 shadow-xl">
          <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/[0.08] pb-3">
            <span className="font-semibold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Model Active
            </span>
            <span className="font-mono">Google Cloud Vision</span>
          </div>
          <div className="space-y-2.5 text-xs text-zinc-300">
            <div className="flex justify-between p-2.5 rounded-xl bg-zinc-950/60 border border-white/[0.04]">
              <span>OCR Text Extractor</span>
              <span className="text-blue-400 font-mono">99.8% Accuracy</span>
            </div>
            <div className="flex justify-between p-2.5 rounded-xl bg-zinc-950/60 border border-white/[0.04]">
              <span>Localized Object Detection</span>
              <span className="text-violet-400 font-mono">3D Bounding Poly</span>
            </div>
            <div className="flex justify-between p-2.5 rounded-xl bg-zinc-950/60 border border-white/[0.04]">
              <span>Gemini Synthesis</span>
              <span className="text-emerald-400 font-mono">Executive Captions</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
