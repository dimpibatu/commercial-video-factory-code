import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
  Img,
} from "remotion";
import {
  Lock,
  Globe,
  CheckCircle2,
  Share2,
  FileText,
  CreditCard,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const BusinessOnlinePromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Color Palette - VectorLab Clean Luxury
  const colors = {
    canvas: "#FAF9F6",
    surface: "#FFFFFF",
    dark: "#111111",
    grayMuted: "#666666",
    border: "#E7E5E0",
    accentBlue: "#1D4ED8",
    emerald: "#059669",
    amber: "#D97706",
  };

  // Continuous subtle camera scale (Zero Dead Holds)
  const cameraScale = interpolate(frame, [0, 1005], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.canvas,
        color: colors.dark,
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif",
        overflow: "hidden",
        transform: `scale(${cameraScale})`,
      }}
    >
      <Audio src={staticFile("audio/business_online_audio.wav")} volume={1.0} />

      {/* Subtle Luxury Gradient Glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: -100,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,99,235,0.06) 0%, rgba(250,249,246,0) 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 100,
          right: -100,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.05) 0%, rgba(250,249,246,0) 70%)",
        }}
      />

      {/* ACT 1: HOOK (0 - 92 frames / 0.0s - 3.1s) */}
      {frame < 95 && <Act1Hook frame={frame} fps={fps} colors={colors} />}

      {/* ACT 2: THE REALIZATION (92 - 225 frames / 3.1s - 7.5s) */}
      {frame >= 90 && frame < 230 && (
        <Act2Realization frame={frame - 90} fps={fps} colors={colors} />
      )}

      {/* ACT 3: TRANSFORMATION & OFFICIAL ADDRESS (225 - 460 frames / 7.5s - 15.3s) */}
      {frame >= 225 && frame < 465 && (
        <Act3Transformation frame={frame - 225} fps={fps} colors={colors} />
      )}

      {/* ACT 4: INSTANT GALLERY & WORKSPACE PROOF (460 - 835 frames / 15.3s - 27.8s) */}
      {frame >= 460 && frame < 840 && (
        <Act4ProductProof frame={frame - 460} fps={fps} colors={colors} />
      )}

      {/* ACT 5: BRAND LOCKUP & CTA (835 - 1005 frames / 27.8s - 33.5s) */}
      {frame >= 835 && (
        <Act5BrandCTA frame={frame - 835} fps={fps} colors={colors} />
      )}
    </AbsoluteFill>
  );
};

/* =========================================================================
   ACT 1: THE HOOK ("Abhi bhi Drive link?")
   ========================================================================= */
const Act1Hook: React.FC<{ frame: number; fps: number; colors: any }> = ({
  frame,
  fps,
  colors,
}) => {
  const enter = spring({ frame, fps, config: { damping: 16 } });
  const fadeOut = interpolate(frame, [80, 92], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor movement
  const cursorX = interpolate(frame, [25, 60], [800, 540], {
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [25, 60], [1400, 920], {
    extrapolateRight: "clamp",
  });
  const cursorScale = interpolate(frame, [60, 68, 76], [1, 0.85, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        padding: "0 80px",
      }}
    >
      {/* Editorial Headline (Top Safe Zone: y = 280px) */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 80,
          right: 80,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          opacity: enter,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: colors.grayMuted,
            letterSpacing: 2,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 12,
          }}
        >
          Relatable Question
        </span>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
            color: colors.dark,
            margin: 0,
          }}
        >
          Abhi bhi Drive link bhejte ho?
        </h1>
      </div>

      {/* Phone Mockup with WhatsApp UI */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: "50%",
          transform: "translateX(-50%)",
          width: 720,
          background: "#FFFFFF",
          borderRadius: 44,
          padding: 36,
          boxShadow:
            "0 32px 80px -16px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        {/* WhatsApp Chat Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            borderBottom: "1px solid #F0EFEA",
            paddingBottom: 24,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "#E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 20,
              color: "#475569",
            }}
          >
            VP
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 24, color: "#1E293B" }}>
              Vikram & Priya (Wedding Client)
            </div>
            <div style={{ fontSize: 18, color: "#16A34A", fontWeight: 500 }}>
              Online
            </div>
          </div>
        </div>

        {/* Client message */}
        <div
          style={{
            background: "#F1F5F9",
            borderRadius: "20px 20px 20px 4px",
            padding: "20px 24px",
            maxWidth: "75%",
            fontSize: 24,
            color: "#1E293B",
            marginBottom: 24,
            lineHeight: 1.35,
          }}
        >
          "Bhaiya photos kab tak milengi? Relatives mang rahe hain..."
        </div>

        {/* Raw Drive link message (problem) */}
        <div
          style={{
            background: "#DCF8C6",
            borderRadius: "20px 20px 4px 20px",
            padding: "24px 28px",
            marginLeft: "auto",
            maxWidth: "85%",
            fontSize: 22,
            color: "#0F172A",
            boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
          }}
        >
          <div style={{ fontSize: 18, color: "#475569", marginBottom: 8 }}>
            drive.google.com/drive/folders/8aF...
          </div>
          <div style={{ fontWeight: 600, color: "#2563EB" }}>
            drive.google.com/drive/u/0/folders/7281903xa8...
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#64748B",
              marginTop: 10,
              fontStyle: "italic",
            }}
          >
            ⚠️ Permission request required • 15.4 GB
          </div>
        </div>
      </div>

      {/* Simulated Cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          transform: `scale(${cursorScale})`,
          pointerEvents: "none",
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.25))",
        }}
      >
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.5 3.2L18.5 14.8L12.5 15.5L16 22L13.5 23.2L10 16.8L5.5 20.8V3.2Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </div>
  );
};

/* =========================================================================
   ACT 2: REALIZATION ("Kaam premium. Experience?")
   ========================================================================= */
const Act2Realization: React.FC<{
  frame: number;
  fps: number;
  colors: any;
}> = ({ frame, fps, colors }) => {
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [125, 140], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        padding: "0 80px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 80,
          right: 80,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          opacity: enter,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: colors.grayMuted,
            letterSpacing: 2,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 12,
          }}
        >
          The Honest Gap
        </span>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
            color: colors.dark,
            margin: 0,
          }}
        >
          Kaam premium hai.
          <br />
          <span style={{ color: colors.grayMuted }}>
            Par client experience scattered.
          </span>
        </h1>
      </div>

      {/* Split Contrast Display */}
      <div
        style={{
          position: "absolute",
          top: 540,
          left: 80,
          right: 80,
          display: "flex",
          gap: 32,
        }}
      >
        {/* Left: Your Beautiful Craft */}
        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            borderRadius: 36,
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0,0,0,0.08)",
            border: "1px solid #ECEAE4",
          }}
        >
          <Img
            src={staticFile("images/couple_hero_4k.jpg")}
            style={{ width: "100%", height: 500, objectFit: "cover" }}
          />
          <div style={{ padding: "24px 28px" }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: colors.emerald,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              ✓ Your 4K Capture
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4 }}>
              Cinematic Masterpiece
            </div>
          </div>
        </div>

        {/* Right: The Unprofessional Delivery */}
        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            borderRadius: 36,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            boxShadow: "0 24px 60px rgba(0,0,0,0.08)",
            border: "2px dashed #CBD5E1",
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#DC2626",
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 16,
            }}
          >
            ✕ What Client Sees
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#1E293B",
              marginBottom: 20,
            }}
          >
            Drive Links • WhatsApp • Audio Calls
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                background: "#FEF2F2",
                color: "#991B1B",
                padding: "12px 18px",
                borderRadius: 14,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              • "Link access denied"
            </div>
            <div
              style={{
                background: "#FEF2F2",
                color: "#991B1B",
                padding: "12px 18px",
                borderRadius: 14,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              • Uncompressed storage full
            </div>
            <div
              style={{
                background: "#FEF2F2",
                color: "#991B1B",
                padding: "12px 18px",
                borderRadius: 14,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              • Zero client trust / branding
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   ACT 3: TRANSFORMATION & OFFICIAL ADDRESS ("arjunfilms.business-online.in")
   ========================================================================= */
const Act3Transformation: React.FC<{
  frame: number;
  fps: number;
  colors: any;
}> = ({ frame, fps, colors }) => {
  const enter = spring({ frame, fps, config: { damping: 15 } });
  const fadeOut = interpolate(frame, [220, 235], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typewriter effect for official address
  const fullText = "https://arjunfilms.business-online.in";
  const typedCount = Math.floor(
    interpolate(frame, [20, 110], [0, fullText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const displayedUrl = fullText.slice(0, typedCount);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        padding: "0 80px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 80,
          right: 80,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          opacity: enter,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: colors.accentBlue,
            letterSpacing: 2,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 12,
          }}
        >
          The Official Upgrade
        </span>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
            color: colors.dark,
            margin: 0,
          }}
        >
          Apne kaam ko do
          <br />
          apna official online address.
        </h1>
      </div>

      {/* Floating Browser URL Bar Card */}
      <div
        style={{
          position: "absolute",
          top: 540,
          left: "50%",
          transform: "translateX(-50%)",
          width: 860,
          background: "#FFFFFF",
          borderRadius: 36,
          padding: "36px 44px",
          boxShadow:
            "0 32px 80px -16px rgba(29,78,216,0.14), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        {/* Browser Top Controls */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#EF4444",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#F59E0B",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#10B981",
            }}
          />
          <span
            style={{
              marginLeft: 16,
              fontSize: 18,
              fontWeight: 600,
              color: "#64748B",
            }}
          >
            Official Digital Identity
          </span>
        </div>

        {/* URL Pill Input */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "#F8FAFC",
            border: "2px solid #E2E8F0",
            borderRadius: 22,
            padding: "22px 28px",
          }}
        >
          <Lock size={28} color="#2563EB" />
          <span
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: "#0F172A",
              fontFamily: "monospace",
              letterSpacing: -0.5,
            }}
          >
            {displayedUrl}
            {frame % 16 < 8 && (
              <span style={{ color: "#2563EB", fontWeight: 400 }}>|</span>
            )}
          </span>
        </div>

        {/* Value Prop tags */}
        <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#EFF6FF",
              color: "#1D4ED8",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 600,
              fontSize: 20,
            }}
          >
            <Globe size={22} /> Clean Digital Presence
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#F0FDF4",
              color: "#15803D",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 600,
              fontSize: 20,
            }}
          >
            <ShieldCheck size={22} /> Cloud Workspace
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   ACT 4: INSTANT GALLERY PROOF (4K Delivery, Contracts, Payments)
   ========================================================================= */
const Act4ProductProof: React.FC<{
  frame: number;
  fps: number;
  colors: any;
}> = ({ frame, fps, colors }) => {
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [360, 375], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4 Micro-beats:
  // 0 - 90: Branded Gallery Grid & 4K photo delivery
  // 90 - 180: Instant 4K Delivery Badge & Download
  // 180 - 270: Digital Contracts
  // 270 - 375: Payment Tracking (0% fee)
  const subBeat = Math.floor(frame / 95);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: fadeOut,
        padding: "0 80px",
      }}
    >
      {/* Editorial Headline syncing to beat */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 80,
          right: 80,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          opacity: enter,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: colors.accentBlue,
            letterSpacing: 2,
            textTransform: "uppercase",
            display: "block",
            marginBottom: 10,
          }}
        >
          Specialized Solution • Instant Gallery
        </span>
        <h1
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.5,
            color: colors.dark,
            margin: 0,
          }}
        >
          {subBeat === 0 && "Clean branded presence."}
          {subBeat === 1 && "High-speed 4K photo delivery."}
          {subBeat === 2 && "Digital client contracts."}
          {subBeat >= 3 && "Direct client payment tracking."}
        </h1>
      </div>

      {/* Main Interactive Showcase Card */}
      <div
        style={{
          position: "absolute",
          top: 480,
          left: "50%",
          transform: "translateX(-50%)",
          width: 860,
          background: "#FFFFFF",
          borderRadius: 40,
          padding: 36,
          boxShadow:
            "0 32px 80px -16px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        {/* Sub-beat 0 & 1: 4K Photo Gallery Grid */}
        {subBeat <= 1 && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 26 }}>
                  Vikram & Priya Wedding
                </div>
                <div style={{ color: "#64748B", fontSize: 18, marginTop: 4 }}>
                  450 Photos • 4K Original Resolution
                </div>
              </div>
              <div
                style={{
                  background: "#EFF6FF",
                  color: "#1D4ED8",
                  padding: "10px 18px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Zap size={20} /> 4K Ultra Fast
              </div>
            </div>

            {/* 3x2 Photo Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
              }}
            >
              {[
                "01_mehendi.jpg",
                "02_varmala.jpg",
                "03_pheras.jpg",
                "04_haldi.jpg",
                "05_sangeet.jpg",
                "06_hero_couple.jpg",
              ].map((img, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: 20,
                    overflow: "hidden",
                    height: 180,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                >
                  <Img
                    src={staticFile(`images/gallery_v4/${img}`)}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sub-beat 2: Digital Contract Signing */}
        {subBeat === 2 && (
          <div style={{ padding: "20px 0" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 20,
                  background: "#F0FDF4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FileText size={32} color="#16A34A" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 28 }}>
                  Wedding Photography Agreement
                </div>
                <div style={{ color: "#16A34A", fontSize: 18, fontWeight: 600 }}>
                  ✓ Legally Binding & Signed Online
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#F8FAFC",
                borderRadius: 24,
                padding: 28,
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 16,
                  fontSize: 20,
                }}
              >
                <span style={{ color: "#64748B" }}>Total Deliverables:</span>
                <span style={{ fontWeight: 700 }}>Full 3-Day Coverage + 4K Teaser</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 20,
                }}
              >
                <span style={{ color: "#64748B" }}>Client Signature:</span>
                <span style={{ fontWeight: 700, color: "#2563EB" }}>
                  Priya & Vikram (Verified OTP)
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Sub-beat 3: Direct Payment Tracking */}
        {subBeat >= 3 && (
          <div style={{ padding: "20px 0" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 20,
                  background: "#ECFDF5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle2 size={36} color="#059669" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 32, color: "#0F172A" }}>
                  ₹45,000 Received Directly
                </div>
                <div style={{ color: "#059669", fontSize: 20, fontWeight: 700 }}>
                  0% Commission • Instant Bank UPI
                </div>
              </div>
            </div>

            <div
              style={{
                background: "#F0FDF4",
                border: "2px solid #BBF7D0",
                borderRadius: 24,
                padding: "24px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ fontSize: 22, color: "#166534", fontWeight: 600 }}>
                GPay / PhonePe / Paytm / Netbanking
              </div>
              <div
                style={{
                  background: "#16A34A",
                  color: "#FFFFFF",
                  padding: "8px 18px",
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: 18,
                }}
              >
                ₹0 Platform Fee
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   ACT 5: BRAND LOCKUP & CTA ("business-online.in")
   ========================================================================= */
const Act5BrandCTA: React.FC<{ frame: number; fps: number; colors: any }> = ({
  frame,
  fps,
  colors,
}) => {
  const enter = spring({ frame, fps, config: { damping: 15 } });

  // Continuous subtle motion to eliminate dead holds (VectorLab Rule)
  const continuousDrift = interpolate(frame, [0, 170], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });
  const buttonPulse = 1.0 + Math.sin(frame / 10) * 0.025;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 80px",
        textAlign: "center",
        transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px) scale(${continuousDrift})`,
        opacity: enter,
      }}
    >
      {/* Brand Icon & Title */}
      <div
        style={{
          width: 90,
          height: 90,
          borderRadius: 28,
          background: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
          marginBottom: 28,
        }}
      >
        <Globe size={48} color="#FFFFFF" />
      </div>

      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: colors.grayMuted,
          letterSpacing: 1.5,
          marginBottom: 12,
        }}
      >
        Business Online by Parinay Technologies
      </div>

      <h1
        style={{
          fontSize: 66,
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: -2,
          color: colors.dark,
          maxWidth: 900,
          margin: "0 0 24px 0",
        }}
      >
        Apne business ko do apna official online address.
      </h1>

      <p
        style={{
          fontSize: 28,
          fontWeight: 500,
          color: "#475569",
          maxWidth: 820,
          lineHeight: 1.4,
          margin: "0 0 44px 0",
        }}
      >
        Clean digital presence aur cloud workspace — creators aur business owners
        ke liye.
      </p>

      {/* Main CTA Button with gentle breathing pulse */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: "#0F172A",
          color: "#FFFFFF",
          padding: "24px 54px",
          borderRadius: 28,
          fontSize: 30,
          fontWeight: 800,
          transform: `scale(${buttonPulse})`,
          boxShadow:
            "0 24px 60px -12px rgba(15,23,42,0.35), 0 0 0 1px rgba(255,255,255,0.1)",
        }}
      >
        <span>Get Started</span>
        <ArrowRight size={32} />
      </div>

      {/* Website Domain Pill */}
      <div
        style={{
          marginTop: 32,
          fontSize: 26,
          fontWeight: 700,
          color: "#2563EB",
          background: "#EFF6FF",
          padding: "12px 28px",
          borderRadius: 20,
        }}
      >
        🌐 business-online.in
      </div>
    </div>
  );
};
