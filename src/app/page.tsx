"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { ImagePreviewOverlay } from "@/components/dashboard/ImagePreviewOverlay";
import { AICaptionCard } from "@/components/dashboard/AICaptionCard";
import { OCRSection } from "@/components/dashboard/OCRSection";
import { ObjectsAndLabelsSection } from "@/components/dashboard/ObjectsAndLabelsSection";
import { FacesAndEmotionsSection } from "@/components/dashboard/FacesAndEmotionsSection";
import { LogosLandmarksColorsSection } from "@/components/dashboard/LogosLandmarksColorsSection";
import { SafeSearchSection } from "@/components/dashboard/SafeSearchSection";
import { JSONViewer } from "@/components/dashboard/JSONViewer";
import { AnalysisResult, HistoryItem } from "@/types/vision";
import { RefreshCw, ArrowLeft, FileImage, Calendar, HardDrive, Maximize2 } from "lucide-react";

export default function Home() {
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("vision_ai_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
    }
  }, []);

  const saveHistoryItem = (result: AnalysisResult) => {
    const newItem: HistoryItem = {
      id: result.id,
      imageUrl: result.imageUrl,
      imageName: result.imageMeta.name,
      uploadTime: result.imageMeta.uploadTime,
      caption: result.ai.caption,
      labelsCount: result.vision.labelAnnotations?.length || 0,
      objectsCount: result.vision.localizedObjectAnnotations?.length || 0,
      textSnippet: result.vision.fullTextAnnotation?.text || "",
      result: result
    };

    setHistory((prev) => {
      const filtered = prev.filter((h) => h.id !== result.id);
      const updated = [newItem, ...filtered].slice(0, 20);
      try {
        localStorage.setItem("vision_ai_history", JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem("vision_ai_history");
    } catch (e) {}
  };

  const handleAnalyze = async (fileData: { base64: string; name: string; size: number; type: string }) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: fileData.base64,
          filename: fileData.name,
          filesize: fileData.size,
          filetype: fileData.type
        })
      });

      const data = await res.json();
      if (data.success && data.data) {
        setCurrentResult(data.data);
        saveHistoryItem(data.data);
      } else {
        alert(data.error || "Failed to analyze image");
      }
    } catch (err: any) {
      console.error(err);
      alert("Network error processing request.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA]">
      {/* Top Navigation */}
      <Navbar isMockMode={currentResult ? currentResult.isMock : false} />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <LeftSidebar
          history={history}
          activeId={currentResult?.id || null}
          onSelectHistory={(item) => setCurrentResult(item.result)}
          onClearHistory={handleClearHistory}
          onUploadClick={() => setCurrentResult(null)}
        />

        {/* Main Content Area (Centered, Max Width 1500px) */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8 max-w-[1500px] mx-auto w-full">
          <AnimatePresence mode="wait">
            {!currentResult ? (
              <motion.div
                key="landing"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                {/* Hero Section */}
                <HeroSection
                  onUploadClick={() => window.scrollTo({ top: 400, behavior: "smooth" })}
                  onSampleClick={() => window.scrollTo({ top: 400, behavior: "smooth" })}
                />

                {/* Upload Component */}
                <ImageUploader onAnalyze={handleAnalyze} isLoading={isLoading} />
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Analysis Control Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 linear-card p-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setCurrentResult(null)}
                      className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs font-semibold border border-white/[0.08] transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Upload Another Image</span>
                    </button>
                    <div className="h-4 w-[1px] bg-white/[0.08] hidden sm:block" />
                    <span className="text-xs text-zinc-400 font-medium">
                      Active File: <strong className="text-white font-semibold">{currentResult.imageMeta.name}</strong>
                    </span>
                  </div>

                  <button
                    onClick={() => setCurrentResult(null)}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>New Analysis</span>
                  </button>
                </div>

                {/* Split Screen Layout: Left (40%), Right (60%) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* LEFT COLUMN (40%): Preview & Metadata */}
                  <div className="lg:col-span-5 space-y-6 sticky top-24">
                    {/* Image Preview Overlay */}
                    <ImagePreviewOverlay
                      imageUrl={currentResult.imageUrl}
                      objects={currentResult.vision.localizedObjectAnnotations}
                      faces={currentResult.vision.faceAnnotations}
                    />

                    {/* Metadata Card below */}
                    <div className="linear-card p-6 space-y-4">
                      <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3.5">
                        <FileImage className="w-5 h-5 text-blue-400" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                          Image Metadata
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/[0.04] space-y-1">
                          <span className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider block flex items-center gap-1">
                            <FileImage className="w-3 h-3" /> File Name
                          </span>
                          <span className="font-medium text-zinc-200 truncate block">{currentResult.imageMeta.name}</span>
                        </div>

                        <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/[0.04] space-y-1">
                          <span className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider block flex items-center gap-1">
                            <HardDrive className="w-3 h-3" /> File Size
                          </span>
                          <span className="font-mono text-zinc-200 block">{formatFileSize(currentResult.imageMeta.size)}</span>
                        </div>

                        <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/[0.04] space-y-1">
                          <span className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider block flex items-center gap-1">
                            <Maximize2 className="w-3 h-3" /> Dimensions
                          </span>
                          <span className="font-mono text-zinc-200 block">{currentResult.imageMeta.width || 1200} × {currentResult.imageMeta.height || 800} px</span>
                        </div>

                        <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/[0.04] space-y-1">
                          <span className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider block flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Uploaded
                          </span>
                          <span className="font-mono text-zinc-200 block truncate">{new Date(currentResult.imageMeta.uploadTime).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN (60%): Vertical Card Stack */}
                  <div className="lg:col-span-7 space-y-6">
                    <motion.div
                      initial="hidden"
                      animate="show"
                      variants={{
                        hidden: { opacity: 0 },
                        show: {
                          opacity: 1,
                          transition: { staggerChildren: 0.08 }
                        }
                      }}
                      className="space-y-6"
                    >
                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <AICaptionCard ai={currentResult.ai} />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <OCRSection fullTextAnnotation={currentResult.vision.fullTextAnnotation} />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <ObjectsAndLabelsSection
                          objects={currentResult.vision.localizedObjectAnnotations}
                          labels={currentResult.vision.labelAnnotations}
                        />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <FacesAndEmotionsSection faces={currentResult.vision.faceAnnotations} />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <LogosLandmarksColorsSection
                          logos={currentResult.vision.logoAnnotations}
                          landmarks={currentResult.vision.landmarkAnnotations}
                          colors={currentResult.vision.imagePropertiesAnnotation?.dominantColors?.colors}
                          meta={currentResult.imageMeta}
                        />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <SafeSearchSection safeSearch={currentResult.vision.safeSearchAnnotation} />
                      </motion.div>

                      <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                        <JSONViewer data={currentResult.vision} />
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
