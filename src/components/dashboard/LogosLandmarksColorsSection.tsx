"use client";

import React, { useState } from "react";
import { DetectedLogo, DetectedLandmark, ColorInfo } from "@/types/vision";
import { Award, MapPin, Palette, FileImage, Copy, Check, ExternalLink } from "lucide-react";

interface LogosLandmarksColorsProps {
  logos?: DetectedLogo[];
  landmarks?: DetectedLandmark[];
  colors?: ColorInfo[];
  meta: {
    name: string;
    size: number;
    type: string;
    width?: number;
    height?: number;
    uploadTime: string;
  };
}

export const LogosLandmarksColorsSection: React.FC<LogosLandmarksColorsProps> = ({
  logos = [],
  landmarks = [],
  colors = [],
  meta,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Brand Logos & Landmarks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="linear-card p-6 space-y-3">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3.5">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Brand Logos ({logos.length})
            </h3>
          </div>
          {logos.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-4">No prominent brand logos detected.</p>
          ) : (
            <div className="flex flex-wrap gap-2 pt-1">
              {logos.map((logo, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-300">
                  <span>{logo.description}</span>
                  <span className="text-[10px] opacity-70">({Math.round(logo.score * 100)}%)</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="linear-card p-6 space-y-3">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3.5">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Landmarks & Map ({landmarks.length})
            </h3>
          </div>
          {landmarks.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-4">No famous global landmarks detected.</p>
          ) : (
            <div className="space-y-2 pt-1">
              {landmarks.map((lm, i) => {
                const loc = lm.locations?.[0]?.latLng;
                const mapUrl = loc ? `https://www.google.com/maps/search/?api=1&query=${loc.latitude},${loc.longitude}` : null;

                return (
                  <div key={i} className="p-3 rounded-xl bg-zinc-950/60 flex items-center justify-between text-xs border border-emerald-500/20">
                    <div>
                      <p className="font-bold text-white">{lm.description}</p>
                      {loc && (
                        <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                          Lat: {loc.latitude.toFixed(4)}, Lng: {loc.longitude.toFixed(4)}
                        </p>
                      )}
                    </div>
                    {mapUrl && (
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-semibold text-[11px] hover:bg-emerald-500/30 transition-all"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Dominant Colors Card */}
      <div className="linear-card p-6 space-y-4">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3.5">
          <Palette className="w-5 h-5 text-blue-400" />
          <h3 className="text-base font-bold text-white tracking-tight">
            Dominant Color Palette
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {colors.slice(0, 4).map((c, i) => (
            <button
              key={i}
              onClick={() => handleCopyHex(c.hex)}
              className="p-3 rounded-2xl bg-zinc-950/60 border border-white/[0.06] flex flex-col items-center space-y-2 text-center group hover:scale-105 transition-all cursor-pointer"
            >
              <div
                className="w-full h-12 rounded-xl shadow-inner border border-white/[0.1] relative overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: c.hex }}
              >
                {copiedHex === c.hex && (
                  <span className="bg-zinc-950/90 text-white px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" /> Copied
                  </span>
                )}
              </div>
              <div className="w-full font-mono text-[11px] text-zinc-300 font-semibold flex items-center justify-center gap-1">
                <span>{c.hex}</span>
                <Copy className="w-3 h-3 text-zinc-500 group-hover:text-blue-400 transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
