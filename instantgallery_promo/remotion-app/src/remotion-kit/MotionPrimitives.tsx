import React from "react";
import { Easing, interpolate } from "remotion";

/**
 * 2026 Pure Light-Mode Motion Easing Presets
 * Inspired by Barty-Bart/motion-graphics cubic-bezier curves.
 */
export const BEZIER_SNAPPY = Easing.bezier(0.16, 1, 0.3, 1);
export const BEZIER_EDITORIAL = Easing.bezier(0.22, 1, 0.36, 1);
export const BEZIER_EXIT = Easing.bezier(0.7, 0, 0.84, 0);

export interface CalloutArrowProps {
  frame: number;
  startFrame: number;
  /** Duration in frames for the SVG path draw-on (default: 18) */
  duration?: number;
  /** SVG container top-left X in canvas coordinates */
  x: number;
  /** SVG container top-left Y in canvas coordinates */
  y: number;
  /** Width of SVG box (default: 240) */
  width?: number;
  /** Height of SVG box (default: 120) */
  height?: number;
  /** Cubic bezier / quadratic SVG path string inside viewBox */
  pathD?: string;
  /** Arrowhead tip coordinates [x, y] and rotation in degrees */
  tipX?: number;
  tipY?: number;
  tipAngle?: number;
  /** Optional label pill text */
  label?: string;
  /** Label pill position relative to container */
  labelX?: number;
  labelY?: number;
  /** Stroke & accent color (default: #F43F5E coral) */
  color?: string;
  strokeWidth?: number;
}

/**
 * Animated SVG path draw-on arrow (strokeDashoffset) + crisp light-mode label pill.
 */
export const CalloutArrow: React.FC<CalloutArrowProps> = ({
  frame,
  startFrame,
  duration = 18,
  x,
  y,
  width = 240,
  height = 120,
  pathD = "M 18 28 Q 110 12 206 94",
  tipX = 206,
  tipY = 94,
  tipAngle = 38,
  label,
  labelX = 0,
  labelY = -12,
  color = "#F43F5E",
  strokeWidth = 3.5,
}) => {
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const safeDuration = Math.max(1, duration);
  const drawProgress = interpolate(localFrame, [0, safeDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  const dashOffset = 1 - drawProgress;
  const tipOpacity = interpolate(localFrame, [safeDuration * 0.65, safeDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillProgress = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      {label && (
        <div
          style={{
            position: "absolute",
            left: labelX,
            top: labelY,
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: `1.5px solid ${color}`,
            boxShadow: "0 10px 28px rgba(15, 23, 42, 0.08)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 20,
            fontWeight: 700,
            color: "#0F172A",
            whiteSpace: "nowrap",
            opacity: pillProgress,
            transform: `translateY(${(1 - pillProgress) * 10}px) scale(${0.92 + pillProgress * 0.08})`,
          }}
        >
          {label}
        </div>
      )}

      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        style={{ overflow: "visible" }}
      >
        <path
          d={pathD}
          pathLength={1}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={1}
          strokeDashoffset={dashOffset}
        />
        <g
          transform={`translate(${tipX}, ${tipY}) rotate(${tipAngle})`}
          opacity={tipOpacity}
        >
          <path
            d="M -14 -8 L 2 0 L -14 8"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
};

export interface HighlightRingProps {
  frame: number;
  startFrame: number;
  duration?: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Animated hand-drawn / clean elliptical highlight ring around key numbers or CTAs.
 */
export const HighlightRing: React.FC<HighlightRingProps> = ({
  frame,
  startFrame,
  duration = 16,
  x,
  y,
  width,
  height,
  color = "#F43F5E",
  strokeWidth = 3.5,
}) => {
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const safeDuration = Math.max(1, duration);
  const progress = interpolate(localFrame, [0, safeDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const rx = width / 2;
  const ry = height / 2;
  const circumference = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))) + 20;
  const dashOffset = circumference * (1 - progress);

  return (
    <svg
      width={width + 16}
      height={height + 16}
      viewBox={`0 0 ${width + 16} ${height + 16}`}
      fill="none"
      style={{
        position: "absolute",
        left: x - 8,
        top: y - 8,
        pointerEvents: "none",
        zIndex: 55,
        overflow: "visible",
      }}
    >
      <ellipse
        cx={(width + 16) / 2}
        cy={(height + 16) / 2}
        rx={rx}
        ry={ry}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-2 ${(width + 16) / 2} ${(height + 16) / 2})`}
      />
    </svg>
  );
};

export interface EditorialCardProps {
  /** Step badge number, e.g. "01", "02" */
  step: string;
  title: string;
  subtitle: string;
  /** Single accent icon element */
  icon: React.ReactNode;
  /** Accent color for icon block & badge (default: #F43F5E) */
  accentColor?: string;
  /** Soft tint background for icon block (default: #FFF1F2) */
  accentBg?: string;
  /** Optional animation progress 0..1 */
  progress?: number;
  style?: React.CSSProperties;
}

/**
 * Pure Light-Mode Editorial Card:
 * #FFFFFF surface, 1px solid #EAE6E1 border, 01/02 mono badge, single accent icon block.
 */
export const EditorialCard: React.FC<EditorialCardProps> = ({
  step,
  title,
  subtitle,
  icon,
  accentColor = "#F43F5E",
  accentBg = "#FFF1F2",
  progress = 1,
  style,
}) => {
  const translateY = (1 - progress) * 32;
  const scale = 0.96 + progress * 0.04;

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #EAE6E1",
        borderRadius: 28,
        padding: "28px 32px",
        boxShadow: "0 14px 36px rgba(15, 23, 42, 0.05)",
        display: "flex",
        alignItems: "center",
        gap: 24,
        opacity: progress,
        transform: `translateY(${translateY}px) scale(${scale})`,
        boxSizing: "border-box",
        ...style,
      }}
    >
      {/* Single Accent Icon Block */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 20,
          backgroundColor: accentBg,
          border: `1px solid ${accentColor}22`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: accentColor,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Text Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              fontWeight: 700,
              color: accentColor,
              backgroundColor: accentBg,
              padding: "3px 10px",
              borderRadius: 8,
              letterSpacing: "0.04em",
            }}
          >
            {step}
          </span>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </span>
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 22,
            fontWeight: 500,
            color: "#475569",
            lineHeight: 1.35,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

export interface AnimatedBeamProps {
  frame: number;
  startFrame: number;
  /** Duration in frames for one beam travel cycle (default: 28) */
  duration?: number;
  /** SVG container top-left X in canvas coordinates (default: 0) */
  x?: number;
  /** SVG container top-left Y in canvas coordinates (default: 0) */
  y?: number;
  /** Width of SVG box (default: 1080) */
  width?: number;
  /** Height of SVG box (default: 1920) */
  height?: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  /** Quadratic bezier control point Y offset (default: -40) */
  curvature?: number;
  /** Base track color in Pure Light-Mode (default: #CBD5E1) */
  pathColor?: string;
  gradientStartColor?: string;
  gradientStopColor?: string;
  strokeWidth?: number;
  /** Loop beam pulse deterministically after startFrame (default: true) */
  repeat?: boolean;
}

/**
 * Deterministic SVG Bezier AnimatedBeam connecting two UI nodes in Pure Light-Mode.
 * Zero CSS keyframes, zero flicker in headless Remotion rendering.
 */
export const AnimatedBeam: React.FC<AnimatedBeamProps> = ({
  frame,
  startFrame,
  duration = 28,
  x = 0,
  y = 0,
  width = 1080,
  height = 1920,
  fromX,
  fromY,
  toX,
  toY,
  curvature = -40,
  pathColor = "#CBD5E1",
  gradientStartColor = "#4F46E5",
  gradientStopColor = "#F43F5E",
  strokeWidth = 4,
  repeat = true,
}) => {
  const gradId = React.useId().replace(/:/g, "");
  const localFrame = frame - startFrame;
  if (localFrame < 0) return null;

  const safeDuration = Math.max(1, duration);
  const cycleFrame = repeat ? localFrame % safeDuration : Math.min(localFrame, safeDuration);
  const pulsePos = interpolate(cycleFrame, [0, safeDuration], [-0.25, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  const fadeIn = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2 + curvature;
  const pathD = `M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`;

  const span = 0.28;
  const startPct = Math.max(0, Math.min(1, pulsePos - span));
  const midPct = Math.max(0, Math.min(1, pulsePos));
  const endPct = Math.max(0, Math.min(1, pulsePos + span));

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 45,
        opacity: fadeIn,
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient
          id={`beam-${gradId}`}
          gradientUnits="userSpaceOnUse"
          x1={fromX}
          y1={fromY}
          x2={toX}
          y2={toY}
        >
          <stop offset={`${startPct * 100}%`} stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset={`${midPct * 100}%`} stopColor={gradientStartColor} stopOpacity="1" />
          <stop offset={`${endPct * 100}%`} stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={strokeWidth}
        strokeOpacity={0.55}
        strokeLinecap="round"
      />
      <path
        d={pathD}
        stroke={`url(#beam-${gradId})`}
        strokeWidth={strokeWidth + 1.5}
        strokeLinecap="round"
      />
      <circle cx={fromX} cy={fromY} r={5.5} fill={gradientStartColor} />
      <circle cx={toX} cy={toY} r={5.5} fill={gradientStopColor} />
    </svg>
  );
};

export interface NumberTickerProps {
  frame: number;
  value: number;
  startValue?: number;
  startFrame?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  locale?: string;
  style?: React.CSSProperties;
}

/**
 * Deterministic rolling metric counter with tabular-nums for zero layout jitter.
 */
export const NumberTicker: React.FC<NumberTickerProps> = ({
  frame,
  value,
  startValue = 0,
  startFrame = 0,
  duration = 36,
  prefix = "",
  suffix = "",
  decimals = 0,
  locale = "en-IN",
  style,
}) => {
  const safeDuration = Math.max(1, duration);
  const raw = interpolate(frame, [startFrame, startFrame + safeDuration], [startValue, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const factor = Math.pow(10, decimals);
  const rounded = Math.round(raw * factor) / factor;
  const formatted = rounded.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        display: "inline-block",
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export interface BorderBeamCardProps {
  children: React.ReactNode;
  frame: number;
  active?: boolean;
  colorFrom?: string;
  colorTo?: string;
  borderRadius?: number;
  /** Frames per full border revolution (default: 60) */
  duration?: number;
  borderWidth?: number;
  style?: React.CSSProperties;
}

/**
 * Pure Light-Mode #FFFFFF card with a deterministic traveling SVG border beam when active.
 */
export const BorderBeamCard: React.FC<BorderBeamCardProps> = ({
  children,
  frame,
  active = false,
  colorFrom = "#4F46E5",
  colorTo = "#F43F5E",
  borderRadius = 28,
  duration = 60,
  borderWidth = 3,
  style,
}) => {
  const gradId = React.useId().replace(/:/g, "");
  const safeDuration = Math.max(1, duration);
  const loopProgress = (Math.max(0, frame) % safeDuration) / safeDuration;
  const dashOffset = 1 - loopProgress;

  return (
    <div
      style={{
        position: "relative",
        backgroundColor: "#FFFFFF",
        border: active ? "1px solid rgba(79, 70, 229, 0.25)" : "1px solid #E2E8F0",
        borderRadius,
        boxShadow: active
          ? "0 18px 42px rgba(79, 70, 229, 0.12)"
          : "0 12px 30px rgba(15, 23, 42, 0.05)",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
      {active && (
        <svg
          width="100%"
          height="100%"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            overflow: "visible",
            zIndex: 20,
          }}
        >
          <defs>
            <linearGradient id={`border-beam-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={colorFrom} />
              <stop offset="100%" stopColor={colorTo} />
            </linearGradient>
          </defs>
          <rect
            x={1}
            y={1}
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx={borderRadius}
            ry={borderRadius}
            fill="none"
            pathLength={1}
            stroke={`url(#border-beam-${gradId})`}
            strokeWidth={borderWidth}
            strokeLinecap="round"
            strokeDasharray="0.28 0.72"
            strokeDashoffset={dashOffset}
          />
        </svg>
      )}
    </div>
  );
};
