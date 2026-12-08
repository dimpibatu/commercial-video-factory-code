import React from "react";
import { Easing, interpolate } from "remotion";

export interface TouchTapIndicatorProps {
  frame: number;
  /** Frame when the tap fires */
  tapFrame: number;
  /** X position inside phone/UI container */
  x: number;
  /** Y position inside phone/UI container */
  y: number;
  /** Optional tint color (defaults to frosted white) */
  color?: string;
}

/**
 * Mobile touch indicator replacing desktop MousePointer2 inside phone mockups.
 * Renders:
 * 1. Frosted glass finger-press disc (scale 0 -> 1 on tapFrame, ease-out)
 * 2. Expanding ripple ring (opacity 1 -> 0, radius 20 -> 60px over 18 frames)
 */
export const TouchTapIndicator: React.FC<TouchTapIndicatorProps> = ({
  frame,
  tapFrame,
  x,
  y,
  color = "rgba(255,255,255,0.8)",
}) => {
  const localFrame = frame - tapFrame;
  if (localFrame < -6 || localFrame > 24) {
    return null;
  }

  // Disc pops in as finger touches down, then fades out smoothly
  const discScale =
    localFrame < 0
      ? interpolate(localFrame, [-6, 0], [1.25, 0.92], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : interpolate(localFrame, [0, 5, 18], [0.92, 1.0, 0.85], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });

  const discOpacity =
    localFrame < 0
      ? interpolate(localFrame, [-6, 0], [0, 0.9], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(localFrame, [0, 12, 22], [0.95, 0.75, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Expanding ripple ring: radius 20 -> 60px over 18 frames
  const rippleActive = localFrame >= 0 && localFrame <= 18;
  const rippleRadius = rippleActive
    ? interpolate(localFrame, [0, 18], [20, 60], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 20;

  const rippleOpacity = rippleActive
    ? interpolate(localFrame, [0, 18], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 0,
        height: 0,
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      {/* Expanding Ripple Ring */}
      {rippleActive && (
        <div
          style={{
            position: "absolute",
            left: -rippleRadius,
            top: -rippleRadius,
            width: rippleRadius * 2,
            height: rippleRadius * 2,
            borderRadius: "50%",
            border: `2.5px solid ${color}`,
            opacity: rippleOpacity,
            boxSizing: "border-box",
          }}
        />
      )}

      {/* Frosted Finger-Press Disc */}
      <div
        style={{
          position: "absolute",
          left: -24,
          top: -24,
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: "rgba(17, 24, 39, 0.22)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          border: `2.5px solid ${color}`,
          boxShadow: "0 6px 18px rgba(0, 0, 0, 0.18)",
          transform: `scale(${discScale})`,
          opacity: discOpacity,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
};
