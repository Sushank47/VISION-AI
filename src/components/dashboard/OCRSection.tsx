"use client";

import React, { useState } from "react";
import { FullTextAnnotation } from "@/types/vision";
import { FileText, Copy, Check, Download, AlignLeft, Code2 } from "lucide-react";

interface OCRSectionProps {
  fullTextAnnotation?: FullTextAnnotation;
}

export const OCRSection: React.FC<OCRSectionProps> = ({ fullTextAnnotation }) => {
  const [copied, setCopied] = useState(false);
  const text = fullTextAnnotation?.text || "";
  const lines = text ? text.split("\n") : [];

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `extracted_ocr_text_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="linear-card p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/15 text-blue-400 border border-blue-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">Optical Character Recognition (OCR)</h3>
              {text && (
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[11px] font-semibold border border-blue-500/20">
                  {lines.length} Lines Detected
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">Extracted readable text from image document</p>
          </div>
        </div>

        {text && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs font-semibold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy Text"}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md shadow-blue-600/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .TXT</span>
            </button>
          </div>
        )}
      </div>

      {/* VS Code Editor View */}
      {!text ? (
        <div className="text-center py-10 text-zinc-500 text-xs bg-zinc-950/60 rounded-2xl border border-white/[0.06]">
          <AlignLeft className="w-8 h-8 mx-auto mb-2 opacity-30 text-zinc-400" />
          No readable text detected in this image.
        </div>
      ) : (
        <div className="vscode-editor rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0c0d12]">
          {/* Top VS Code Editor Tab Bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#14151f] border-b border-white/[0.08] text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-blue-400" />
              <span className="text-zinc-200 font-medium">extracted_document.txt</span>
            </div>
            <span className="text-[11px] text-zinc-500">UTF-8</span>
          </div>

          {/* Code Editor Body with Line Numbers */}
          <div className="p-4 overflow-x-auto max-h-80 font-mono text-xs text-zinc-200 leading-relaxed select-text">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="w-10 text-right pr-4 text-zinc-600 select-none font-mono text-[11px] align-top">
                      {idx + 1}
                    </td>
                    <td className="whitespace-pre-wrap font-mono text-zinc-200 align-top">
                      {line || " "}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
