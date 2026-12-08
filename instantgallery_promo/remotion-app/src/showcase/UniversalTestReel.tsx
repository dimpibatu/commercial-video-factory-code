import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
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
  UploadCloud,
  Zap,
} from "lucide-react";
import {
  AnimatedBeam,
  AudioCueSequence,
  BEZIER_EDITORIAL,
  BEZIER_SNAPPY,
  BorderBeamCard,
  DynamicIslandConfig,
  IPhone16Chassis,
  NumberTicker,
  SAFE_BOTTOM,
  TouchTapIndicator,
  VoiceoverTimestamps,
  findWordFrame,
} from "../remotion-kit";
import voTimestampsData from "../../../../studio_assets/audio/voiceover/vo_timestamps.json";
import "../styles.css";

export const UNIVERSAL_TEST_DURATION = 720; // 24.0s @ 30fps

const VO_WORDS = (voTimestampsData as VoiceoverTimestamps).words ?? [];
const VO_OFFSET = 6;
const FPS = 30;

// Deterministic voice-aligned beat frames (global timeline)
const BEAT_DRIVE_WORD = findWordFrame(VO_WORDS, "द्राइब", FPS, VO_OFFSET);
const BEAT_MEET_IG = findWordFrame(VO_WORDS, "मीट", FPS, VO_OFFSET);
const BEAT_SELFIE_CLICK = findWordFrame(VO_WORDS, "सेल्फी", FPS, VO_OFFSET);
const BEAT_AI_MATCH = findWordFrame(VO_WORDS, "A", FPS, VO_OFFSET);
const BEAT_ZERO_APP = findWordFrame(VO_WORDS, "जीरो", FPS, VO_OFFSET);
const BEAT_ZERO_COMP = findWordFrame(VO_WORDS, "कंप्रेशिन", FPS, VO_OFFSET);
const BEAT_STUDIO_BRAND = findWordFrame(VO_WORDS, "बिल्टिन", FPS, VO_OFFSET);
const BEAT_TRY_CTA = findWordFrame(VO_WORDS, "त्राइ", FPS, VO_OFFSET);

const surfaceCardStyle: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #EAE6E1",
  borderRadius: 28,
  boxShadow: "0 14px 36px rgba(15, 23, 42, 0.06)",
  boxSizing: "border-box",
};

// ============================================================================
// ACT 1 (0..165 | 0.0s–5.5s): Editorial Paper Hook (ShowcaseLightA)
// ============================================================================
const Act1EditorialHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const card1Spring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const card2Spring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const uploadPct = Math.round(
    interpolate(frame, [10, 140], [15, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const swapStart = Math.max(58, Math.min(95, BEAT_DRIVE_WORD - 8));
  const swapPhase = interpolate(frame, [swapStart, swapStart + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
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
      <div
        style={{
          position: "absolute",
          top: -160,
          left: "50%",
          transform: "translateX(-50%)",
          width: 920,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244, 63, 94, 0.09) 0%, rgba(250, 249, 246, 0) 70%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          height: SAFE_BOTTOM - 96,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 36,
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 16}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 22px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: "1px solid #EAE6E1",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#F43F5E",
              }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 26,
                fontWeight: 700,
                color: "#0F172A",
              }}
            >
              INSTANTGALLERY
            </span>
          </div>

          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 26,
              fontWeight: 600,
              color: "#475569",
            }}
          >
            STUDIO // 2026
          </span>
        </div>

        {/* Editorial Headline */}
        <div
          style={{
            marginBottom: 42,
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              color: "#0F172A",
            }}
          >
            1,000+ wedding photos...{" "}
            <span
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#F43F5E",
                fontSize: 82,
              }}
            >
              still on Drive?
            </span>
          </div>
        </div>

        {/* Cards inside Center ROI */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              ...surfaceCardStyle,
              padding: "28px 32px",
              opacity: card1Spring,
              transform: `translateY(${(1 - card1Spring) * 32}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: "#FFF1F2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <UploadCloud size={32} color="#F43F5E" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 34,
                      fontWeight: 800,
                      color: "#0F172A",
                    }}
                  >
                    Aarav &amp; Meera — 4K RAW
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 30,
                      fontWeight: 600,
                      color: "#475569",
                      marginTop: 4,
                    }}
                  >
                    <NumberTicker
                      frame={frame}
                      startValue={120}
                      value={1240}
                      startFrame={10}
                      duration={130}
                      suffix=" photos indexed"
                    />
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#F43F5E",
                }}
              >
                {uploadPct}%
              </div>
            </div>

            <div
              style={{
                width: "100%",
                height: 16,
                borderRadius: 999,
                backgroundColor: "#F1F5F9",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${uploadPct}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #F43F5E 0%, #4F46E5 100%)",
                }}
              />
            </div>
          </div>

          {/* Center-ROI State Transition Card */}
          <div style={{ position: "relative", height: 340 }}>
            {/* State A (f=0..65): Drive Problem */}
            <div
              style={{
                ...surfaceCardStyle,
                position: "absolute",
                inset: 0,
                padding: "32px 34px",
                opacity: card2Spring * (1 - swapPhase),
                transform: `translateY(${(1 - card2Spring) * 28 - swapPhase * 24}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#DC2626",
                    backgroundColor: "#FEF2F2",
                    padding: "8px 16px",
                    borderRadius: 999,
                  }}
                >
                  OLD WAY // GOOGLE DRIVE
                </span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 26, color: "#64748B" }}>
                  ZIP_004.zip
                </span>
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 38, fontWeight: 800, color: "#0F172A" }}>
                Slow downloads &amp; lost guests
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 28, color: "#475569" }}>
                Guests scroll through 1,200+ unsorted files...
              </div>
            </div>

            {/* State B (f=swapStart..165): InstantGallery Live Hero Reveal */}
            <BorderBeamCard
              frame={frame}
              active={swapPhase > 0.7}
              colorFrom="#4F46E5"
              colorTo="#059669"
              borderRadius={28}
              style={{
                position: "absolute",
                inset: 0,
                padding: 18,
                opacity: swapPhase,
                transform: `translateY(${(1 - swapPhase) * 30}px) scale(${0.96 + swapPhase * 0.04})`,
                display: "grid",
                gridTemplateColumns: "1.3fr 1fr",
                gap: 20,
                overflow: "hidden",
              }}
            >
              <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", height: "100%" }}>
                <Img
                  src={staticFile("images/couple_hero_4k.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${1 + swapPhase * 0.06})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 14,
                    left: 14,
                    padding: "8px 14px",
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.95)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#0F172A",
                  }}
                >
                  4K LIVE
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "12px 6px" }}>
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 26, fontWeight: 700, color: "#4F46E5" }}>
                    INSTANTGALLERY
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 36, fontWeight: 800, color: "#0F172A", lineHeight: 1.12, marginTop: 10 }}>
                    AI Face-Matched Delivery
                  </div>
                </div>
                <div
                  style={{
                    padding: "12px 18px",
                    borderRadius: 16,
                    backgroundColor: "#ECFDF5",
                    border: "1px solid #A7F3D0",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#059669",
                  }}
                >
                  01 // READY
                </div>
              </div>
            </BorderBeamCard>
          </div>
        </div>

        {/* Bottom Editorial Photo Preview Strip (above SAFE_BOTTOM) */}
        <div
          style={{
            marginTop: 32,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 18,
            opacity: card2Spring,
          }}
        >
          {[
            "images/gallery_v4/01_mehendi.jpg",
            "images/gallery_v4/05_sangeet.jpg",
            "images/gallery_v4/02_varmala.jpg",
          ].map((img, idx) => (
            <div
              key={img}
              style={{
                height: 240,
                borderRadius: 22,
                overflow: "hidden",
                border: "1px solid #EAE6E1",
                boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Img
                src={staticFile(img)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 2 (165..390 | 5.5s–13.0s): Flat 2D iPhone 16 Pro + AI Selfie Match (ShowcaseLightB)
// ============================================================================
const Act2IPhoneSelfieMatch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.9 },
  });

  const activeTile = Math.floor(frame / 36) % 4;

  const localTapFrame = Math.max(48, Math.min(95, BEAT_SELFIE_CLICK - 165 - 24));
  const localCompactFrame = localTapFrame;
  const localExpandedFrame = Math.max(130, Math.min(185, BEAT_AI_MATCH - 165));

  const matchCardSpring = spring({
    frame: frame - localCompactFrame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.8 },
  });

  const matchedCount = Math.round(
    interpolate(frame, [localCompactFrame + 4, localExpandedFrame], [0, 48], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: BEZIER_EDITORIAL,
    })
  );
  const readyState = frame >= localExpandedFrame;

  const islandProgress = interpolate(
    frame,
    [localCompactFrame, localExpandedFrame],
    [0.18, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const dynamicIsland: DynamicIslandConfig =
    frame < localCompactFrame
      ? { mode: "idle" }
      : frame < localExpandedFrame
      ? {
          mode: "compact",
          progress: islandProgress,
          title: "AI Face-Match",
          tone: "indigo",
          transitionFrame: localCompactFrame,
        }
      : {
          mode: "expanded",
          progress: 1,
          title: "✓ 48 Matched",
          subtitle: "4K Ready · Share Link",
          tone: "emerald",
          transitionFrame: localExpandedFrame,
        };

  const scanLineY = interpolate(frame % 75, [0, 75], [0, 520]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.07) 1.5px, transparent 1.5px)",
          backgroundSize: "30px 30px",
          opacity: 0.6,
        }}
      />

      {/* Top Headline (above phone) */}
      <div
        style={{
          position: "absolute",
          top: 88,
          left: 64,
          right: 64,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 28,
            fontWeight: 700,
            color: "#4F46E5",
            marginBottom: 12,
          }}
        >
          02 // AI SELFIE MATCH
        </div>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 66,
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
              fontWeight: 700,
              color: "#4F46E5",
              fontSize: 84,
            }}
          >
            Instant AI find.
          </span>
        </div>
      </div>

      {/* Flat 2D Real Hardware iPhone 16 Pro (bounded above SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 280,
          left: 56,
          opacity: phoneSpring,
          transform: `translateY(${(1 - phoneSpring) * 40}px)`,
        }}
      >
        <IPhone16Chassis
          width={580}
          finish="natural_titanium"
          statusBarTheme="dark"
          dynamicIsland={dynamicIsland}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#F8FAFC",
              padding: `${interpolate(
                frame,
                [localExpandedFrame, localExpandedFrame + 12],
                [68, 122],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )}px 18px 24px`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              boxSizing: "border-box",
              position: "relative",
            }}
          >
            {/* App Header */}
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
                    width: 52,
                    height: 52,
                    borderRadius: 26,
                    objectFit: "cover",
                    border: "1.5px solid #E2E8F0",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 34,
                      fontWeight: 800,
                      color: "#0F172A",
                      lineHeight: 1.12,
                    }}
                  >
                    Aarav &amp; Meera
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 30,
                      fontWeight: 600,
                      color: "#64748B",
                    }}
                  >
                    1,240 · 4K
                  </div>
                </div>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  color: "#059669",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                LIVE
              </div>
            </div>

            {/* Search Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#FFFFFF",
                border: frame > 75 ? "2.5px solid #4F46E5" : "1px solid #E2E8F0",
                borderRadius: 16,
                padding: "12px 16px",
                boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
              }}
            >
              <Search size={28} color="#4F46E5" />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 32,
                  fontWeight: 700,
                  color: frame > 75 ? "#0F172A" : "#64748B",
                }}
              >
                {frame > 75 ? `Matched: ${matchedCount}` : "Find by selfie..."}
              </span>
            </div>

            {/* Real 2x2 Wedding Photo Album Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                flex: 1,
                position: "relative",
              }}
            >
              {[
                { label: "Mehendi", img: "images/gallery_v4/01_mehendi.jpg" },
                { label: "Sangeet", img: "images/gallery_v4/05_sangeet.jpg" },
                { label: "Varmala", img: "images/gallery_v4/02_varmala.jpg" },
                { label: "Pheras", img: "images/gallery_v4/03_pheras.jpg" },
              ].map((tile, idx) => (
                <div
                  key={tile.label}
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    border:
                      idx === activeTile
                        ? "3px solid #4F46E5"
                        : "1px solid rgba(15, 23, 42, 0.08)",
                    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
                    transform: idx === activeTile ? "scale(1.02)" : "scale(1)",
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
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(15,23,42,0.05) 42%, rgba(15,23,42,0.86) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 12,
                      left: 14,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 40,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    {tile.label}
                  </div>
                </div>
              ))}

              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: scanLineY,
                  height: 4,
                  background:
                    "linear-gradient(90deg, transparent, rgba(79,70,229,0.75), transparent)",
                  pointerEvents: "none",
                }}
              />
            </div>

            {frame >= localTapFrame - 16 && frame <= localTapFrame + 32 && (
              <TouchTapIndicator frame={frame} x={250} y={175} tapFrame={localTapFrame} color="#4F46E5" />
            )}
          </div>
        </IPhone16Chassis>
      </div>

      {/* AnimatedBeam: iPhone 16 Pro -> AI Selfie Match Callout */}
      <AnimatedBeam
        frame={frame}
        startFrame={localCompactFrame}
        duration={26}
        fromX={626}
        fromY={690}
        toX={656}
        toY={635}
        curvature={-28}
        gradientStartColor="#4F46E5"
        gradientStopColor={readyState ? "#059669" : "#F43F5E"}
      />

      {/* Right Floating AI Selfie Match Callout Card */}
      <div
        style={{
          position: "absolute",
          top: 490,
          right: 48,
          width: 376,
          opacity: matchCardSpring,
          transform: `translateX(${(1 - matchCardSpring) * 40}px)`,
        }}
      >
        <BorderBeamCard
          frame={frame}
          active={frame >= localCompactFrame}
          colorFrom="#4F46E5"
          colorTo={readyState ? "#059669" : "#F43F5E"}
          borderRadius={28}
          style={{
            padding: 28,
            backgroundColor: readyState ? "#ECFDF5" : "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <Img
              src={staticFile("images/guest_selfie.jpg")}
              style={{
                width: 74,
                height: 74,
                borderRadius: 37,
                objectFit: "cover",
                border: `3px solid ${readyState ? "#059669" : "#4F46E5"}`,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 26,
                  fontWeight: 700,
                  color: readyState ? "#059669" : "#4F46E5",
                }}
              >
                {readyState ? "✓ LINK READY" : "AI MATCHED"}
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 48,
                  fontWeight: 800,
                  color: "#0F172A",
                  lineHeight: 1.05,
                }}
              >
                <NumberTicker
                  frame={frame}
                  startValue={0}
                  value={48}
                  startFrame={localCompactFrame + 4}
                  duration={Math.max(20, localExpandedFrame - localCompactFrame)}
                  suffix=" Photos"
                />
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 34,
              fontWeight: 700,
              color: readyState ? "#059669" : "#334155",
              lineHeight: 1.25,
            }}
          >
            {readyState ? "Share 4K →" : "0.8s · 4K"}
          </div>
        </BorderBeamCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3 (390..555 | 13.0s–18.5s): Editorial Feature Stack + Revenue
// ============================================================================
const Act3FeatureStack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localZeroApp = Math.max(0, BEAT_ZERO_APP - 390);
  const localZeroComp = Math.max(localZeroApp + 24, BEAT_ZERO_COMP - 390 - 22);
  const localStudioBrand = Math.max(localZeroComp + 24, BEAT_STUDIO_BRAND - 390 - 14);
  const activeIdx = frame < localZeroComp ? 0 : frame < localStudioBrand ? 1 : 2;
  const revenue = Math.round(
    interpolate(frame, [10, 145], [4500, 42500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: BEZIER_EDITORIAL,
    })
  );
  const stepProgress = interpolate(frame, [0, 155], [18, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const items = [
    {
      num: "01",
      title: "Zero App Download",
      desc: "Opens in Safari & Chrome in 0.4s",
      badge: "0.4s LOAD",
      icon: Zap,
      accent: "#4F46E5",
      bg: "#EEF2FF",
    },
    {
      num: "02",
      title: "Zero Compression",
      desc: "Original 4K HDR & RAW quality",
      badge: "4K RAW",
      icon: CheckCircle2,
      accent: "#059669",
      bg: "#ECFDF5",
    },
    {
      num: "03",
      title: "Print & Studio Branding",
      desc: `UPI print orders · ₹${revenue.toLocaleString()}`,
      badge: `₹${Math.round(revenue / 1000)}K+`,
      icon: CreditCard,
      accent: "#F43F5E",
      bg: "#FFF1F2",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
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

      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          height: SAFE_BOTTOM - 96,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 28,
              fontWeight: 700,
              color: "#F43F5E",
            }}
          >
            03 // STUDIO WORKFLOW
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 26,
              fontWeight: 700,
              color: items[activeIdx].accent,
            }}
          >
            STEP {items[activeIdx].num} / 03
          </div>
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: "#0F172A",
            marginBottom: 24,
          }}
        >
          Built for{" "}
          <span
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              color: "#4F46E5",
              fontSize: 78,
            }}
          >
            modern studios.
          </span>
        </div>

        {/* Continuous Workflow Progress Bar */}
        <div
          style={{
            width: "100%",
            height: 12,
            borderRadius: 999,
            backgroundColor: "#E2E8F0",
            overflow: "hidden",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: `${stepProgress}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #4F46E5 0%, #059669 50%, #F43F5E 100%)",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 26,
          }}
        >
          {items.map((item, idx) => {
            const cardSpring = spring({
              frame: frame - idx * 14,
              fps,
              config: { damping: 18, stiffness: 150 },
            });
            const Icon = item.icon;
            const isActive = idx === activeIdx;
            return (
              <BorderBeamCard
                key={item.num}
                frame={frame}
                active={isActive}
                colorFrom={item.accent}
                colorTo="#4F46E5"
                borderRadius={28}
                style={{
                  backgroundColor: isActive ? item.bg : "#FFFFFF",
                  padding: "30px 32px",
                  boxShadow: isActive
                    ? "0 20px 44px rgba(15, 23, 42, 0.12)"
                    : "0 10px 28px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  opacity: cardSpring,
                  transform: `translateY(${(1 - cardSpring) * 28}px) translateX(${isActive ? 16 : 0}px) scale(${isActive ? 1.02 : 0.99})`,
                }}
              >
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: 22,
                    backgroundColor: isActive ? "#FFFFFF" : item.bg,
                    border: `2px solid ${item.accent}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={38} color={item.accent} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 26,
                        fontWeight: 700,
                        color: item.accent,
                      }}
                    >
                      {item.num}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                        fontSize: 34,
                        fontWeight: 800,
                        color: "#0F172A",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 30,
                      fontWeight: 600,
                      color: "#334155",
                      lineHeight: 1.3,
                    }}
                  >
                    {idx === 2 ? (
                      <>
                        UPI print orders ·{" "}
                        <NumberTicker
                          frame={frame}
                          startValue={4500}
                          value={42500}
                          startFrame={10}
                          duration={135}
                          prefix="₹"
                        />
                      </>
                    ) : (
                      item.desc
                    )}
                  </div>
                </div>

                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 999,
                    backgroundColor: isActive ? item.accent : "#F8FAFC",
                    color: isActive ? "#FFFFFF" : "#64748B",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 26,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {item.badge}
                </div>
              </BorderBeamCard>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4 (555..720 | 18.5s–24.0s): Pure Light-Mode Brand Close & CTA
// ============================================================================
const Act4BrandClose: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const ctaSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  const stripSpring = spring({
    frame: frame - 75,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const shimmerX = interpolate(frame % 55, [0, 55], [-220, 620]);
  const ctaIndigo = frame >= 75;
  const finalState = frame >= 120;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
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

      {/* Upper-zone Editorial Header + CTA (y = 96..760, >740px above SAFE_BOTTOM=1500) */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 28,
            fontWeight: 700,
            color: "#4F46E5",
            marginBottom: 20,
            opacity: enterSpring,
          }}
        >
          04 // LAUNCH TODAY
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: "#0F172A",
            marginBottom: 18,
            opacity: enterSpring,
          }}
        >
          Upgrade your{" "}
          <span
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              color: "#F43F5E",
              fontSize: 90,
            }}
          >
            studio today.
          </span>
        </div>

        {/* KPI Pills Row */}
        <div
          style={{
            display: "flex",
            gap: 18,
            marginBottom: 34,
            opacity: enterSpring,
          }}
        >
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 999,
              backgroundColor: "#EEF2FF",
              color: "#4F46E5",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            1,400+ STUDIOS
          </div>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 999,
              backgroundColor: "#FFF1F2",
              color: "#F43F5E",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            4K INSTANT
          </div>
        </div>

        {/* CTA Pill positioned high in the frame (y ~ 530, well above SAFE_BOTTOM = 1500) */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "30px 66px",
            borderRadius: 999,
            backgroundColor: finalState ? "#059669" : ctaIndigo ? "#4F46E5" : "#0F172A",
            color: "#FFFFFF",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 44,
            fontWeight: 800,
            boxShadow: "0 18px 38px rgba(15, 23, 42, 0.2)",
            opacity: ctaSpring,
            transform: `scale(${0.9 + ctaSpring * 0.1 + (finalState ? 0.05 : 0)})`,
            marginBottom: 40,
          }}
        >
          {finalState ? "✓ instantgallery.in" : "Try InstantGallery Free →"}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: shimmerX,
              width: 90,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
              transform: "skewX(-20deg)",
            }}
          />
        </div>

        {/* Decorative Wedding Gallery Strip below CTA (y ~ 680..980, >520px above SAFE_BOTTOM=1500) */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr 1fr",
            gap: 20,
            opacity: stripSpring,
            transform: `translateY(${(1 - stripSpring) * 40}px)`,
          }}
        >
          {[
            "images/gallery_v4/02_varmala.jpg",
            "images/couple_hero_4k.jpg",
            "images/gallery_v4/05_sangeet.jpg",
          ].map((img, idx) => (
            <div
              key={img}
              style={{
                height: idx === 1 ? 280 : 240,
                marginTop: idx === 1 ? 0 : 20,
                borderRadius: 28,
                overflow: "hidden",
                border: "4px solid #FFFFFF",
                boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
              }}
            >
              <Img
                src={staticFile(img)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </div>

      {frame >= 80 && frame <= 140 && (
        <TouchTapIndicator frame={frame} x={540} y={540} tapFrame={105} color="#4F46E5" />
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER COMPOSITION: InstantGalleryUniversalTest (24.0s / 720f @ 30fps)
// ============================================================================
export const InstantGalleryUniversalTest: React.FC = () => {
  const frame = useCurrentFrame();

  const bgmVolume = interpolate(
    frame,
    [0, 15, 145, 165, 180, 375, 390, 405, 540, 560, 685, 720],
    [0.01, 0.035, 0.035, 0.24, 0.035, 0.035, 0.24, 0.035, 0.035, 0.24, 0.16, 0.01],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
      <Audio src={staticFile("audio/bgm.mp3")} volume={bgmVolume} />

      <Sequence from={6} durationInFrames={710}>
        <Audio src={staticFile("audio/universal_test_vo.mp3")} volume={1.0} />
      </Sequence>

      <Sequence from={0} durationInFrames={165}>
        <Act1EditorialHook />
      </Sequence>

      <Sequence from={165} durationInFrames={225}>
        <Act2IPhoneSelfieMatch />
      </Sequence>

      <Sequence from={390} durationInFrames={165}>
        <Act3FeatureStack />
      </Sequence>

      <Sequence from={555} durationInFrames={165}>
        <Act4BrandClose />
      </Sequence>

      <AudioCueSequence src={staticFile("audio/sfx_wav/whoosh.wav")} cueFrame={2} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={16} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={Math.max(36, BEAT_DRIVE_WORD - 8)} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={BEAT_MEET_IG} volume={0.5} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/swipe.wav")} cueFrame={165} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/tap.wav")} cueFrame={Math.max(210, Math.min(260, BEAT_SELFIE_CLICK - 24))} volume={0.75} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={BEAT_SELFIE_CLICK} volume={0.6} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={BEAT_AI_MATCH} volume={0.5} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/whoosh.wav")} cueFrame={390} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={BEAT_ZERO_APP} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={BEAT_ZERO_COMP} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/tap.wav")} cueFrame={475} volume={0.65} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/soft_impact.wav")} cueFrame={555} volume={0.6} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={BEAT_TRY_CTA} volume={0.55} />
    </AbsoluteFill>
  );
};
