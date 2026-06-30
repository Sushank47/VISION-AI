"use client";

import React, { useState, useRef, useEffect } from "react";
import { UploadCloud, FileWarning, Sparkles, Check, ArrowRight } from "lucide-react";

interface ImageUploaderProps {
  onAnalyze: (fileData: { base64: string; name: string; size: number; type: string }) => void;
  isLoading: boolean;
}

const SAMPLE_IMAGES = [
  {
    name: "golden_retriever.jpg",
    label: "Golden Companion",
    category: "Pet / Animal",
    url: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "paris_city_skyline.jpg",
    label: "Paris Landmark",
    category: "City / Architecture",
    url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "ocr_code_document.png",
    label: "Tech Document",
    category: "OCR / Code Text",
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "portrait_smile.jpg",
    label: "Happy Portrait",
    category: "Face / Emotions",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
  }
];

const FUNNY_LOADING_MESSAGES = [
  "Detecting faces and emotional expressions...",
  "Reading fine optical text and code snippets...",
  "Recognizing world-class brands and logos...",
  "Finding famous landmarks & geographical points...",
  "Synthesizing Gemini executive captions..."
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onAnalyze, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setLoadingMsgIdx((prev) => (prev + 1) % FUNNY_LOADING_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isLoading]);

  const processFile = (file: File) => {
    setError(null);
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Unsupported file format. Please upload JPG, PNG, or WEBP.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10MB limit. Please upload a smaller image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        onAnalyze({
          base64: reader.result as string,
          name: file.name,
          size: file.size,
          type: file.type
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleSampleClick = async (sample: typeof SAMPLE_IMAGES[0]) => {
    try {
      setError(null);
      const res = await fetch(sample.url);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        onAnalyze({
          base64: reader.result as string,
          name: sample.name,
          size: blob.size || 524288,
          type: "image/jpeg"
        });
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      setError("Failed to load sample image. Please upload your own image.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Upload Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative rounded-3xl p-10 sm:p-14 text-center overflow-hidden transition-all duration-300 border-2 border-dashed ${
          isDragging
            ? "border-blue-500 bg-blue-500/10 scale-[1.01] shadow-glow-primary"
            : "border-white/[0.12] hover:border-blue-500/50 bg-zinc-900/50 hover:bg-zinc-900/80"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])}
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="hidden"
        />

        <div className="relative z-10 flex flex-col items-center justify-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-white/[0.1] flex items-center justify-center shadow-xl">
            <UploadCloud className="w-8 h-8 text-blue-500" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Drag & Drop your image here
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto font-normal">
              Supported Formats: <strong className="text-zinc-200">JPG, PNG, WEBP</strong> • Maximum Size: <strong className="text-zinc-200">10 MB</strong>
            </p>
          </div>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/20 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            Browse Computer Files
          </button>

          {error && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs mt-2">
              <FileWarning className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Skeleton Loading Overlay with Shimmer & Statuses */}
        {isLoading && (
          <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-md z-20 flex flex-col items-center justify-center p-6 space-y-5">
            <div className="w-12 h-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin" />
            <div className="text-center space-y-2 max-w-md">
              <p className="text-base font-bold text-white flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
                Processing Multi-Modal AI Analysis
              </p>
              <p className="text-xs font-mono text-blue-400 transition-all duration-300 h-6">
                {FUNNY_LOADING_MESSAGES[loadingMsgIdx]}
              </p>
            </div>
            <div className="w-72 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-blue-600 via-violet-600 to-blue-600 animate-shimmer" />
            </div>
          </div>
        )}
      </div>

      {/* Sample Image Launcher Section */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 px-1">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Or test instantly with sample datasets:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {SAMPLE_IMAGES.map((sample, i) => (
            <button
              key={i}
              onClick={() => handleSampleClick(sample)}
              disabled={isLoading}
              className="linear-card p-3 rounded-2xl text-left flex items-center gap-3 group hover:border-blue-500/40 active:scale-95 transition-all cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0 relative border border-white/[0.08]">
                {/* eslint-disable-next-html-img-element */}
                <img
                  src={sample.url}
                  alt={sample.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-zinc-200 truncate group-hover:text-blue-400 transition-colors">
                  {sample.label}
                </p>
                <p className="text-[11px] text-zinc-500 truncate">{sample.category}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
