import React from "react";
import { Img, staticFile } from "remotion";

export interface MacBookProChassisProps {
  children: React.ReactNode;
  /** Width of the MacBook Pro chassis in pixels (default: 820) */
  width?: number;
  /** Height of the MacBook Pro chassis in pixels (auto-calculated from 4256:2834 if omitted) */
  height?: number;
  /** Background color inside the screen area before children render */
  screenBackgroundColor?: string;
  /** Optional outer container style */
  style?: React.CSSProperties;
}

// Exact geometry from public/mockups/macbook-pro/template.json
const FRAME_WIDTH = 4256;
const FRAME_HEIGHT = 2834;
const SCREEN_X = 400;
const SCREEN_Y = 364;
const SCREEN_W = 3456;
const SCREEN_H = 2170;

/**
 * Canonical Flat 2D MacBook Pro 16" Silver Chassis.
 * Uses real hardware PNG bezel (`public/mockups/macbook-pro/frame.png`).
 * Enforces deterministic clipping inside the exact screen bounds.
 */
export const MacBookProChassis: React.FC<MacBookProChassisProps> = ({
  children,
  width = 820,
  height,
  screenBackgroundColor = "#FFFFFF",
  style,
}) => {
  const computedHeight = height ?? Math.round(width * (FRAME_HEIGHT / FRAME_WIDTH));
  const scaleX = width / FRAME_WIDTH;
  const scaleY = computedHeight / FRAME_HEIGHT;

  const screenLeft = Math.round(SCREEN_X * scaleX);
  const screenTop = Math.round(SCREEN_Y * scaleY);
  const screenWidth = Math.round(SCREEN_W * scaleX);
  const screenHeight = Math.round(SCREEN_H * scaleY);
  const screenRadius = Math.round(22 * scaleX);

  return (
    <div
      style={{
        position: "relative",
        width,
        height: computedHeight,
        flexShrink: 0,
        userSelect: "none",
        filter: "drop-shadow(0 28px 56px rgba(15, 23, 42, 0.14))",
        ...style,
      }}
    >
      {/* Clipped Screen Viewport */}
      <div
        style={{
          position: "absolute",
          left: screenLeft,
          top: screenTop,
          width: screenWidth,
          height: screenHeight,
          borderRadius: screenRadius,
          overflow: "hidden",
          backgroundColor: screenBackgroundColor,
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
          }}
        >
          {children}
        </div>
      </div>

      {/* Real MacBook Pro 16" Silver Hardware Bezel Overlay */}
      <Img
        src={staticFile("mockups/macbook-pro/frame.png")}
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
