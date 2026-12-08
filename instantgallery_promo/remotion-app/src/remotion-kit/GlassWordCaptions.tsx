import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, Caption } from "@remotion/captions";

export interface RawWordTimestamp {
  word: string;
  start: number;
  end: number;
}

export interface GlassWordCaptionsProps {
  words: RawWordTimestamp[];
  combineTokensWithinMilliseconds?: number;
}

export const GlassWordCaptions: React.FC<GlassWordCaptionsProps> = ({
  words,
  combineTokensWithinMilliseconds = 1100,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const { pages } = useMemo(() => {
    const captions: Caption[] = words.map((w, i) => ({
      text: i === 0 ? w.word : " " + w.word,
      startMs: Math.round(w.start * 1000),
      endMs: Math.round(w.end * 1000),
      timestampMs: Math.round(((w.start + w.end) / 2) * 1000),
      confidence: null,
    }));

    return createTikTokStyleCaptions({
      captions,
      combineTokensWithinMilliseconds,
      breakOnSilenceAfterMilliseconds: 450,
    });
  }, [words, combineTokensWithinMilliseconds]);

  const activePage = pages.find(
    (p) => currentMs >= p.startMs && currentMs < p.startMs + p.durationMs
  );

  if (!activePage || activePage.tokens.length === 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1330,
        maxHeight: 140,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 90,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.90)",
          backdropFilter: "blur(16px)",
          borderRadius: 22,
          padding: "14px 24px",
          boxShadow:
            "0 12px 36px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px 4px",
          fontFamily: "'Plus Jakarta Sans', 'Inter', 'Noto Sans Devanagari', sans-serif",
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive = currentMs >= token.fromMs && currentMs <= token.toMs;
          const cleanText = token.text.trim();
          if (!cleanText) return null;

          return (
            <span
              key={`${idx}-${cleanText}`}
              style={{
                fontSize: 30,
                fontWeight: 800,
                lineHeight: 1.25,
                padding: isActive ? "3px 10px" : "3px 4px",
                borderRadius: 10,
                backgroundColor: isActive ? "#4F46E5" : "transparent",
                color: isActive ? "#FFFFFF" : "#0F172A",
                transition: "background-color 80ms ease, color 80ms ease",
                letterSpacing: "-0.01em",
              }}
            >
              {cleanText}
            </span>
          );
        })}
      </div>
    </div>
  );
};
