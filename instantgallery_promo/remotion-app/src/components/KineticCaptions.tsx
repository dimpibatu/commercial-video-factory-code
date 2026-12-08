import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

const CAPTION_CUES: CaptionCue[] = [
  { startSec: 0.0, endSec: 2.25, text: "Bhai, wedding shoot FREE mein kiya tha?", highlight: "FREE" },
  { startSec: 2.5, endSec: 3.75, text: "Payment abhi tak ATKA hai?", highlight: "ATKA" },
  { startSec: 3.85, endSec: 5.15, text: "Ab scene BADLO!", highlight: "BADLO!" },
  { startSec: 5.2, endSec: 7.35, text: "InstantGallery AI se 1,000 RAWs", highlight: "1,000 RAWs" },
  { startSec: 7.45, endSec: 9.25, text: "90 seconds mein CULL & GRADE", highlight: "90 seconds" },
  { startSec: 9.45, endSec: 11.2, text: "Guest WhatsApp pe SELFIE bheje,", highlight: "SELFIE" },
  { startSec: 11.3, endSec: 13.05, text: "2 SECOND mein saari photos!", highlight: "2 SECOND" },
  { startSec: 13.2, endSec: 15.95, text: "Client ko WATERMARK 4K previews dikhao", highlight: "WATERMARK 4K" },
  { startSec: 16.0, endSec: 17.0, text: "Full-Res Download?", highlight: "Full-Res" },
  { startSec: 17.05, endSec: 19.3, text: "Pehle GPay • PhonePe • Paytm se", highlight: "GPay • PhonePe • Paytm" },
  { startSec: 19.35, endSec: 20.3, text: "Balance seedha TERE BANK mein!", highlight: "TERE BANK" },
  { startSec: 20.35, endSec: 21.15, text: "ZERO COMMISSION!", highlight: "ZERO COMMISSION!" },
  { startSec: 21.25, endSec: 24.05, text: "6 Months VIP Atelier FREE!", highlight: "FREE!" },
  { startSec: 24.15, endSec: 25.7, text: "No Upfront • No Card", highlight: "No Card" },
  { startSec: 25.8, endSec: 28.9, text: "Baad mein ₹499/wedding • Off-season ₹0!", highlight: "₹499/wedding" },
  { startSec: 29.0, endSec: 30.2, text: "InstantGallery.", highlight: "InstantGallery." },
  { startSec: 30.25, endSec: 32.45, text: "Payment pe Control • Delivery Superfast!", highlight: "Superfast!" },
];

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = CAPTION_CUES.find((c) => t >= c.startSec && t <= c.endSec);
  if (!active) return null;

  const localFrame = Math.max(0, Math.round((t - active.startSec) * fps));
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.5 },
  });
  const scale = interpolate(pop, [0, 1], [0.88, 1]);
  const opacity = interpolate(localFrame, [0, 3], [0, 1], { extrapolateRight: "clamp" });

  const renderHighlighted = (fullText: string, hl?: string) => {
    if (!hl || !fullText.includes(hl)) {
      return <span>{fullText}</span>;
    }
    const parts = fullText.split(hl);
    return (
      <>
        <span>{parts[0]}</span>
        <span style={{ color: "#FDE68A" }}>{hl}</span>
        <span>{parts[1]}</span>
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 220,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          backgroundColor: "rgba(17, 17, 17, 0.88)",
          backdropFilter: "blur(10px)",
          color: "#FFFFFF",
          padding: "16px 30px",
          borderRadius: 20,
          border: "1.5px solid rgba(207, 163, 77, 0.45)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.35)",
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: "center",
          letterSpacing: "-0.02em",
          maxWidth: 920,
        }}
      >
        {renderHighlighted(active.text, active.highlight)}
      </div>
    </div>
  );
};
