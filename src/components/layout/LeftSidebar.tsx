"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Sparkles,
  History,
  Bookmark,
  DownloadCloud,
  Settings,
  FileText,
  Trash2,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { HistoryItem } from "@/types/vision";

interface LeftSidebarProps {
  history: HistoryItem[];
  activeId: string | null;
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
  onUploadClick: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  history,
  activeId,
  onSelectHistory,
  onClearHistory,
  onUploadClick,
}) => {
  const [activeNav, setActiveNav] = useState("analyze");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "analyze", label: "Analyze Image", icon: Sparkles },
    { id: "history", label: "Analysis History", icon: History, count: history.length },
    { id: "saved", label: "Saved Results", icon: Bookmark },
    { id: "downloads", label: "Downloads", icon: DownloadCloud },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "docs", label: "Documentation", icon: FileText },
  ];

  return (
    <>
      {/* Mobile Toggle Trigger */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/30"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
        />
      )}

      <aside
        className={`fixed lg:static top-[72px] left-0 bottom-0 z-40 w-[280px] bg-[#09090B] border-r border-white/[0.08] flex flex-col transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Navigation Section */}
        <div className="p-4 space-y-1 border-b border-white/[0.08]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === "analyze") onUploadClick();
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isSelected ? "text-blue-400" : "text-zinc-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                  <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-[10px] font-mono text-zinc-300">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Recent Scans / History Section */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Recent Scans
            </span>
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-zinc-500 hover:text-rose-400 text-[11px] flex items-center gap-1 transition-colors"
                title="Clear history"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="text-center py-8 px-3 text-zinc-500 text-xs rounded-xl border border-dashed border-white/[0.06]">
              No recent scans yet.
            </div>
          ) : (
            history.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectHistory(item);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all ${
                    isActive
                      ? "bg-blue-600/10 border border-blue-500/30 text-white"
                      : "hover:bg-white/[0.04] text-zinc-300 border border-transparent"
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg overflow-hidden bg-zinc-900 border border-white/[0.08] flex-shrink-0 relative">
                    {/* eslint-disable-next-html-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.imageName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate text-zinc-200">
                      {item.imageName}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                      {item.labelsCount} Labels • {item.objectsCount} Objects
                    </p>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-blue-400" : "text-zinc-600"}`} />
                </button>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
};
