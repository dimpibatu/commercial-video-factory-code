import React from "react";
import { Img, staticFile } from "remotion";

export interface WhatsAppStatusScreenProps {
  authorName: string;
  timeAgo: string;
  imageSrc: string;
  viewsCount: number;
  caption?: string;
  progress?: number;
}

export const WhatsAppStatusScreen: React.FC<WhatsAppStatusScreenProps> = ({
  authorName,
  timeAgo,
  imageSrc,
  viewsCount,
  caption,
  progress = 0.65,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#09090B",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', 'Noto Sans Devanagari', sans-serif",
      }}
    >
      {/* Full-bleed Status Photo */}
      <Img
        src={imageSrc}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Top Gradient & Progress */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "8px 12px 16px",
          background: "linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0) 100%)",
        }}
      >
        <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
          <div style={{ flex: 1, height: 2.5, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.35)", overflow: "hidden" }}>
            <div style={{ width: `${Math.round(progress * 100)}%`, height: "100%", backgroundColor: "#FFFFFF" }} />
          </div>
          <div style={{ flex: 1, height: 2.5, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.35)" }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Img src={staticFile("icons/f7-chevron-left.svg")} style={{ width: 18, height: 18, filter: "invert(1)" }} />
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              backgroundColor: "#10B981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontWeight: 800,
              fontSize: 12,
              border: "1.5px solid #FFFFFF",
            }}
          >
            {authorName.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: "#FFFFFF" }}>{authorName}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.78)" }}>{timeAgo}</span>
          </div>
        </div>
      </div>

      {/* Bottom Caption & Eye Views */}
      <div
        style={{
          marginTop: "auto",
          position: "relative",
          zIndex: 10,
          padding: "20px 14px 28px",
          background: "linear-gradient(0deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0) 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        {caption && (
          <div style={{ fontSize: 13.5, fontWeight: 500, color: "#FFFFFF", textAlign: "center" }}>
            {caption}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#FFFFFF", fontSize: 12, fontWeight: 600 }}>
          <Img src={staticFile("icons/f7-eye-fill.svg")} style={{ width: 15, height: 15, filter: "invert(1)" }} />
          <span>{viewsCount} views</span>
        </div>
      </div>
    </div>
  );
};
