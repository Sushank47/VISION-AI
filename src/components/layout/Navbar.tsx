"use client";

import React from "react";
import { Search, Bell, Github, Moon, Cpu, Sparkles, Command } from "lucide-react";

interface NavbarProps {
  isMockMode?: boolean;
  onSearchClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isMockMode = false, onSearchClick }) => {
  return (
    <header className="sticky top-0 z-50 h-[72px] w-full bg-[#09090B]/80 backdrop-blur-md border-b border-white/[0.08] px-6 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-violet-600 p-[1px] flex items-center justify-center shadow-md shadow-blue-600/20">
          <div className="w-full h-full bg-[#09090B] rounded-[11px] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-base tracking-tight text-white">Vision Studio</span>
          <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-400 border border-white/[0.08]">
            v2.5 PRO
          </span>
        </div>
      </div>

      {/* Middle: Search Bar */}
      <div className="hidden md:flex items-center w-full max-w-md px-3.5 py-2 rounded-xl bg-zinc-900/80 border border-white/[0.08] text-sm text-zinc-400 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/20 transition-all">
        <Search className="w-4 h-4 text-zinc-500 mr-2.5 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search features, docs, or models..."
          className="bg-transparent text-xs text-white placeholder-zinc-500 w-full focus:outline-none"
        />
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400 border border-white/[0.06]">
          <Command className="w-3 h-3" /> K
        </div>
      </div>

      {/* Right: Status & User Actions */}
      <div className="flex items-center gap-3">
        {/* API Status Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/[0.08] text-xs">
          <Cpu className="w-3.5 h-3.5 text-blue-400" />
          {isMockMode ? (
            <span className="flex items-center gap-1.5 text-amber-400 font-medium text-[12px]">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" /> Simulation
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium text-[12px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Live API
            </span>
          )}
        </div>

        <div className="h-4 w-[1px] bg-white/[0.08] hidden sm:block" />

        {/* Action Icons */}
        <button className="p-2 rounded-xl hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors">
          <Moon className="w-4 h-4" />
        </button>

        <button className="p-2 rounded-xl hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500" />
        </button>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-xl hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors"
        >
          <Github className="w-4 h-4" />
        </a>

        {/* User Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 p-[1px] cursor-pointer">
          <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-xs font-bold text-white">
            SK
          </div>
        </div>
      </div>
    </header>
  );
};
