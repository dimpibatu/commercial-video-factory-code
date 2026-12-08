import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CheckCircle2,
  CreditCard,
  Search,
  Send,
  Sparkles,
  UploadCloud,
  Zap,
} from "lucide-react";
import {
  BEZIER_EDITORIAL,
  BEZIER_SNAPPY,
  CalloutArrow,
  EditorialCard,
  HighlightRing,
  IPhone16Chassis,
  SAFE_BOTTOM,
  TouchTapIndicator,
} from "../remotion-kit";
import "../styles.css";

const SHOWCASE_DURATION = 150; // 5s @ 30fps

// ============================================================================
// 1. ShowcaseLightA — Editorial Paper SaaS (#FAF9F6)
// ============================================================================
export const ShowcaseLightA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const card1Progress = spring({
    frame: frame - 14,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });
  const card2Progress = spring({
    frame: frame - 34,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });
  const card3Progress = spring({
    frame: frame - 54,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const metricProgress = interpolate(frame, [52, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  const galleryCount = Math.round(
    interpolate(frame, [54, 105], [0, 1240], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: BEZIER_EDITORIAL,
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FAF9F6",
        overflow: "hidden",
      }}
    >
      {/* Subtle Light Editorial Dot Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
          opacity: 0.65,
        }}
      />

      {/* Warm Soft Top Ambient Glow */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244, 63, 94, 0.08) 0%, rgba(250, 249, 246, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Safe-Zone Content Container (y <= SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 68,
          right: 68,
          height: SAFE_BOTTOM - 96,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Brand Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 36,
            opacity: headerProgress,
            transform: `translateY(${(1 - headerProgress) * 18}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: "1px solid #EAE6E1",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#F43F5E",
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 20,
                fontWeight: 700,
                color: "#0F172A",
                letterSpacing: "0.02em",
              }}
            >
              INSTANTGALLERY
            </span>
          </div>

          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              fontWeight: 600,
              color: "#64748B",
            }}
          >
            WORKFLOW // 2026
          </span>
        </div>

        {/* Editorial Headline */}
        <div
          style={{
            marginBottom: 48,
            opacity: headerProgress,
            transform: `translateY(${(1 - headerProgress) * 24}px)`,
          }}
        >
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#0F172A",
            }}
          >
            Deliver wedding photos{" "}
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#F43F5E",
                fontSize: 82,
              }}
            >
              instantly.
            </span>
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: "'Inter', sans-serif",
              fontSize: 26,
              fontWeight: 500,
              color: "#475569",
              lineHeight: 1.4,
            }}
          >
            Zero messy Drive links. Guests find their own shots in one tap.
          </div>
        </div>

        {/* Staggered Editorial Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <EditorialCard
            step="01"
            title="Upload Full Album"
            subtitle="Drop 2,000+ high-res event photos in 30 seconds."
            icon={<UploadCloud size={34} strokeWidth={2.2} />}
            accentColor="#F43F5E"
            accentBg="#FFF1F2"
            progress={card1Progress}
          />

          <EditorialCard
            step="02"
            title="AI Face-Match"
            subtitle="Every guest scans a QR selfie to unlock their own feed."
            icon={<Sparkles size={34} strokeWidth={2.2} />}
            accentColor="#F43F5E"
            accentBg="#FFF1F2"
            progress={card2Progress}
          />

          <EditorialCard
            step="03"
            title="Instant UPI Unlock"
            subtitle="Monetize high-res prints & VIP downloads automatically."
            icon={<CreditCard size={34} strokeWidth={2.2} />}
            accentColor="#F43F5E"
            accentBg="#FFF1F2"
            progress={card3Progress}
          />
        </div>

        {/* Bottom Metric Strip (inside SAFE_BOTTOM) */}
        <div
          style={{
            marginTop: 34,
            padding: "26px 32px",
            borderRadius: 28,
            backgroundColor: "#FFFFFF",
            border: "1px solid #EAE6E1",
            boxShadow: "0 16px 40px rgba(15, 23, 42, 0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: metricProgress,
            transform: `translateY(${(1 - metricProgress) * 24}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 700,
                color: "#F43F5E",
                letterSpacing: "0.05em",
                marginBottom: 4,
              }}
            >
              LIVE DELIVERY SPEED
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 24,
                fontWeight: 600,
                color: "#0F172A",
              }}
            >
              Photos matched &amp; delivered
            </div>
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 48,
              fontWeight: 700,
              color: "#0F172A",
              letterSpacing: "-0.03em",
            }}
          >
            {galleryCount.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Animated Highlight Ring on Live Metric */}
      <HighlightRing
        frame={frame}
        startFrame={62}
        duration={18}
        x={795}
        y={936}
        width={215}
        height={90}
        color="#F43F5E"
        strokeWidth={3.5}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. ShowcaseLightB — Flat 2D Real-World Product Demo (#FFFFFF)
// ============================================================================
export const ShowcaseLightB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const phoneSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const popCardProgress = spring({
    frame: frame - 42,
    fps,
    config: { damping: 15, stiffness: 140, mass: 0.85 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      {/* Soft Pure-Light Ambient Radial Tint */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: "50%",
          transform: "translateX(-50%)",
          width: 920,
          height: 920,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(79, 70, 229, 0.06) 0%, rgba(244, 63, 94, 0.04) 45%, rgba(255, 255, 255, 0) 72%)",
          pointerEvents: "none",
        }}
      />

      {/* Top Headline (y = 84..310) */}
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 68,
          right: 68,
          opacity: headlineProgress,
          transform: `translateY(${(1 - headlineProgress) * 20}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "#EEF2FF",
            border: "1px solid #C7D2FE",
            marginBottom: 18,
          }}
        >
          <Zap size={18} color="#4F46E5" />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 18,
              fontWeight: 700,
              color: "#4F46E5",
            }}
          >
            INSTANTGALLERY STUDIO
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: "#0F172A",
          }}
        >
          One link.{" "}
          <span
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              color: "#4F46E5",
              fontSize: 72,
            }}
          >
            Zero friction.
          </span>
        </div>
      </div>

      {/* Flat 2D Real Hardware iPhone 16 Pro (bounded above SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: 112,
          opacity: phoneSpring,
          transform: `translateY(${(1 - phoneSpring) * 44}px)`,
        }}
      >
        <IPhone16Chassis width={560} finish="natural_titanium" statusBarTheme="dark">
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#F8FAFC",
              padding: "68px 20px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              boxSizing: "border-box",
            }}
          >
            {/* Real Shipped App Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Img
                  src={staticFile("images/gallery/client_avatar.jpg")}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    objectFit: "cover",
                    border: "1.5px solid #E2E8F0",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#0F172A",
                      lineHeight: 1.15,
                    }}
                  >
                    Aarav &amp; Meera
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#64748B",
                    }}
                  >
                    Nov 24 · 1,240 photos · 4K HDR
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 999,
                  backgroundColor: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  color: "#059669",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                ● LIVE
              </div>
            </div>

            {/* Real iOS Search Bar + Filter Chips */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 14,
                padding: "10px 14px",
                boxShadow: "0 2px 6px rgba(15, 23, 42, 0.03)",
              }}
            >
              <Search size={17} color="#64748B" />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#94A3B8",
                }}
              >
                Find your photos by selfie or event...
              </span>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              {[
                { name: "All Events", active: true },
                { name: "Mehendi", active: false },
                { name: "Sangeet", active: false },
                { name: "Varmala", active: false },
              ].map((chip) => (
                <div
                  key={chip.name}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    backgroundColor: chip.active ? "#0F172A" : "#FFFFFF",
                    border: chip.active ? "1px solid #0F172A" : "1px solid #E2E8F0",
                    color: chip.active ? "#FFFFFF" : "#475569",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  {chip.name}
                </div>
              ))}
            </div>

            {/* Real 2x2 Wedding Photo Album Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                flex: 1,
              }}
            >
              {[
                {
                  label: "Mehendi",
                  count: "248",
                  img: "images/gallery_v4/01_mehendi.jpg",
                  tag: "AI SORTED",
                },
                {
                  label: "Sangeet",
                  count: "412",
                  img: "images/gallery_v4/05_sangeet.jpg",
                  tag: "4K RAW",
                },
                {
                  label: "Varmala",
                  count: "310",
                  img: "images/gallery_v4/02_varmala.jpg",
                  tag: "FAVORITES",
                },
                {
                  label: "Pheras",
                  count: "270",
                  img: "images/gallery_v4/03_pheras.jpg",
                  tag: "READY",
                },
              ].map((tile) => (
                <div
                  key={tile.label}
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    border: "1px solid rgba(15, 23, 42, 0.08)",
                    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
                  }}
                >
                  <Img
                    src={staticFile(tile.img)}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  {/* Scrim for guaranteed text contrast */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15,23,42,0.12) 0%, rgba(15,23,42,0.0) 40%, rgba(15,23,42,0.84) 100%)",
                    }}
                  />
                  {/* Top-right Tag */}
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      padding: "4px 9px",
                      borderRadius: 999,
                      backgroundColor: "rgba(255, 255, 255, 0.92)",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#0F172A",
                    }}
                  >
                    {tile.tag}
                  </div>
                  {/* Bottom Album Title & Count */}
                  <div
                    style={{
                      position: "absolute",
                      left: 14,
                      right: 14,
                      bottom: 12,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 20,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 1.15,
                      }}
                    >
                      {tile.label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "rgba(255, 255, 255, 0.85)",
                      }}
                    >
                      {tile.count} photos
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Primary CTA Button */}
            <div
              style={{
                height: 62,
                borderRadius: 18,
                backgroundColor: "#4F46E5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 12px 24px rgba(79, 70, 229, 0.28)",
              }}
            >
              <Send size={20} color="#FFFFFF" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                Send Gallery to Guests
              </span>
            </div>
          </div>
        </IPhone16Chassis>
      </div>

      {/* Floating Pop-out UI Card */}
      <div
        style={{
          position: "absolute",
          top: 560,
          right: 64,
          width: 340,
          padding: "24px 26px",
          borderRadius: 26,
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 24px 54px rgba(15, 23, 42, 0.12)",
          opacity: popCardProgress,
          transform: `translateX(${(1 - popCardProgress) * 40}px) scale(${0.92 + popCardProgress * 0.08})`,
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: "#ECFDF5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#059669",
            }}
          >
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 15,
                fontWeight: 700,
                color: "#059669",
              }}
            >
              FACE MATCH READY
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 24,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              99.4% Accuracy
            </div>
          </div>
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 20,
            fontWeight: 500,
            color: "#475569",
            lineHeight: 1.35,
          }}
        >
          412 guests notified automatically via WhatsApp.
        </div>
      </div>

      {/* Animated SVG CalloutArrow pointing directly to the CTA button */}
      <CalloutArrow
        frame={frame}
        startFrame={58}
        duration={20}
        x={585}
        y={1195}
        width={280}
        height={165}
        pathD="M 240 20 Q 170 115 24 145"
        tipX={24}
        tipY={145}
        tipAngle={165}
        label="1-TAP SEND"
        labelX={120}
        labelY={-26}
        color="#4F46E5"
        strokeWidth={4}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. ShowcaseLightC — Kinetic Script-to-UI Explainer (#F8FAFC)
// ============================================================================
export const ShowcaseLightC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Kinetic Hook Reveal (frames 0..24)
  const hookProgress = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  // Action Panel (left/top) & Outcome Panel (right/bottom)
  const actionSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.85 },
  });

  // Tap fires at frame 55 -> Outcome transforms immediately
  const tapFrame = 55;
  const outcomeSpring = spring({
    frame: frame - tapFrame,
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });

  const progressBarPct = interpolate(frame, [tapFrame, tapFrame + 32], [18, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const subtleMotion = interpolate(frame, [0, SHOWCASE_DURATION], [0, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Subtle Top Alabaster Accent Strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: "linear-gradient(90deg, #F43F5E 0%, #4F46E5 100%)",
        }}
      />

      {/* Safe-Zone Container (y <= SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 88,
          left: 64,
          right: 64,
          height: SAFE_BOTTOM - 88,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Kinetic Hook */}
        <div
          style={{
            marginBottom: 42,
            opacity: hookProgress,
            transform: `translateY(${(1 - hookProgress) * 26}px)`,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 20,
              fontWeight: 700,
              color: "#F43F5E",
              letterSpacing: "0.06em",
              marginBottom: 14,
            }}
          >
            INSTANTGALLERY // ACTION → OUTCOME
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#0F172A",
            }}
          >
            Tap once.{" "}
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#4F46E5",
                fontSize: 78,
              }}
            >
              Every guest
            </span>{" "}
            gets their photos.
          </div>
        </div>

        {/* Action Card */}
        <div
          style={{
            position: "relative",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            borderRadius: 32,
            padding: "32px 36px",
            boxShadow: "0 18px 44px rgba(15, 23, 42, 0.06)",
            opacity: actionSpring,
            transform: `translateY(${(1 - actionSpring) * 30 + subtleMotion * 0.4}px)`,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 22,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 700,
                color: "#475569",
              }}
            >
              01 / PHOTOGRAPHER ACTION
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 700,
                color: "#4F46E5",
                backgroundColor: "#EEF2FF",
                padding: "6px 14px",
                borderRadius: 999,
              }}
            >
              1,240 RAWs
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#0F172A",
                  marginBottom: 6,
                }}
              >
                Publish &amp; Face-Match
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 22,
                  fontWeight: 500,
                  color: "#475569",
                }}
              >
                Auto-sorts guests &amp; sends WhatsApp links
              </div>
            </div>

            {/* Target CTA Pill */}
            <div
              style={{
                padding: "20px 32px",
                borderRadius: 20,
                backgroundColor: frame >= tapFrame ? "#059669" : "#4F46E5",
                color: "#FFFFFF",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 24,
                fontWeight: 700,
                boxShadow: "0 12px 26px rgba(79, 70, 229, 0.25)",
                whiteSpace: "nowrap",
                transform:
                  frame >= tapFrame && frame < tapFrame + 8 ? "scale(0.95)" : "scale(1)",
              }}
            >
              {frame >= tapFrame ? "Published ✓" : "Publish Now"}
            </div>
          </div>

          {/* Mobile TouchTapIndicator on the CTA */}
          <TouchTapIndicator
            frame={frame}
            tapFrame={tapFrame}
            x={785}
            y={128}
            color="rgba(79, 70, 229, 0.9)"
          />
        </div>

        {/* Outcome Split Reveal Card */}
        <div
          style={{
            position: "relative",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            borderRadius: 32,
            padding: "34px 36px",
            boxShadow: "0 20px 48px rgba(15, 23, 42, 0.07)",
            opacity: interpolate(frame, [26, 42], [0.35, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${(1 - outcomeSpring) * 14}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18,
                fontWeight: 700,
                color: "#059669",
              }}
            >
              02 / INSTANT OUTCOME
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 22,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              {Math.round(progressBarPct)}% COMPLETE
            </span>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 16,
              borderRadius: 999,
              backgroundColor: "#F1F5F9",
              overflow: "hidden",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: `${progressBarPct}%`,
                height: "100%",
                borderRadius: 999,
                background: "linear-gradient(90deg, #4F46E5 0%, #059669 100%)",
              }}
            />
          </div>

          {/* Two Outcome Stat Pills */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div
              style={{
                padding: "22px 24px",
                borderRadius: 22,
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#64748B",
                  marginBottom: 6,
                }}
              >
                DELIVERY TIME
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 42,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                1.8 sec
              </div>
            </div>

            <div
              style={{
                padding: "22px 24px",
                borderRadius: 22,
                backgroundColor: "#FFF1F2",
                border: "1px solid #FECDD3",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#F43F5E",
                  marginBottom: 6,
                }}
              >
                UPI CONVERSION
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 42,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                3.4× higher
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Highlight Ring on Outcome Conversion */}
      <HighlightRing
        frame={frame}
        startFrame={62}
        duration={18}
        x={548}
        y={726}
        width={316}
        height={82}
        color="#F43F5E"
        strokeWidth={3.5}
      />
    </AbsoluteFill>
  );
};
