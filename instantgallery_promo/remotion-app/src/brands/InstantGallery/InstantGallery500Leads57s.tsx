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
  AlertCircle,
  ArrowRight,
  Award,
  Camera,
  CheckCheck,
  CheckCircle2,
  Eye,
  Globe,
  MessageCircle,
  Phone,
  ScanFace,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import {
  AnimatedBeam,
  AudioCueSequence,
  BEZIER_EDITORIAL,
  BEZIER_SNAPPY,
  BorderBeamCard,
  DynamicIslandConfig,
  HighlightRing,
  IPhone16Chassis,
  NumberTicker,
  SAFE_BOTTOM,
  TouchTapIndicator,
} from "../../remotion-kit";
import "../../styles.css";

export const INSTANTGALLERY_500LEADS_DURATION = 1703; // 56.76s @ 30fps

// Exact 8-Beat Frame Map (30fps) synced to Anika v4 VO
const B01_START = 0;    // 0.00–8.00s   (0..240)
const B02_START = 240;  // 8.00–16.90s  (240..507)
const B03_START = 507;  // 16.90–26.76s (507..803)
const B04_START = 803;  // 26.76–31.48s (803..944)
const B05_START = 944;  // 31.48–36.32s (944..1090)
const B06_START = 1090; // 36.32–43.36s (1090..1301)
const B07_START = 1301; // 43.36–50.98s (1301..1530)
const B08_START = 1530; // 50.98–56.76s (1530..1703)

const cardSurface: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  border: "1px solid #EAE6E1",
  borderRadius: 28,
  boxShadow: "0 14px 36px rgba(15, 23, 42, 0.06)",
  boxSizing: "border-box",
};

const PaperCanvas: React.FC<{
  children: React.ReactNode;
  accentColor?: string;
}> = ({ children, accentColor = "rgba(79, 70, 229, 0.07)" }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15, 23, 42, 0.1) 1.8px, transparent 1.8px)",
          backgroundSize: "32px 32px",
          backgroundPosition: `${frame * 0.8}px ${frame * 0.5}px`,
          opacity: 0.75,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -180,
          left: "50%",
          transform: "translateX(-50%)",
          width: 960,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      {children}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 260,
          transform: `translateX(${((frame * 12) % 1600) - 300}px) skewX(-18deg)`,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(79,70,229,0.05) 50%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 50,
        }}
      />
    </AbsoluteFill>
  );
};

const TopHeader: React.FC<{
  badge: string;
  badgeColor?: string;
  badgeBg?: string;
  headline: React.ReactNode;
}> = ({
  badge,
  badgeColor = "#4F46E5",
  badgeBg = "#EEF2FF",
  headline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 200 },
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 68,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity: interpolate(p, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 22px",
          borderRadius: 999,
          backgroundColor: badgeBg,
          border: `1px solid ${badgeColor}26`,
          color: badgeColor,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          marginBottom: 18,
        }}
      >
        {badge}
      </div>
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.12,
          color: "#0F172A",
          letterSpacing: "-0.025em",
        }}
      >
        {headline}
      </div>
    </div>
  );
};

// Beat 01: Pure Light Editorial Mandap Showcase + 0 -> 500+ Future Clients Ticker
const Beat01MandapHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 200 },
  });

  const subCardSpring = spring({
    frame: Math.max(0, frame - 138),
    fps,
    config: { damping: 24, stiffness: 185 },
  });

  const badgePopSpring = spring({
    frame: Math.max(0, frame - 185),
    fps,
    config: { damping: 18, stiffness: 220 },
  });

  const ceremonies = [
    { src: "images/gallery_v4/01_mehendi.jpg", label: "Mehendi", delay: 8 },
    { src: "images/gallery_v4/02_varmala.jpg", label: "Varmala", delay: 18 },
    { src: "images/gallery_v4/05_sangeet.jpg", label: "Sangeet", delay: 28 },
  ];

  const photoZoom = interpolate(frame, [0, 240], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <PaperCanvas>
      <TopHeader
        badge="1 Shaadi = 500+ Leads"
        badgeColor="#4F46E5"
        badgeBg="#EEF2FF"
        headline={
          <>
            Sirf payment nahi,
            <br />
            <span style={{ color: "#4F46E5" }}>500 naye clients</span>
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 345,
          left: 60,
          right: 60,
          opacity: interpolate(cardSpring, [0, 1], [0.92, 1]),
          transform: `translateY(${interpolate(cardSpring, [0, 1], [12, 0])}px)`,
        }}
      >
        <BorderBeamCard
          frame={frame}
          active
          duration={90}
          borderRadius={32}
          colorFrom="#4F46E5"
          colorTo="#6366F1"
          style={{ padding: "30px 30px" }}
        >
          {/* Card Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: "#EEF2FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Camera size={28} color="#4F46E5" />
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 25,
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "-0.015em",
                }}
              >
                1 Wedding Shoot · 4,128 Photos
              </div>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: "#ECFDF5",
                border: "1px solid rgba(5, 150, 105, 0.2)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#059669",
                flexShrink: 0,
              }}
            >
              <Sparkles size={22} color="#059669" />
              Live AI
            </div>
          </div>

          {/* 3 Real Wedding Ceremony Thumbnails */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 16,
              marginBottom: 26,
            }}
          >
            {ceremonies.map((item) => {
              const thumbSpring = spring({
                frame: Math.max(0, frame - item.delay),
                fps,
                config: { damping: 22, stiffness: 190 },
              });
              return (
                <div
                  key={item.label}
                  style={{
                    position: "relative",
                    height: 390,
                    borderRadius: 22,
                    overflow: "hidden",
                    border: "1px solid #EAE6E1",
                    backgroundColor: "#FAF9F6",
                    opacity: interpolate(thumbSpring, [0, 1], [0.88, 1]),
                    transform: `translateY(${interpolate(
                      thumbSpring,
                      [0, 1],
                      [10, 0]
                    )}px) scale(${interpolate(thumbSpring, [0, 1], [0.97, 1])})`,
                  }}
                >
                  <Img
                    src={staticFile(item.src)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center 22%",
                      transform: `scale(${photoZoom})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 12,
                      right: 12,
                      bottom: 12,
                      backgroundColor: "rgba(255, 255, 255, 0.94)",
                      border: "1px solid #EAE6E1",
                      borderRadius: 14,
                      padding: "8px 12px",
                      textAlign: "center",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#0F172A",
                      opacity: interpolate(thumbSpring, [0, 1], [0.6, 1]),
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 500+ Future Clients Waiting Counter */}
          <div
            style={{
              backgroundColor: "#F8FAFC",
              border: frame >= 185 ? "1.5px solid #4F46E5" : "1px solid #E2E8F0",
              borderRadius: 24,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  backgroundColor: "#EEF2FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Users size={36} color="#4F46E5" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#64748B",
                  }}
                >
                  Guests at 1 Wedding
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#0F172A",
                    display: "flex",
                    alignItems: "baseline",
                    gap: 10,
                    lineHeight: 1.15,
                  }}
                >
                  <NumberTicker
                    frame={frame}
                    startValue={0}
                    value={500}
                    startFrame={45}
                    duration={140}
                    suffix="+"
                    style={{ minWidth: 138 }}
                  />
                  <span style={{ fontSize: 26, fontWeight: 700, color: "#4F46E5" }}>
                    Future Clients Waiting
                  </span>
                </div>
              </div>
            </div>
            <ArrowRight size={30} color="#4F46E5" />
          </div>
        </BorderBeamCard>
      </div>

      {/* Bottom Lead Opportunity Insight Strip (strictly above SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 1085,
          left: 60,
          right: 60,
          ...cardSurface,
          padding: "24px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: interpolate(subCardSpring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(subCardSpring, [0, 1], [22, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              backgroundColor: "#EEF2FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Award size={30} color="#4F46E5" />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 26,
                fontWeight: 800,
                color: "#0F172A",
              }}
            >
              Har guest ek potential booking hai
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                color: "#64748B",
                marginTop: 2,
              }}
            >
              Smart delivery = zero-cost word of mouth
            </div>
          </div>
        </div>
        <div
          style={{
            opacity: interpolate(badgePopSpring, [0, 1], [0.25, 1]),
            transform: `scale(${interpolate(badgePopSpring, [0, 1], [0.85, 1])})`,
          }}
        >
          <CheckCircle2 size={32} color="#059669" />
        </div>
      </div>
    </PaperCanvas>
  );
};

// Beat 02: Third-party app problem (unknown bot + generic link)
const Beat02ThirdPartyProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phoneIn = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 170 },
  });

  return (
    <PaperCanvas accentColor="rgba(225, 29, 72, 0.08)">
      <TopHeader
        badge="The Third-Party Trap"
        badgeColor="#E11D48"
        badgeBg="#FFF1F2"
        headline={
          <>
            Guest ko <span style={{ color: "#E11D48" }}>wo app</span> yaad
            <br />
            rehta hai, tum nahi!
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(phoneIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(phoneIn, [0, 1], [36, 0])}px) scale(${interpolate(
            frame,
            [0, 267],
            [1.0, 1.035],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        <IPhone16Chassis
          width={530}
          height={1090}
          finish="natural_titanium"
          dynamicIsland={{ mode: "compact" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#EFEAE2",
              display: "flex",
              flexDirection: "column",
              paddingTop: 72,
            }}
          >
            {/* WhatsApp Header */}
            <div
              style={{
                backgroundColor: "#F8FAFC",
                padding: "16px 20px",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  backgroundColor: "#CBD5E1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AlertCircle size={24} color="#475569" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#0F172A",
                  }}
                >
                  SomePhotoApp Bot
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 18,
                    color: "#64748B",
                  }}
                >
                  +91 80000 12345 (Unknown)
                </div>
              </div>
            </div>

            {/* Chat Bubble */}
            <div style={{ padding: 24, position: "relative" }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 20,
                  padding: "20px 22px",
                  boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 22,
                    color: "#0F172A",
                    lineHeight: 1.45,
                    marginBottom: 14,
                  }}
                >
                  Your wedding photos are ready! View them on{" "}
                  <strong style={{ color: "#E11D48" }}>SomePhotoApp</strong>:
                </div>
                <div
                  style={{
                    backgroundColor: "#FFF1F2",
                    border: "1px solid #FECDD3",
                    borderRadius: 12,
                    padding: "12px 16px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 20,
                    color: "#BE123C",
                    fontWeight: 600,
                  }}
                >
                  couple-by-someapp.ai/7x9k
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 18,
                    color: "#94A3B8",
                    textAlign: "right",
                  }}
                >
                  10:42 AM
                </div>
              </div>

              {frame >= 65 && (
                <HighlightRing
                  frame={frame}
                  startFrame={65}
                  duration={45}
                  x={265}
                  y={168}
                  width={430}
                  height={72}
                  color="#E11D48"
                  strokeWidth={4}
                />
              )}

              {frame >= 85 && (
                <div
                  style={{
                    marginTop: 28,
                    backgroundColor: "#FFF1F2",
                    border: "2px solid #FB7185",
                    borderRadius: 18,
                    padding: "20px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    color: "#BE123C",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    boxShadow: "0 10px 24px rgba(225, 29, 72, 0.14)",
                  }}
                >
                  <AlertCircle size={28} color="#E11D48" />
                  <span>0% Brand Recall · Guest forgets you</span>
                </div>
              )}

              {frame >= 170 && (
                <div
                  style={{
                    marginTop: 18,
                    backgroundColor: "#E11D48",
                    borderRadius: 18,
                    padding: "20px 22px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    color: "#FFFFFF",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    boxShadow: "0 12px 28px rgba(225, 29, 72, 0.28)",
                  }}
                >
                  <span>Next Wedding Lead Lost</span>
                  <span>→ SomePhotoApp</span>
                </div>
              )}
            </div>
          </div>
        </IPhone16Chassis>
      </div>

      {frame >= 85 && (
        <div
          style={{
            position: "absolute",
            top: 1080,
            left: 60,
            right: 60,
            backgroundColor: "#FFF1F2",
            border: "2.5px solid #E11D48",
            borderRadius: 22,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#BE123C",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            boxShadow: "0 16px 36px rgba(225, 29, 72, 0.18)",
          }}
        >
          <AlertCircle size={32} color="#E11D48" />
          <span>0% Brand Recall · Guest forgets your studio</span>
        </div>
      )}

      {frame >= 170 && (
        <div
          style={{
            position: "absolute",
            top: 1210,
            left: 60,
            right: 60,
            backgroundColor: "#E11D48",
            borderRadius: 22,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#FFFFFF",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            boxShadow: "0 18px 40px rgba(225, 29, 72, 0.32)",
          }}
        >
          <span>Next Wedding Lead Lost</span>
          <span>→ SomePhotoApp</span>
        </div>
      )}
    </PaperCanvas>
  );
};

// Beat 03: InstantGallery Self-WhatsApp + DynamicIsland + AnimatedBeam
const Beat03SelfWhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isExpanded = frame >= 75 && frame < 195;
  const islandConfig: DynamicIslandConfig = isExpanded
    ? {
        mode: "expanded",
        title: frame >= 135 ? "48 Photos Matched" : "Scanning Selfie...",
        subtitle: "InstantGallery AI",
        progress: interpolate(frame, [75, 135], [0.15, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }
    : { mode: "compact" };

  const replySpring = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 20, stiffness: 190 },
  });

  return (
    <PaperCanvas accentColor="rgba(16, 185, 129, 0.08)">
      <TopHeader
        badge="Ab Game Palto"
        badgeColor="#059669"
        badgeBg="#ECFDF5"
        headline={
          <>
            Seedha <span style={{ color: "#059669" }}>TUMHARE</span> apne
            <br />
            WhatsApp number se
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(frame, [0, 296], [1.0, 1.035], {
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        <IPhone16Chassis
          width={530}
          height={1090}
          finish="natural_titanium"
          dynamicIsland={islandConfig}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#EFEAE2",
              display: "flex",
              flexDirection: "column",
              paddingTop: 72,
              position: "relative",
            }}
          >
            {/* Branded WhatsApp Header */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "16px 20px",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  backgroundColor: "#4F46E5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Camera size={24} color="#FFFFFF" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#0F172A",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  Rahul Photography
                  <ShieldCheck size={20} color="#059669" />
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 18,
                    color: "#059669",
                    fontWeight: 600,
                  }}
                >
                  Your Own WhatsApp Number
                </div>
              </div>
            </div>

            {/* Guest Selfie Sent */}
            <div style={{ padding: "20px 24px", display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  backgroundColor: "#DCF8C6",
                  borderRadius: 20,
                  padding: 12,
                  width: 240,
                  boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
                  position: "relative",
                }}
              >
                <Img
                  src={staticFile("images/guest_selfie.jpg")}
                  style={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                    borderRadius: 14,
                  }}
                />
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 19,
                    color: "#0F172A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>My Selfie</span>
                  <CheckCheck size={18} color="#0284C7" />
                </div>
                {frame >= 25 && frame < 75 && (
                  <TouchTapIndicator frame={frame} x={120} y={110} tapFrame={25} />
                )}
              </div>
            </div>

            {/* Animated Beam */}
            {frame >= 100 && (
              <AnimatedBeam
                frame={frame}
                startFrame={100}
                duration={55}
                fromX={350}
                fromY={360}
                toX={180}
                toY={470}
              />
            )}

            {/* InstantGallery Branded Reply */}
            <div
              style={{
                padding: "0 24px",
                opacity: interpolate(replySpring, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(replySpring, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 20,
                  padding: "20px 22px",
                  boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                  border: "1px solid #D1FAE5",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#059669",
                    marginBottom: 8,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <ScanFace size={22} color="#059669" />
                  48 Photos Found!
                </div>
                <div
                  style={{
                    backgroundColor: "#EEF2FF",
                    border: "1px solid #C7D2FE",
                    borderRadius: 12,
                    padding: "12px 16px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 20,
                    color: "#4338CA",
                    fontWeight: 700,
                  }}
                >
                  rahul.instantgallery.in
                </div>
              </div>
            </div>
          </div>
        </IPhone16Chassis>
      </div>

    </PaperCanvas>
  );
};

// Beat 04: 100 to 500 Contacts Saved
const Beat04ContactsSaved: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 180 },
  });

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.08)">
      <TopHeader
        badge="Automatic Contact Book"
        badgeColor="#4F46E5"
        badgeBg="#EEF2FF"
        headline={
          <>
            100 se <span style={{ color: "#4F46E5" }}>500 mehmaan</span>
            <br />
            number save karenge
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 340,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(cardIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(cardIn, [0, 1], [30, 0])}px) scale(${interpolate(
            frame,
            [0, 141],
            [1.0, 1.035],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        <IPhone16Chassis
          width={530}
          height={1080}
          finish="natural_titanium"
          dynamicIsland={{ mode: "compact" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#F8FAFC",
              padding: "96px 28px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: "50%",
                backgroundColor: "#4F46E5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 12px 28px rgba(79, 70, 229, 0.25)",
              }}
            >
              <Camera size={52} color="#FFFFFF" />
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 34,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                Rahul Photography
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  color: "#64748B",
                  marginTop: 6,
                }}
              >
                +91 98765 43210
              </div>
            </div>

            <div
              style={{
                width: "100%",
                backgroundColor: "#4F46E5",
                color: "#FFFFFF",
                borderRadius: 20,
                padding: "18px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 24,
                fontWeight: 700,
                position: "relative",
              }}
            >
              <UserPlus size={26} color="#FFFFFF" />
              Add to Contacts
              {frame >= 20 && frame < 70 && (
                <TouchTapIndicator frame={frame} x={220} y={32} tapFrame={20} />
              )}
            </div>

            <div
              style={{
                width: "100%",
                ...cardSurface,
                padding: "24px",
                textAlign: "center",
                marginTop: 12,
              }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 22,
                  color: "#64748B",
                  fontWeight: 600,
                }}
              >
                Contacts Saved Today
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 56,
                  fontWeight: 800,
                  color: "#059669",
                  marginTop: 6,
                }}
              >
                <NumberTicker
                  frame={frame}
                  startValue={1}
                  value={500}
                  startFrame={35}
                  duration={85}
                  suffix="+"
                />
              </div>
            </div>
          </div>
        </IPhone16Chassis>
      </div>

    </PaperCanvas>
  );
};

// Beat 05: Pure Light Pandal Buzz (Real Wedding Strip + Staggered WhatsApp Praise Cards)
const Beat05PandalBuzz: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stripSpring = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 200 },
  });
  const pop1Spring = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 22, stiffness: 195 },
  });
  const pop2Spring = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 22, stiffness: 195 },
  });

  const photoZoom = interpolate(frame, [0, 146], [1.0, 1.045], {
    extrapolateRight: "clamp",
  });

  const stripPhotos = [
    {
      src: "images/gallery_v4/03_pheras.jpg",
      badge: "Pheras • Live",
      icon: <Camera size={22} color="#D97706" />,
    },
    {
      src: "images/gallery_v4/04_haldi.jpg",
      badge: "Haldi • Instant",
      icon: <Eye size={22} color="#059669" />,
    },
  ];

  return (
    <PaperCanvas accentColor="rgba(217, 119, 6, 0.08)">
      <TopHeader
        badge="Poore Pandal Mein Charcha"
        badgeColor="#D97706"
        badgeBg="#FEF3C7"
        headline={
          <>
            “Kya <span style={{ color: "#D97706" }}>fast & high-tech</span>
            <br />
            photographer hai!”
          </>
        }
      />

      {/* Real Wedding Photo Strip */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 60,
          right: 60,
          ...cardSurface,
          padding: 24,
          borderRadius: 32,
          opacity: interpolate(stripSpring, [0, 1], [0.9, 1]),
          transform: `translateY(${interpolate(stripSpring, [0, 1], [10, 0])}px)`,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          {stripPhotos.map((item) => (
            <div
              key={item.badge}
              style={{
                position: "relative",
                height: 410,
                borderRadius: 22,
                overflow: "hidden",
                border: "1px solid #EAE6E1",
                backgroundColor: "#FAF9F6",
              }}
            >
              <Img
                src={staticFile(item.src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 22%",
                  transform: `scale(${photoZoom})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #EAE6E1",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#0F172A",
                }}
              >
                {item.icon}
                {item.badge}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staggered Pure Light WhatsApp Praise Card 1 */}
      <div
        style={{
          position: "absolute",
          top: 842,
          left: 60,
          right: 60,
          ...cardSurface,
          padding: "26px 30px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          opacity: interpolate(pop1Spring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(pop1Spring, [0, 1], [26, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 20,
            backgroundColor: "#FEF3C7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <MessageCircle size={34} color="#D97706" />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.25,
            }}
          >
            “Bhai, photos turant WhatsApp pe aa gayi!”
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Inter', sans-serif",
              fontSize: 22,
              color: "#64748B",
              marginTop: 6,
            }}
          >
            <CheckCheck size={24} color="#059669" />
            Guest Word-of-Mouth • Live at Mandap
          </div>
        </div>
      </div>

      {/* Staggered Pure Light WhatsApp Praise Card 2 (strictly above SAFE_BOTTOM = 1500) */}
      <div
        style={{
          position: "absolute",
          top: 1012,
          left: 60,
          right: 60,
          opacity: interpolate(pop2Spring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(pop2Spring, [0, 1], [26, 0])}px)`,
        }}
      >
        <BorderBeamCard
          frame={frame}
          active
          duration={75}
          borderRadius={28}
          colorFrom="#D97706"
          colorTo="#059669"
          style={{
            padding: "26px 30px",
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              backgroundColor: "#ECFDF5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <UserPlus size={34} color="#059669" />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 28,
                fontWeight: 800,
                color: "#0F172A",
                lineHeight: 1.25,
              }}
            >
              “Next wedding mein aapko hi book karenge!”
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#059669",
                marginTop: 6,
              }}
            >
              <Sparkles size={22} color="#D97706" />
              Direct Family Inquiry • High-Intent Lead
            </div>
          </div>
        </BorderBeamCard>
      </div>
    </PaperCanvas>
  );
};

// Beat 06: WhatsApp Status 482 views + Booking DM
const Beat06WhatsAppStatus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dmSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 20, stiffness: 190 },
  });

  return (
    <PaperCanvas accentColor="rgba(16, 185, 129, 0.08)">
      <TopHeader
        badge="Next Day WhatsApp Status"
        badgeColor="#059669"
        badgeBg="#ECFDF5"
        headline={
          <>
            Wahi <span style={{ color: "#059669" }}>500 log</span> dekhenge,
            <br />
            agla order tumhara!
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${interpolate(frame, [0, 296], [1.0, 1.035], {
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        <IPhone16Chassis
          width={530}
          height={1090}
          finish="natural_titanium"
          dynamicIsland={{ mode: "compact" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#0F172A",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Img
              src={staticFile("images/couple_hero_4k.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.92,
              }}
            />
            {/* Status Views Pill */}
            <div
              style={{
                position: "absolute",
                bottom: 240,
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "rgba(255,255,255,0.95)",
                borderRadius: 999,
                padding: "12px 26px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 10px 24px rgba(0,0,0,0.2)",
              }}
            >
              <Eye size={24} color="#059669" />
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 26,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                <NumberTicker
                  frame={frame}
                  startValue={42}
                  value={482}
                  startFrame={10}
                  duration={75}
                  suffix=" views"
                />
              </span>
            </div>

            {/* Incoming Booking DM */}
            <div
              style={{
                position: "absolute",
                bottom: 48,
                left: 24,
                right: 24,
                backgroundColor: "#FFFFFF",
                borderRadius: 22,
                padding: "20px 22px",
                boxShadow: "0 14px 36px rgba(0,0,0,0.25)",
                opacity: interpolate(dmSpring, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(dmSpring, [0, 1], [28, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#059669",
                  marginBottom: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <MessageCircle size={20} color="#059669" />
                New Booking Inquiry
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 23,
                  fontWeight: 600,
                  color: "#0F172A",
                  lineHeight: 1.35,
                }}
              >
                “Sir, Nov mein mere bhai ki shaadi hai, rate bhejo!”
              </div>
            </div>
          </div>
        </IPhone16Chassis>
      </div>

    </PaperCanvas>
  );
};

// Beat 07: Native Custom Domain ₹0 (slashed ₹25,000–₹90,000) — InstantGallery ONLY
const Beat07CustomDomainZero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 180 },
  });

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.09)">
      <TopHeader
        badge="InstantGallery Brand Power"
        badgeColor="#4F46E5"
        badgeBg="#EEF2FF"
        headline={
          <>
            Native Custom Domain
            <br />
            <span style={{ color: "#059669" }}>Bilkul FREE</span>
          </>
        }
      />

      <div
        style={{
          position: "absolute",
          top: 520,
          left: 60,
          right: 60,
          opacity: interpolate(cardSpring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(cardSpring, [0, 1], [32, 0])}px) scale(${interpolate(
            frame,
            [0, 229],
            [1.0, 1.04],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        <BorderBeamCard frame={frame} borderRadius={32} style={{ padding: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: "#EEF2FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Globe size={34} color="#4F46E5" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    color: "#64748B",
                    fontWeight: 600,
                  }}
                >
                  Your Own Studio Domain
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 32,
                    fontWeight: 700,
                    color: "#4F46E5",
                  }}
                >
                  rahul.instantgallery.in
                </div>
              </div>
            </div>

            <div
              style={{
                height: 1,
                backgroundColor: "#E2E8F0",
                width: "100%",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    color: "#64748B",
                    fontWeight: 600,
                  }}
                >
                  Market Fee
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 36,
                    fontWeight: 700,
                    color: "#94A3B8",
                    textDecoration: "line-through",
                  }}
                >
                  ₹
                  <NumberTicker
                    frame={frame}
                    startValue={25000}
                    value={90000}
                    startFrame={15}
                    duration={180}
                  />
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 22,
                    color: "#059669",
                    fontWeight: 700,
                  }}
                >
                  With InstantGallery
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 64,
                    fontWeight: 800,
                    color: "#059669",
                    lineHeight: 1,
                  }}
                >
                  ₹0
                </div>
              </div>
            </div>
          </div>
        </BorderBeamCard>
      </div>
    </PaperCanvas>
  );
};

// Beat 08: End Card (y < SAFE_BOTTOM = 1500) — InstantGallery ONLY
const Beat08EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 180 },
  });
  const ctaEnter = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 18, stiffness: 200 },
  });
  const shimmerX = interpolate(frame, [75, 165], [-120, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.1)">
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 60,
          right: 60,
          bottom: 1920 - SAFE_BOTTOM + 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: interpolate(enter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${interpolate(
            frame,
            [0, 173],
            [1.0, 1.035],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        {/* Brand Lockup */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: "#EEF2FF",
              color: "#4F46E5",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: 26,
              marginBottom: 22,
            }}
          >
            <Sparkles size={24} color="#4F46E5" />
            InstantGallery
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 62,
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
            }}
          >
            Har shaadi se agli
            <br />
            <span style={{ color: "#4F46E5" }}>10 bookings</span> pakki karo
          </div>
        </div>

        {/* 3 Real Wedding Photos */}
        <div
          style={{
            display: "flex",
            gap: 20,
            width: "100%",
            justifyContent: "center",
            transform: `translateX(${interpolate(frame, [0, 173], [28, -68], {
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          {[
            "images/couple_hero_4k.jpg",
            "images/haldi_candid.jpg",
            "images/sangeet_dance.jpg",
          ].map((src, idx) => {
            const activeStart = 45 + idx * 45;
            const isHighlighted = frame >= activeStart && frame < activeStart + 45;
            return (
            <div
              key={idx}
              style={{
                width: 280,
                height: 320,
                borderRadius: 24,
                overflow: "hidden",
                border: isHighlighted ? "5px solid #4F46E5" : "4px solid #FFFFFF",
                boxShadow: isHighlighted
                  ? "0 22px 44px rgba(79, 70, 229, 0.28)"
                  : "0 16px 36px rgba(15,23,42,0.12)",
                transform: `scale(${isHighlighted ? 1.06 : 1.0})`,
              }}
            >
              <Img
                src={staticFile(src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${interpolate(
                    frame,
                    [0, 173],
                    [1.0, 1.15],
                    { extrapolateRight: "clamp" }
                  )}) translateX(${interpolate(
                    frame,
                    [0, 173],
                    [idx % 2 === 0 ? -8 : 8, idx % 2 === 0 ? 8 : -8],
                    { extrapolateRight: "clamp" }
                  )}px)`,
                }}
              />
            </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#4F46E5",
            color: "#FFFFFF",
            borderRadius: 999,
            padding: "26px 52px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            boxShadow: "0 18px 40px rgba(79, 70, 229, 0.3)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 32,
            fontWeight: 800,
            opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(ctaEnter, [0, 1], [20, 0])}px) scale(${interpolate(ctaEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: shimmerX,
              width: 90,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0) 100%)",
              transform: "skewX(-20deg)",
              pointerEvents: "none",
            }}
          />
          Book Free Demo · Link in Bio
          <ArrowRight size={30} color="#FFFFFF" />
        </div>
      </div>
    </PaperCanvas>
  );
};

export const InstantGallery500Leads57s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
      {/* Master Voiceover */}
      <Audio src={staticFile("audio/ig_500leads_vo.mp3")} volume={1.0} />

      {/* Subtle Ducked BGM */}
      <Audio src={staticFile("audio/light_bgm.mp3")} volume={0.035} loop />

      {/* Trimmed Tactile SFX Cues */}
      {[
        { frame: 18, src: "audio/sfx/pop.mp3", volume: 0.28 },
        { frame: B02_START, src: "audio/sfx/swoosh.mp3", volume: 0.25 },
        { frame: B03_START + 25, src: "audio/sfx/pop.mp3", volume: 0.3 },
        { frame: B03_START + 135, src: "audio/sfx/chime.mp3", volume: 0.32 },
        { frame: B04_START + 20, src: "audio/sfx/lock.mp3", volume: 0.28 },
        { frame: B05_START, src: "audio/sfx/swoosh.mp3", volume: 0.24 },
        { frame: B06_START + 90, src: "audio/sfx/chime.mp3", volume: 0.32 },
        { frame: B07_START, src: "audio/sfx/sub_impact.mp3", volume: 0.28 },
        { frame: B08_START, src: "audio/sfx/logo_chord.mp3", volume: 0.35 },
      ].map((cue, idx) => (
        <AudioCueSequence
          key={idx}
          cueFrame={cue.frame}
          src={staticFile(cue.src)}
          volume={cue.volume}
        />
      ))}

      <Sequence from={B01_START} durationInFrames={B02_START - B01_START}>
        <Beat01MandapHook />
      </Sequence>
      <Sequence from={B02_START} durationInFrames={B03_START - B02_START}>
        <Beat02ThirdPartyProblem />
      </Sequence>
      <Sequence from={B03_START} durationInFrames={B04_START - B03_START}>
        <Beat03SelfWhatsApp />
      </Sequence>
      <Sequence from={B04_START} durationInFrames={B05_START - B04_START}>
        <Beat04ContactsSaved />
      </Sequence>
      <Sequence from={B05_START} durationInFrames={B06_START - B05_START}>
        <Beat05PandalBuzz />
      </Sequence>
      <Sequence from={B06_START} durationInFrames={B07_START - B06_START}>
        <Beat06WhatsAppStatus />
      </Sequence>
      <Sequence from={B07_START} durationInFrames={B08_START - B07_START}>
        <Beat07CustomDomainZero />
      </Sequence>
      <Sequence
        from={B08_START}
        durationInFrames={INSTANTGALLERY_500LEADS_DURATION - B08_START}
      >
        <Beat08EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
