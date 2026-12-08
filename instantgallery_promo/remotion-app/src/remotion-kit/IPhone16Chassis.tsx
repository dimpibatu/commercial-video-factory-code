import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const SAFE_BOTTOM = 1500;
export const SAFE_TOP_BASE = 58;

export interface DynamicIslandConfig {
  mode: "idle" | "compact" | "expanded";
  /** 0..1 progress ring for 'compact' or 'expanded' */
  progress?: number;
  /** Short status title (e.g., "AI Face-Match") */
  title?: string;
  /** Subtitle / metric (e.g., "48 photos ready") */
  subtitle?: string;
  /** Status tone */
  tone?: "indigo" | "emerald" | "rose";
  /** Frame when transition starts (uses spring for organic iOS 18 bounce) */
  transitionFrame?: number;
}

export interface IPhone16ChassisProps {
  children: React.ReactNode;
  frame?: number;
  /** Width of the phone chassis in pixels (default: 560) */
  width?: number;
  /** Height of the phone chassis in pixels (auto-calculated from 1406:2822 if omitted) */
  height?: number;
  /** Real hardware finish from device-frames-media */
  finish?: "natural_titanium" | "black_titanium";
  /** Status bar theme: 'dark' text on light screen, 'light' text on dark screen */
  statusBarTheme?: "dark" | "light";
  /** Optional deterministic iOS 18 Dynamic Island state */
  dynamicIsland?: DynamicIslandConfig;
  /** Optional outer transform/style */
  style?: React.CSSProperties;
}

// Exact geometry from public/mockups/iphone16-pro/*/template.json
const FRAME_WIDTH = 1406;
const FRAME_HEIGHT = 2822;
const SCREEN_X = 100;
const SCREEN_Y = 100;
const SCREEN_W = 1206;
const SCREEN_H = 2622;

const ISLAND_DIMENSIONS: Record<
  DynamicIslandConfig["mode"],
  { width: number; height: number; radius: number }
> = {
  idle: { width: 120, height: 32, radius: 16 },
  compact: { width: 284, height: 40, radius: 20 },
  expanded: { width: 356, height: 104, radius: 28 },
};

const TONE_COLORS: Record<NonNullable<DynamicIslandConfig["tone"]>, { accent: string; soft: string }> = {
  indigo: { accent: "#6366F1", soft: "rgba(99, 102, 241, 0.22)" },
  emerald: { accent: "#10B981", soft: "rgba(16, 185, 129, 0.22)" },
  rose: { accent: "#F43F5E", soft: "rgba(244, 63, 94, 0.22)" },
};

/**
 * Canonical iPhone 16 Pro Chassis (Single Source of Truth).
 * Uses real Apple iPhone 16 Pro hardware PNG bezel (jonnyjackson26/device-frames-media).
 * - Frozen 9:41 status bar (never system clock)
 * - Deterministic spring-animated Dynamic Island (idle | compact | expanded)
 * - Enforces safe-zone clipping inside real screen bounds
 * - Never renders a desktop MousePointer inside
 */
export const IPhone16Chassis: React.FC<IPhone16ChassisProps> = ({
  children,
  frame: frameProp,
  width = 560,
  height,
  finish = "natural_titanium",
  statusBarTheme = "dark",
  dynamicIsland,
  style,
}) => {
  const hookFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentFrame = frameProp ?? hookFrame;

  const computedHeight = height ?? Math.round(width * (FRAME_HEIGHT / FRAME_WIDTH));
  const scaleX = width / FRAME_WIDTH;
  const scaleY = computedHeight / FRAME_HEIGHT;
  const chassisScale = width / 560;

  const screenLeft = Math.round(SCREEN_X * scaleX);
  const screenTop = Math.round(SCREEN_Y * scaleY);
  const screenWidth = Math.round(SCREEN_W * scaleX);
  const screenHeight = Math.round(SCREEN_H * scaleY);
  const screenRadius = Math.round(152 * scaleX);

  const fgColor = statusBarTheme === "dark" ? "#0F172A" : "#F8FAFC";
  const frameSrc = staticFile(`mockups/iphone16-pro/${finish}/frame.png`);

  const islandMode = dynamicIsland?.mode ?? "idle";
  const islandTone = dynamicIsland?.tone ?? "indigo";
  const tonePalette = TONE_COLORS[islandTone];
  const transitionFrame = dynamicIsland?.transitionFrame ?? 0;
  const hasProgress = typeof dynamicIsland?.progress === "number";
  const progress = hasProgress ? Math.max(0, Math.min(1, dynamicIsland!.progress!)) : 0;

  const islandSpring =
    islandMode === "idle"
      ? 1
      : spring({
          frame: Math.max(0, currentFrame - transitionFrame),
          fps,
          config: { damping: 16, stiffness: 190, mass: 0.85 },
        });

  const fromDimsRaw =
    islandMode === "expanded"
      ? ISLAND_DIMENSIONS.compact
      : ISLAND_DIMENSIONS.idle;
  const toDimsRaw = ISLAND_DIMENSIONS[islandMode];
  const fromDims = {
    width: Math.min(screenWidth - 16, Math.round(fromDimsRaw.width * chassisScale)),
    height: Math.round(fromDimsRaw.height * chassisScale),
    radius: Math.round(fromDimsRaw.radius * chassisScale),
  };
  const toDims = {
    width: Math.min(screenWidth - 16, Math.round(toDimsRaw.width * chassisScale)),
    height: Math.round(toDimsRaw.height * chassisScale),
    radius: Math.round(toDimsRaw.radius * chassisScale),
  };

  const islandWidth =
    islandMode === "idle"
      ? toDims.width
      : interpolate(islandSpring, [0, 1], [fromDims.width, toDims.width]);
  const islandHeight =
    islandMode === "idle"
      ? toDims.height
      : interpolate(islandSpring, [0, 1], [fromDims.height, toDims.height]);
  const islandRadius =
    islandMode === "idle"
      ? toDims.radius
      : interpolate(islandSpring, [0, 1], [fromDims.radius, toDims.radius]);

  const contentOpacity =
    islandMode === "idle"
      ? 0
      : interpolate(islandSpring, [0.25, 0.85], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const ringSize = islandMode === "expanded" ? 40 : 20;
  const ringStroke = islandMode === "expanded" ? 3.5 : 2.5;
  const ringRadius = (ringSize - ringStroke) / 2;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - progress);
  const isComplete = islandTone === "emerald" && hasProgress && progress >= 0.99;
  const statusBarItemsOpacity =
    islandMode === "expanded"
      ? interpolate(islandSpring, [0, 0.35], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const safeTopHeight = Math.round(SAFE_TOP_BASE * chassisScale);

  return (
    <div
      style={{
        position: "relative",
        width,
        height: computedHeight,
        filter: "drop-shadow(0 28px 56px rgba(15, 23, 42, 0.16))",
        ...style,
      }}
    >
      {/* Screen Container aligned to exact template.json cutout */}
      <div
        style={{
          position: "absolute",
          left: screenLeft,
          top: screenTop,
          width: screenWidth,
          height: screenHeight,
          borderRadius: screenRadius,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          clipPath: `inset(0px round ${screenRadius}px)`,
        }}
      >
        {/* iOS 18 Status Bar (9:41 + Dynamic Island + Signal/Battery) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: Math.round(54 * chassisScale),
            padding: `${Math.round(14 * chassisScale)}px ${Math.round(28 * chassisScale)}px 0`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 50,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', -apple-system, sans-serif",
              fontSize: Math.max(12, Math.round(18 * chassisScale)),
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: fgColor,
              opacity: statusBarItemsOpacity,
            }}
          >
            9:41
          </span>

          {/* Dynamic Island (Centered, Deterministic Spring) */}
          <div
            style={{
              position: "absolute",
              top: Math.round(10 * chassisScale),
              left: "50%",
              transform: "translateX(-50%)",
              width: islandWidth,
              height: islandHeight,
              borderRadius: islandRadius,
              backgroundColor: "#09090B",
              boxShadow:
                islandMode === "idle"
                  ? "none"
                  : `0 12px 28px rgba(9, 9, 11, 0.36), 0 0 0 1px ${tonePalette.soft}`,
              display: "flex",
              alignItems: islandMode === "expanded" ? "flex-end" : "center",
              justifyContent: islandMode === "idle" ? "flex-end" : "space-between",
              padding:
                islandMode === "idle"
                  ? `0 ${Math.round(11 * chassisScale)}px 0 0`
                  : islandMode === "compact"
                  ? `0 ${Math.round(14 * chassisScale)}px`
                  : `${Math.round(38 * chassisScale)}px ${Math.round(18 * chassisScale)}px ${Math.round(14 * chassisScale)}px`,
              boxSizing: "border-box",
              overflow: "hidden",
              zIndex: 52,
            }}
          >
            {islandMode === "idle" ? (
              <div
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle at 35% 35%, #3B82F6 0%, #1E1B4B 60%, #09090B 100%)",
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: islandMode === "expanded" ? 12 : 8,
                  opacity: contentOpacity,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: islandMode === "expanded" ? 12 : 8, minWidth: 0 }}>
                  {/* Progress Ring or Emerald Check (only when explicit progress is provided) */}
                  {hasProgress && (
                    <div
                      style={{
                        width: ringSize,
                        height: ringSize,
                        borderRadius: "50%",
                        backgroundColor: isComplete ? tonePalette.soft : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        flexShrink: 0,
                      }}
                    >
                      <svg width={ringSize} height={ringSize} style={{ transform: "rotate(-90deg)" }}>
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={ringRadius}
                          fill="none"
                          stroke="rgba(255,255,255,0.18)"
                          strokeWidth={ringStroke}
                        />
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={ringRadius}
                          fill="none"
                          stroke={tonePalette.accent}
                          strokeWidth={ringStroke}
                          strokeLinecap="round"
                          strokeDasharray={ringCirc}
                          strokeDashoffset={ringOffset}
                        />
                      </svg>
                      {isComplete && (
                        <svg
                          width={islandMode === "expanded" ? 18 : 11}
                          height={islandMode === "expanded" ? 18 : 11}
                          viewBox="0 0 16 16"
                          fill="none"
                          style={{ position: "absolute" }}
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 5"
                            stroke={tonePalette.accent}
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  )}

                  {/* Status Text (only in expanded mode so center hardware pill never occludes compact text) */}
                  {islandMode === "expanded" && (
                    <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
                      <span
                        style={{
                          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#FFFFFF",
                          lineHeight: 1.15,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {dynamicIsland?.title ?? "AI Face-Match"}
                      </span>
                      {dynamicIsland?.subtitle && (
                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 13,
                            fontWeight: 600,
                            color: isComplete ? "#A7F3D0" : "#CBD5E1",
                            lineHeight: 1.2,
                            marginTop: 2,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {dynamicIsland.subtitle}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Metric (only when explicit progress is provided) */}
                {hasProgress && (
                  islandMode === "expanded" ? (
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        fontWeight: 700,
                        color: tonePalette.accent,
                        backgroundColor: tonePalette.soft,
                        padding: "4px 9px",
                        borderRadius: 999,
                        flexShrink: 0,
                      }}
                    >
                      {Math.round(progress * 100)}%
                    </span>
                  ) : (
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12,
                        fontWeight: 700,
                        color: tonePalette.accent,
                        flexShrink: 0,
                      }}
                    >
                      {Math.round(progress * 100)}%
                    </span>
                  )
                )}
              </div>
            )}
          </div>

          {/* Signal & Battery Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: statusBarItemsOpacity }}>
            <svg width="18" height="13" viewBox="0 0 22 16" fill="none">
              <rect x="0" y="10" width="3.5" height="6" rx="1" fill={fgColor} />
              <rect x="5.5" y="7" width="3.5" height="9" rx="1" fill={fgColor} />
              <rect x="11" y="4" width="3.5" height="12" rx="1" fill={fgColor} />
              <rect x="16.5" y="0" width="3.5" height="16" rx="1" fill={fgColor} />
            </svg>
            <svg width="24" height="13" viewBox="0 0 30 16" fill="none">
              <rect
                x="1"
                y="1"
                width="24"
                height="14"
                rx="3.5"
                stroke={fgColor}
                strokeWidth="1.8"
                strokeOpacity="0.45"
              />
              <rect x="3.5" y="3.5" width="19" height="9" rx="1.8" fill={fgColor} />
              <path
                d="M27 5.5V10.5"
                stroke={fgColor}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeOpacity="0.55"
              />
            </svg>
          </div>
        </div>

        {/* App Content with SafeTop clearance */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            paddingTop: safeTopHeight,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {children}
        </div>

        {/* Home Indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: "50%",
            transform: "translateX(-50%)",
            width: 148,
            height: 5,
            borderRadius: 3,
            backgroundColor:
              statusBarTheme === "dark"
                ? "rgba(15, 23, 42, 0.28)"
                : "rgba(248, 250, 252, 0.45)",
            zIndex: 55,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Real Hardware Bezel PNG Overlay */}
      <Img
        src={frameSrc}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 60,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
