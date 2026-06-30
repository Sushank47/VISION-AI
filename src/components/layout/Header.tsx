"use client";

import React from "react";
import { Sparkles, Eye, ShieldCheck, Cpu, Plus, Layers } from "lucide-react";

interface HeaderProps {
  isMockMode?: boolean;
  onNewScanClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isMockMode = false, onNewScanClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 lg:px-8 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-cyber-violet to-cyber-pink p-0.5 flex items-center justify-center shadow-lg shadow-brand-500/25">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Eye className="w-5 h-5 text-cyber-cyan animate-pulse-slow" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
              VISION<span className="text-brand-400">.AI</span>
            </h1>
            <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-brand-500/15 text-brand-300 border border-brand-500/30">
              PRO v2.5
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block font-medium">
            Google Cloud Vision & Gemini Multi-Modal Intelligence Studio
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Status indicator pill */}
        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-white/10 text-xs shadow-inner">
          <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
          <span className="text-slate-400">Engine:</span>
          {isMockMode ? (
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              Simulation Mode
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live AI Cloud API Active
            </span>
          )}
        </div>

        {onNewScanClick && (
          <button
            onClick={onNewScanClick}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 via-cyber-violet to-cyber-pink text-white text-xs font-bold shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Scan</span>
          </button>
        )}
      </div>
    </header>
  );
};
