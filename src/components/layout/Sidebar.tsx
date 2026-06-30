"use client";

import React, { useState } from "react";
import { History, UploadCloud, Trash2, ChevronRight, Image as ImageIcon, Sparkles, Activity } from "lucide-react";
import { HistoryItem } from "@/types/vision";

interface SidebarProps {
  history: HistoryItem[];
  activeId: string | null;
  onSelectHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
  onUploadClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  history,
  activeId,
  onSelectHistory,
  onClearHistory,
  onUploadClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Sidebar Toggle backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static top-16 left-0 bottom-0 z-30 w-72 glass-panel border-r border-white/10 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top Upload Button */}
        <div className="p-4 border-b border-white/10">
          <button
            onClick={() => {
              onUploadClick();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-600 via-cyber-violet to-cyber-pink hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-brand-500/20 transition-all group active:scale-[0.98]"
          >
            <UploadCloud className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Upload & Analyze</span>
          </button>
        </div>

        {/* Navigation / History Header */}
        <div className="px-4 pt-4 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <History className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>Analysis History</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-white/10 text-white font-mono text-[10px]">
              {history.length}
            </span>
          </div>
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-slate-500 hover:text-rose-400 text-xs flex items-center gap-1 transition-colors"
              title="Clear all history"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
          {history.length === 0 ? (
            <div className="text-center py-10 px-4 text-slate-500 text-xs">
              <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-30 text-slate-400" />
              <p>No scans performed yet.</p>
              <p className="mt-1 text-[11px] text-slate-600">Uploaded images will be saved locally for quick viewing.</p>
            </div>
          ) : (
            history.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectHistory(item);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all ${
                    isActive
                      ? "bg-brand-600/20 border border-brand-500/40 text-white shadow-md shadow-brand-500/10"
                      : "hover:bg-white/5 text-slate-300 border border-transparent"
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-900 border border-white/10 flex-shrink-0 relative">
                    {/* eslint-disable-next-html-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.imageName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate text-slate-200">
                      {item.imageName}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {item.caption || `${item.labelsCount} Labels • ${item.objectsCount} Objects`}
                    </p>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? "text-brand-400" : "text-slate-600"}`} />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-white/10 text-[11px] text-slate-500 flex items-center justify-between bg-slate-950/40">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-emerald-400" />
            LocalStorage Synced
          </span>
          <span className="font-mono text-[10px]">v2.5</span>
        </div>
      </aside>
    </>
  );
};
