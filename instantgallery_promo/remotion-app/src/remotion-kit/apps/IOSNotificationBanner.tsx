import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface IOSNotificationBannerProps {
  appName: string;
  appIcon?: string;
  title: string;
  body: string;
  timeLabel?: string;
  appearFrame?: number;
}

export const IOSNotificationBanner: React.FC<IOSNotificationBannerProps> = ({
  appName,
  appIcon = staticFile("icons/whatsapp-icon.svg"),
  title,
  body,
  timeLabel = "now",
  appearFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: Math.max(0, frame - appearFrame),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.8 },
  });

  if (frame < appearFrame) return null;

  const translateY = interpolate(spr, [0, 1], [-80, 0]);
  const opacity = interpolate(spr, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        top: 66,
        left: 12,
        right: 12,
        zIndex: 80,
        transform: `translateY(${translateY}px)`,
        opacity,
        backgroundColor: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(16px)",
        borderRadius: 16,
        padding: "10px 12px",
        boxShadow: "0 12px 32px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.06)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "'Inter', 'Noto Sans Devanagari', -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 9,
          backgroundColor: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 6px rgba(15, 23, 42, 0.08)",
          flexShrink: 0,
        }}
      >
        <Img src={appIcon} style={{ width: 22, height: 22 }} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>{title}</span>
          <span style={{ fontSize: 10.5, fontWeight: 500, color: "#64748B" }}>{timeLabel}</span>
        </div>
        <div
          style={{
            fontSize: 12,
            color: "#334155",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            marginTop: 1,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  );
};
