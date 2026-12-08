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
  CheckCheck,
  CheckCircle2,
  FolderOpen,
  HardDrive,
  Images,
  MessageCircle,
  ScanFace,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AnimatedBeam,
  AudioCueSequence,
  BEZIER_EDITORIAL,
  BEZIER_SNAPPY,
  BorderBeamCard,
  CalloutArrow,
  DynamicIslandConfig,
  HighlightRing,
  IPhone16Chassis,
  MacBookProChassis,
  NumberTicker,
  SAFE_BOTTOM,
  TouchTapIndicator,
} from "../../remotion-kit";
import "../../styles.css";

export const INSTANTGALLERY_41S_DURATION = 1235; // 41.17s @ 30fps

// Exact 10-Beat Frame Map (30fps)
const B01_START = 0;    // 0..153   (0.00s - 5.10s)
const B02_START = 153;  // 153..303 (5.10s - 10.10s)
const B03_START = 303;  // 303..392 (10.10s - 13.07s)
const B04_START = 392;  // 392..483 (13.07s - 16.10s)
const B05_START = 483;  // 483..570 (16.10s - 19.00s)
const B06_START = 570;  // 570..665 (19.00s - 22.17s)
const B07_START = 665;  // 665..827 (22.17s - 27.57s)
const B08_START = 827;  // 827..926 (27.57s - 30.87s)
const B09_START = 926;  // 926..1118 (30.87s - 37.27s)
const B10_START = 1118; // 1118..1235 (37.27s - 41.17s)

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
}> = ({ children, accentColor = "rgba(79, 70, 229, 0.07)" }) => (
  <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "radial-gradient(rgba(15, 23, 42, 0.07) 1.5px, transparent 1.5px)",
        backgroundSize: "32px 32px",
        opacity: 0.6,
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
        background: `radial-gradient(circle, ${accentColor} 0%, rgba(250, 249, 246, 0) 70%)`,
      }}
    />
    <div
      style={{
        position: "relative",
        width: "100%",
        height: SAFE_BOTTOM,
        padding: "84px 56px 24px 56px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

const TopPill: React.FC<{
  icon: React.ReactNode;
  label: string;
  tone?: "neutral" | "rose" | "indigo" | "emerald";
}> = ({ icon, label, tone = "neutral" }) => {
  const palette = {
    neutral: { bg: "#FFFFFF", border: "#EAE6E1", color: "#0F172A" },
    rose: { bg: "#FFF1F2", border: "#FECDD3", color: "#E11D48" },
    indigo: { bg: "#EEF2FF", border: "#C7D2FE", color: "#4338CA" },
    emerald: { bg: "#ECFDF5", border: "#A7F3D0", color: "#047857" },
  }[tone];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 24px",
        borderRadius: 999,
        backgroundColor: palette.bg,
        border: `1.5px solid ${palette.border}`,
        boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
        alignSelf: "flex-start",
      }}
    >
      {icon}
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 24,
          fontWeight: 700,
          color: palette.color,
          letterSpacing: "-0.01em",
        }}
      >
        {label}
      </span>
    </div>
  );
};

// ============================================================================
// BEAT 01 (0..153): Scroll-Stop Hook (3 WhatsApp Pings + 0 -> 4,000+ Counter)
// ============================================================================
const Beat01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_EDITORIAL,
  });

  const counterCardIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.9 },
  });

  const pings = [
    {
      sender: "Rohan (Groom's Cousin)",
      msg: "Bhai, meri baraat wali photos?",
      time: "11:42 AM",
      enter: 10,
    },
    {
      sender: "Ananya (Bridesmaid)",
      msg: "Kab bhejoge?",
      time: "11:43 AM",
      enter: 36,
    },
    {
      sender: "Vikram Uncle",
      msg: "Drive open nahi ho raha",
      time: "Just now",
      enter: 64,
    },
  ];

  const unreadCount = frame >= 64 ? 3 : frame >= 36 ? 2 : frame >= 10 ? 1 : 0;
  const uploadProgress = interpolate(frame, [10, 145], [18, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PaperCanvas accentColor="rgba(244, 63, 94, 0.08)">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
          opacity: headerIn,
          transform: `translateY(${(1 - headerIn) * 14}px)`,
        }}
      >
        <TopPill
          icon={<MessageCircle size={24} color="#E11D48" strokeWidth={2.4} />}
          label="Wedding Delivery Chaos"
          tone="rose"
        />
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "#F43F5E",
            color: "#FFFFFF",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          {unreadCount} Unread
        </div>
      </div>

      {/* Hero 4,000+ Counter Card */}
      <div
        style={{
          ...cardSurface,
          padding: "36px 40px",
          marginBottom: 32,
          opacity: counterCardIn,
          transform: `translateY(${(1 - counterCardIn) * 24}px)`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 24,
              fontWeight: 600,
              color: "#64748B",
              marginBottom: 8,
            }}
          >
            RAW Wedding Photos
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 78,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <NumberTicker
              frame={frame}
              startFrame={6}
              duration={48}
              startValue={0}
              value={4000}
              suffix="+"
            />
          </div>
        </div>
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 24,
            backgroundColor: "#FFF1F2",
            border: "1.5px solid #FECDD3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Images size={44} color="#F43F5E" strokeWidth={2.2} />
        </div>
      </div>

      {/* 3 Staggered WhatsApp Guest Pings */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 24 }}>
        {pings.map((p, idx) => {
          const pSpring = spring({
            frame: Math.max(0, frame - p.enter),
            fps,
            config: { damping: 16, stiffness: 180, mass: 0.85 },
          });
          if (frame < p.enter) return null;

          return (
            <div
              key={idx}
              style={{
                ...cardSurface,
                padding: "24px 30px",
                borderLeft: "6px solid #25D366",
                opacity: pSpring,
                transform: `translateY(${(1 - pSpring) * 28}px) scale(${0.96 + pSpring * 0.04})`,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  backgroundColor: "#ECFDF5",
                  border: "1.5px solid #A7F3D0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MessageCircle size={28} color="#10B981" strokeWidth={2.3} />
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#475569",
                    }}
                  >
                    {p.sender}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 22,
                      fontWeight: 600,
                      color: "#10B981",
                    }}
                  >
                    {p.time}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 30,
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.02em",
                  }}
                >
                  "{p.msg}"
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Continuous Center-ROI Activity Card (Drive Upload Bottleneck) */}
      <div
        style={{
          ...cardSurface,
          padding: "24px 30px",
          border: "1.5px solid #FECDD3",
          backgroundColor: "#FFF1F2",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 24,
              fontWeight: 800,
              color: "#9F1239",
            }}
          >
            Uploading RAW Folder to Drive...
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 24,
              fontWeight: 800,
              color: "#E11D48",
            }}
          >
            {Math.round(uploadProgress)}%
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: 16,
            borderRadius: 999,
            backgroundColor: "#FFE4E6",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${uploadProgress}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: "#F43F5E",
            }}
          />
        </div>
      </div>
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 02 (153..303): Drive Friction Grid + Director Move #2 (Sigh-Sync @ f240)
// ============================================================================
const Beat02DriveFriction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  // Continuous deterministic scroll of the Drive grid (prevents static hold)
  const scrollY = interpolate(frame, [0, 150], [0, -160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Director Move #2: Real Sigh-Sync at global frame 240 (local frame 87)
  const sighProgress = interpolate(frame, [85, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: BEZIER_SNAPPY,
  });

  const saturation = 1 - 0.15 * sighProgress;
  const brightness = 1 - 0.04 * sighProgress;

  const gridPhotos = [
    "images/gallery_v4/01_mehendi.jpg",
    "images/gallery_v4/02_varmala.jpg",
    "images/gallery_v4/03_pheras.jpg",
    "images/gallery_v4/04_haldi.jpg",
    "images/gallery_v4/05_sangeet.jpg",
    "images/gallery_v4/06_hero_couple.jpg",
    "images/gallery_v4/07_couple_laugh.jpg",
    "images/gallery_v4/08_baraat.jpg",
    "images/gallery_v4/09_chooda.jpg",
    "images/gallery_v4/10_reception.jpg",
    "images/gallery_v4/11_bridesmaids.jpg",
    "images/gallery_v4/12_groom_safa.jpg",
  ];

  return (
    <PaperCanvas accentColor="rgba(244, 63, 94, 0.09)">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 28,
        }}
      >
        <TopPill
          icon={<FolderOpen size={24} color="#E11D48" strokeWidth={2.4} />}
          label="Wedding_RAW_All (4,128)"
          tone="rose"
        />
        <div
          style={{
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #EAE6E1",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
            color: "#64748B",
          }}
        >
          18.4 GB
        </div>
      </div>

      {/* Drive Window Card */}
      <div
        style={{
          ...cardSurface,
          padding: 28,
          height: 1080,
          overflow: "hidden",
          position: "relative",
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 20}px)`,
          filter: `saturate(${saturation}) brightness(${brightness})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 20,
            marginBottom: 22,
            borderBottom: "1px solid #EAE6E1",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 24,
              fontWeight: 700,
              color: "#0F172A",
            }}
          >
            IMG_0001.JPG — IMG_4128.JPG
          </span>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#F43F5E",
            }}
          >
            Unsorted
          </span>
        </div>

        {/* Scrolling 3-column photo grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            transform: `translateY(${scrollY}px)`,
          }}
        >
          {gridPhotos.map((src, i) => (
            <div
              key={i}
              style={{
                height: 270,
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid #E2E8F0",
                position: "relative",
              }}
            >
              <Img
                src={staticFile(src)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 8,
                  left: 8,
                  right: 8,
                  padding: "6px 10px",
                  borderRadius: 10,
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#334155",
                  textAlign: "center",
                }}
              >
                RAW_{1040 + i}
              </div>
            </div>
          ))}
        </div>

        {/* Sigh-Sync Warning Pill at f240 (local f87) */}
        {frame >= 87 && (
          <div
            style={{
              position: "absolute",
              bottom: 36,
              left: 36,
              right: 36,
              padding: "22px 28px",
              borderRadius: 22,
              backgroundColor: "#FFF1F2",
              border: "2px solid #F43F5E",
              boxShadow: "0 18px 42px rgba(244, 63, 94, 0.18)",
              display: "flex",
              alignItems: "center",
              gap: 16,
              opacity: sighProgress,
              transform: `translateY(${(1 - sighProgress) * 16}px)`,
            }}
          >
            <AlertCircle size={32} color="#E11D48" strokeWidth={2.5} />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                fontSize: 28,
                fontWeight: 800,
                color: "#9F1239",
              }}
            >
              Endless scrolling • Broken client experience
            </span>
          </div>
        )}
      </div>

      {/* Red HighlightRing snapping onto middle tile at Sigh-Sync */}
      <HighlightRing
        frame={frame}
        startFrame={87}
        duration={18}
        x={386}
        y={452}
        width={308}
        height={280}
        color="#F43F5E"
        strokeWidth={4}
      />
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 03 (303..392): iPhone16Chassis WhatsApp Selfie Send
// ============================================================================
const Beat03SelfieSend: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.9 },
  });

  const selfieSent = frame >= 38;
  const bubbleSpring = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.8 },
  });

  return (
    <PaperCanvas accentColor="rgba(16, 185, 129, 0.08)">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <TopPill
          icon={<Send size={24} color="#4338CA" strokeWidth={2.4} />}
          label="Step 1 • Send One Selfie"
          tone="indigo"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 28,
        }}
      >
        Bas ek selfie WhatsApp par bhejo
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          opacity: phoneIn,
          transform: `translateY(${(1 - phoneIn) * 40}px)`,
        }}
      >
        <IPhone16Chassis
          width={510}
          finish="natural_titanium"
          statusBarTheme="dark"
          dynamicIsland={{ mode: "idle" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
              paddingTop: 72,
              boxSizing: "border-box",
            }}
          >
            {/* WhatsApp Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 20px",
                backgroundColor: "#FFFFFF",
                borderBottom: "1px solid #E2E8F0",
              }}
            >
              <Img
                src={staticFile("images/gallery/client_avatar.jpg")}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#0F172A",
                  }}
                >
                  InstantGallery AI
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#10B981",
                  }}
                >
                  Verified Business
                </div>
              </div>
            </div>

            {/* Chat Body */}
            <div
              style={{
                flex: 1,
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                backgroundColor: "#FAF9F6",
              }}
            >
              <div
                style={{
                  alignSelf: "flex-start",
                  maxWidth: "85%",
                  padding: "16px 20px",
                  borderRadius: 20,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#0F172A",
                }}
              >
                Send a selfie to find your wedding photos!
              </div>

              {selfieSent && (
                <div
                  style={{
                    alignSelf: "flex-end",
                    padding: 10,
                    borderRadius: 22,
                    backgroundColor: "#DCFCE7",
                    border: "1.5px solid #86EFAC",
                    opacity: bubbleSpring,
                    transform: `scale(${0.88 + bubbleSpring * 0.12})`,
                  }}
                >
                  <Img
                    src={staticFile("images/guest_selfie.jpg")}
                    style={{
                      width: 240,
                      height: 260,
                      borderRadius: 16,
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 8,
                      paddingRight: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 22,
                        color: "#15803D",
                      }}
                    >
                      9:41
                    </span>
                    <CheckCheck size={22} color="#2563EB" strokeWidth={2.5} />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Composer Bar */}
            <div
              style={{
                padding: "14px 18px 28px 18px",
                backgroundColor: "#FFFFFF",
                borderTop: "1px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "12px 18px",
                  borderRadius: 999,
                  backgroundColor: "#F1F5F9",
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 22,
                  color: "#475569",
                }}
              >
                Selfie attached
              </div>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  backgroundColor: "#10B981",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Send size={24} color="#FFFFFF" strokeWidth={2.4} />
              </div>
            </div>
          </div>
        </IPhone16Chassis>
      </div>

      {/* Tap Indicator on Send button */}
      {frame >= 18 && frame <= 55 && (
        <TouchTapIndicator frame={frame} x={715} y={1179} tapFrame={24} color="#10B981" />
      )}
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 04 (392..483): DynamicIsland Compact ("Scanning...") + AnimatedBeam
// ============================================================================
const Beat04AIScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanProgress = interpolate(frame, [0, 88], [0.15, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 160, mass: 0.9 },
  });

  const islandConfig: DynamicIslandConfig = {
    mode: "compact",
    progress: scanProgress,
    title: "Scanning...",
    tone: "indigo",
    transitionFrame: 4,
  };

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.09)">
      <div style={{ marginBottom: 24 }}>
        <TopPill
          icon={<ScanFace size={24} color="#4338CA" strokeWidth={2.4} />}
          label="InstantGallery Face-Match AI"
          tone="indigo"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 28,
        }}
      >
        Scanning 4,000+ photos in seconds
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 20}px)`,
        }}
      >
        <IPhone16Chassis
          width={510}
          finish="natural_titanium"
          statusBarTheme="dark"
          dynamicIsland={islandConfig}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#FAF9F6",
              padding: "96px 26px 36px 26px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            {/* Node 1: Guest Selfie */}
            <div
              style={{
                ...cardSurface,
                padding: 18,
                display: "flex",
                alignItems: "center",
                gap: 16,
                zIndex: 50,
              }}
            >
              <Img
                src={staticFile("images/guest_selfie.jpg")}
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 18,
                  objectFit: "cover",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#0F172A",
                  }}
                >
                  Guest Selfie
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 22,
                    color: "#4F46E5",
                    fontWeight: 700,
                  }}
                >
                  Face Vector Ready
                </div>
              </div>
            </div>

            {/* Node 2: AI Engine */}
            <div
              style={{
                ...cardSurface,
                padding: "22px 24px",
                border: "2px solid #4F46E5",
                backgroundColor: "#EEF2FF",
                display: "flex",
                alignItems: "center",
                gap: 16,
                zIndex: 50,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 18,
                  backgroundColor: "#4F46E5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Sparkles size={32} color="#FFFFFF" strokeWidth={2.3} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#1E1B4B",
                  }}
                >
                  Neural Face Search
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#4338CA",
                  }}
                >
                  {Math.round(scanProgress * 100)}% Indexed
                </div>
              </div>
            </div>

            {/* Node 3: Full Wedding Gallery */}
            <div
              style={{
                ...cardSurface,
                padding: 18,
                display: "flex",
                alignItems: "center",
                gap: 16,
                zIndex: 50,
              }}
            >
              <Img
                src={staticFile("images/gallery_v4/06_hero_couple.jpg")}
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 18,
                  objectFit: "cover",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "#0F172A",
                  }}
                >
                  4,128 Wedding Photos
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#64748B",
                  }}
                >
                  Matching faces...
                </div>
              </div>
            </div>

            {/* Animated Beams connecting Selfie -> AI -> Gallery */}
            <AnimatedBeam
              frame={frame}
              startFrame={4}
              x={0}
              y={0}
              width={440}
              height={820}
              fromX={220}
              fromY={210}
              toX={220}
              toY={360}
              curvature={0}
              gradientStartColor="#4F46E5"
              gradientStopColor="#10B981"
              duration={28}
            />
            <AnimatedBeam
              frame={frame}
              startFrame={10}
              x={0}
              y={0}
              width={440}
              height={820}
              fromX={220}
              fromY={480}
              toX={220}
              toY={640}
              curvature={0}
              gradientStartColor="#4F46E5"
              gradientStopColor="#F43F5E"
              duration={28}
            />
          </div>
        </IPhone16Chassis>
      </div>
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 05 (483..570): DynamicIsland Expanded ("48 Matched") + 4,000 -> 48
// ============================================================================
const Beat05MatchReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const islandConfig: DynamicIslandConfig = {
    mode: "expanded",
    progress: 1,
    title: "48 Matched",
    subtitle: "Sorted in 1.4s",
    tone: "emerald",
    transitionFrame: 4,
  };

  const gridIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.85 },
  });

  const matched = [
    "images/gallery_v4/08_baraat.jpg",
    "images/gallery_v4/02_varmala.jpg",
    "images/gallery_v4/05_sangeet.jpg",
    "images/gallery_v4/01_mehendi.jpg",
  ];

  return (
    <PaperCanvas accentColor="rgba(16, 185, 129, 0.09)">
      <div style={{ marginBottom: 24 }}>
        <TopPill
          icon={<CheckCircle2 size={24} color="#047857" strokeWidth={2.4} />}
          label="Instant Match Found"
          tone="emerald"
        />
      </div>

      {/* 4,000 -> 48 Metric Banner */}
      <div
        style={{
          ...cardSurface,
          padding: "26px 34px",
          marginBottom: 26,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 22,
              fontWeight: 700,
              color: "#64748B",
            }}
          >
            Filtered From 4,000+ Photos
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 64,
              fontWeight: 800,
              color: "#047857",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <NumberTicker
              frame={frame}
              startFrame={4}
              duration={42}
              startValue={4000}
              value={48}
              suffix=" Matched"
            />
          </div>
        </div>
        <CheckCircle2 size={54} color="#10B981" strokeWidth={2.4} />
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <IPhone16Chassis
          width={490}
          finish="natural_titanium"
          statusBarTheme="dark"
          dynamicIsland={islandConfig}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#FAF9F6",
              padding: "164px 20px 28px 20px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                opacity: gridIn,
                transform: `translateY(${(1 - gridIn) * 24}px)`,
              }}
            >
              {matched.map((src, i) => (
                <div
                  key={i}
                  style={{
                    height: 290,
                    borderRadius: 18,
                    overflow: "hidden",
                    border: "2px solid #10B981",
                    boxShadow: "0 10px 24px rgba(16, 185, 129, 0.14)",
                  }}
                >
                  <Img
                    src={staticFile(src)}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </IPhone16Chassis>
      </div>
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 06 (570..665): Word-Locked HighlightRing (Baraat -> Candid -> Stage)
// ============================================================================
const Beat06WordLockedEvents: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..95 (global 570..665)
  const { fps } = useVideoConfig();

  // Global f576 = local 6 ("Baraat"), Global f600 = local 30 ("Candid"), Global f617 = local 47 ("Stage")
  const activeIdx = frame >= 47 ? 2 : frame >= 30 ? 1 : 0;

  const cards = [
    {
      title: "Baraat",
      count: "16 Photos",
      src: "images/gallery_v4/08_baraat.jpg",
      y: 240,
    },
    {
      title: "Candid",
      count: "18 Photos",
      src: "images/gallery_v4/04_haldi.jpg",
      y: 604,
    },
    {
      title: "Stage",
      count: "14 Photos",
      src: "images/gallery_v4/05_sangeet.jpg",
      y: 968,
    },
  ];

  const activeCard = cards[activeIdx];
  const ringStart = activeIdx === 0 ? 6 : activeIdx === 1 ? 30 : 47;

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.08)">
      <div style={{ marginBottom: 20 }}>
        <TopPill
          icon={<Sparkles size={24} color="#4338CA" strokeWidth={2.4} />}
          label="Auto-Grouped By Ceremony"
          tone="indigo"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 28,
        }}
      >
        Baraat, Candid, Stage — sab ek jagah
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {cards.map((c, idx) => {
          const isFocused = idx === activeIdx;
          const enter = spring({
            frame: Math.max(0, frame - idx * 4),
            fps,
            config: { damping: 18, stiffness: 170, mass: 0.85 },
          });

          return (
            <div
              key={c.title}
              style={{
                ...cardSurface,
                height: 336,
                padding: 20,
                display: "flex",
                alignItems: "center",
                gap: 28,
                opacity: enter,
                border: isFocused ? "2.5px solid #4F46E5" : "1px solid #EAE6E1",
                transform: `scale(${isFocused ? 1.02 : 0.99})`,
              }}
            >
              <Img
                src={staticFile(c.src)}
                style={{
                  width: 340,
                  height: 294,
                  borderRadius: 20,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: isFocused ? "#EEF2FF" : "#F1F5F9",
                    color: isFocused ? "#4338CA" : "#475569",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 14,
                  }}
                >
                  {c.count}
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 48,
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {c.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <HighlightRing
        key={`ring-${activeIdx}`}
        frame={frame}
        startFrame={ringStart}
        duration={16}
        x={48}
        y={activeCard.y}
        width={984}
        height={340}
        color="#4F46E5"
        strokeWidth={4.5}
      />
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 07 (665..827): Personalized WhatsApp Card + CalloutArrow + Zero-Friction
// ============================================================================
const Beat07WhatsAppDelivery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.9 },
  });

  const pill1In = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.85 },
  });

  const pill2In = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.85 },
  });

  return (
    <PaperCanvas accentColor="rgba(16, 185, 129, 0.09)">
      <div style={{ marginBottom: 24 }}>
        <TopPill
          icon={<MessageCircle size={24} color="#047857" strokeWidth={2.4} />}
          label="Direct WhatsApp Delivery"
          tone="emerald"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 32,
        }}
      >
        Photos seedha WhatsApp chat mein
      </div>

      {/* Personalized Delivery Card */}
      <div
        style={{
          ...cardSurface,
          padding: 28,
          marginBottom: 36,
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 24}px)`,
        }}
      >
        <div
          style={{
            height: 440,
            borderRadius: 22,
            overflow: "hidden",
            marginBottom: 24,
            position: "relative",
          }}
        >
          <Img
            src={staticFile("images/gallery_v4/06_hero_couple.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              top: 20,
              left: 20,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 22,
              fontWeight: 700,
              color: "#047857",
            }}
          >
            48 HD Photos Ready
          </div>
        </div>

        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 36,
            fontWeight: 800,
            color: "#0F172A",
            marginBottom: 10,
          }}
        >
          Your Photos Are Ready
        </div>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 24,
            fontWeight: 600,
            color: "#64748B",
            marginBottom: 24,
          }}
        >
          Tap below to view & download full-resolution originals.
        </div>

        <div
          style={{
            padding: "22px 32px",
            borderRadius: 20,
            backgroundColor: "#10B981",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          <span>Open Gallery</span>
          <ArrowRight size={28} color="#FFFFFF" strokeWidth={2.5} />
        </div>
      </div>

      {/* Zero-Friction Pills */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        <div
          style={{
            ...cardSurface,
            padding: "24px 26px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: pill1In,
            transform: `translateY(${(1 - pill1In) * 20}px)`,
          }}
        >
          <Smartphone size={32} color="#4F46E5" strokeWidth={2.4} />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 26,
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            No App Download
          </span>
        </div>

        <div
          style={{
            ...cardSurface,
            padding: "24px 26px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: pill2In,
            transform: `translateY(${(1 - pill2In) * 20}px)`,
          }}
        >
          <ShieldCheck size={32} color="#10B981" strokeWidth={2.4} />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 26,
              fontWeight: 800,
              color: "#0F172A",
            }}
          >
            No Login
          </span>
        </div>
      </div>

      <CalloutArrow
        frame={frame}
        startFrame={22}
        duration={20}
        x={650}
        y={732}
        width={260}
        height={130}
        pathD="M 150 24 Q 120 74 44 106"
        tipX={44}
        tipY={106}
        tipAngle={155}
        color="#4F46E5"
        label="1-Tap Access"
        labelX={96}
        labelY={-4}
      />

      {frame >= 105 && frame <= 145 && (
        <TouchTapIndicator frame={frame} x={540} y={888} tapFrame={115} color="#10B981" />
      )}
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 08 (827..926): MacBookProChassis + IPhone16Chassis Side-by-Side
// ============================================================================
const Beat08DualHardware: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..99 (f875 global = local 48)
  const { fps } = useVideoConfig();

  const macIn = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 150, mass: 0.9 },
  });

  const phoneIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 165, mass: 0.85 },
  });

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.08)">
      <div style={{ marginBottom: 20 }}>
        <TopPill
          icon={<Award size={24} color="#4338CA" strokeWidth={2.4} />}
          label="Studio Dashboard + Guest App"
          tone="indigo"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 32,
        }}
      >
        Aapka studio looks premium
      </div>

      {/* Dual Hardware Stage */}
      <div style={{ position: "relative", width: "100%", height: 1020 }}>
        {/* MacBook Pro 16" Silver */}
        <div
          style={{
            position: "absolute",
            left: -10,
            top: 20,
            opacity: macIn,
            transform: `translateY(${(1 - macIn) * 28}px)`,
          }}
        >
          <MacBookProChassis width={820}>
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#FAF9F6",
                display: "flex",
                flexDirection: "column",
                padding: 20,
                boxSizing: "border-box",
              }}
            >
              {/* Browser URL Bar */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F43F5E" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
                </div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#334155",
                  }}
                >
                  app.instantgallery.app
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: "#ECFDF5",
                    color: "#047857",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 22,
                    fontWeight: 700,
                  }}
                >
                  LIVE
                </span>
              </div>

              {/* Studio Dashboard Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#0F172A",
                    }}
                  >
                    Sharma & Kapoor Wedding
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: "#64748B",
                    }}
                  >
                    4,128 Photos • 312 Guests Matched
                  </div>
                </div>
              </div>

              {/* 4 Studio Thumbnails */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 12,
                  flex: 1,
                }}
              >
                {[
                  "images/gallery_v4/01_mehendi.jpg",
                  "images/gallery_v4/02_varmala.jpg",
                  "images/gallery_v4/03_pheras.jpg",
                  "images/gallery_v4/05_sangeet.jpg",
                ].map((src, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <Img
                      src={staticFile(src)}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </MacBookProChassis>
        </div>

        {/* Overlapping iPhone 16 Pro Guest Gallery */}
        <div
          style={{
            position: "absolute",
            right: -6,
            top: 290,
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 32}px)`,
            zIndex: 40,
          }}
        >
          <IPhone16Chassis
            width={340}
            finish="natural_titanium"
            statusBarTheme="dark"
            dynamicIsland={{ mode: "idle" }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#FAF9F6",
                padding: "64px 14px 18px 14px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                Your Gallery (48)
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  flex: 1,
                }}
              >
                {[
                  "images/gallery_v4/06_hero_couple.jpg",
                  "images/gallery_v4/08_baraat.jpg",
                  "images/gallery_v4/02_varmala.jpg",
                  "images/gallery_v4/04_haldi.jpg",
                ].map((src, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    <Img
                      src={staticFile(src)}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </IPhone16Chassis>
        </div>
      </div>
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 09 (926..1118): Tool Collapse (34.00s / f1020 = local f94)
// ============================================================================
const Beat09ToolCollapse: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..192 (f1020 global = local 94)
  const { fps } = useVideoConfig();

  const collapsePhase = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.9 },
  });

  const tools = [
    { name: "Cloud Drive", price: "Paid/mo", icon: <HardDrive size={34} color="#E11D48" strokeWidth={2.3} /> },
    { name: "Face AI Tool", price: "Paid/mo", icon: <ScanFace size={34} color="#E11D48" strokeWidth={2.3} /> },
    { name: "Delivery App", price: "Paid/mo", icon: <Share2 size={34} color="#E11D48" strokeWidth={2.3} /> },
  ];

  const isMerged = frame >= 94;

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.08)">
      <div style={{ marginBottom: 24 }}>
        <TopPill
          icon={<Zap size={24} color="#4338CA" strokeWidth={2.4} />}
          label="Replace 3 Expensive Subscriptions"
          tone="indigo"
        />
      </div>

      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          color: "#0F172A",
          letterSpacing: "-0.03em",
          marginBottom: 42,
        }}
      >
        {isMerged ? "One unified platform" : "Alag-alag mehnge tools chhodo"}
      </div>

      {/* Phase 1: 3 Generic Tool Tiles collapsing into center */}
      {collapsePhase < 0.98 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: 1 - collapsePhase,
            transform: `scale(${1 - collapsePhase * 0.2})`,
          }}
        >
          {tools.map((t, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - idx * 8),
              fps,
              config: { damping: 18, stiffness: 170, mass: 0.85 },
            });
            const mergeOffset = (1 - idx) * 140 * collapsePhase;

            return (
              <div
                key={t.name}
                style={{
                  ...cardSurface,
                  padding: "30px 34px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: enter,
                  transform: `translateY(${(1 - enter) * 24 + mergeOffset}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 20,
                      backgroundColor: "#FFF1F2",
                      border: "1.5px solid #FECDD3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {t.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 34,
                      fontWeight: 800,
                      color: "#0F172A",
                      textDecoration: frame >= 70 ? "line-through" : "none",
                    }}
                  >
                    {t.name}
                  </span>
                </div>
                <span
                  style={{
                    padding: "10px 20px",
                    borderRadius: 999,
                    backgroundColor: "#FFF1F2",
                    color: "#E11D48",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {t.price}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Phase 2: Merged InstantGallery BorderBeamCard at f1020 (local f94) */}
      {isMerged && (
        <div
          style={{
            opacity: collapsePhase,
            transform: `scale(${0.9 + collapsePhase * 0.1})`,
          }}
        >
          <BorderBeamCard
            frame={frame}
            active={true}
            colorFrom="#4F46E5"
            colorTo="#10B981"
            borderRadius={32}
            duration={48}
            borderWidth={4}
            style={{ padding: "44px 40px" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 26 }}>
              <Img
                src={staticFile("images/brand_logo.png")}
                style={{ width: 76, height: 76, borderRadius: 20, objectFit: "contain" }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 42,
                    fontWeight: 800,
                    color: "#0F172A",
                    letterSpacing: "-0.02em",
                  }}
                >
                  InstantGallery
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                    fontSize: 24,
                    fontWeight: 600,
                    color: "#4F46E5",
                  }}
                >
                  All-in-One Studio Delivery
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 28 }}>
              {[
                { text: "AI Face Search + Auto Ceremony Sort", enter: 102 },
                { text: "4K Original Hosting + Branded Studio", enter: 126 },
                { text: "Direct WhatsApp Guest Delivery", enter: 150 },
              ].map((feat) => {
                const fSpring = spring({
                  frame: Math.max(0, frame - feat.enter),
                  fps,
                  config: { damping: 16, stiffness: 190, mass: 0.85 },
                });
                return (
                  <div
                    key={feat.text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#1E293B",
                      opacity: fSpring,
                      transform: `translateX(${(1 - fSpring) * 24}px)`,
                    }}
                  >
                    <CheckCircle2 size={30} color="#10B981" strokeWidth={2.5} />
                    <span>{feat.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Animated Cost Savings Bar inside Center ROI */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 20,
                backgroundColor: "#EEF2FF",
                border: "1.5px solid #C7D2FE",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  fontSize: 26,
                  fontWeight: 800,
                  color: "#312E81",
                }}
              >
                3 Separate Tools Consolidated
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#4F46E5",
                }}
              >
                <NumberTicker
                  frame={frame}
                  startFrame={96}
                  duration={76}
                  startValue={0}
                  value={100}
                  suffix="% Unified"
                />
              </span>
            </div>
          </BorderBeamCard>
        </div>
      )}
    </PaperCanvas>
  );
};

// ============================================================================
// BEAT 10 (1118..1235): Editorial Brand Lockup & CTA (Strictly above y=1500)
// ============================================================================
const Beat10BrandClose: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..117
  const { fps } = useVideoConfig();

  const lockupIn = spring({
    frame: frame + 6,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.85 },
  });

  const stripIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.85 },
  });

  const ctaIn = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.85 },
  });

  const shimmerX = interpolate(frame, [20, 95], [-160, 980], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PaperCanvas accentColor="rgba(79, 70, 229, 0.1)">
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {/* Brand Lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: lockupIn,
            transform: `translateY(${(1 - lockupIn) * 24}px)`,
          }}
        >
          <Img
            src={staticFile("images/brand_logo.png")}
            style={{ width: 112, height: 112, borderRadius: 28, objectFit: "contain" }}
          />
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 64,
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "-0.03em",
            }}
          >
            InstantGallery
          </div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 28,
              fontWeight: 600,
              color: "#475569",
            }}
          >
            AI Photo Delivery for Wedding Studios
          </div>
        </div>

        {/* 3 Real Wedding Thumbnails */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr 1fr",
            gap: 20,
            opacity: stripIn,
            transform: `translateY(${(1 - stripIn) * 28}px)`,
          }}
        >
          {[
            "images/gallery_v4/02_varmala.jpg",
            "images/gallery_v4/06_hero_couple.jpg",
            "images/gallery_v4/05_sangeet.jpg",
          ].map((src, idx) => (
            <div
              key={src}
              style={{
                height: idx === 1 ? 280 : 240,
                marginTop: idx === 1 ? 0 : 20,
                borderRadius: 26,
                overflow: "hidden",
                border: "4px solid #FFFFFF",
                boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
              }}
            >
              <Img
                src={staticFile(src)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>

        {/* High-Contrast Indigo CTA Pill */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "26px 48px",
            borderRadius: 999,
            backgroundColor: "#4F46E5",
            boxShadow: "0 20px 44px rgba(79, 70, 229, 0.28)",
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            opacity: ctaIn,
            transform: `translateY(${(1 - ctaIn) * 20}px)`,
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
              fontSize: 34,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            Try InstantGallery Free
          </span>
          <ArrowRight size={32} color="#FFFFFF" strokeWidth={2.6} />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: shimmerX,
              width: 96,
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
              transform: "skewX(-20deg)",
            }}
          />
        </div>

        {/* Domain Badge */}
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #E2E8F0",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 26,
            fontWeight: 700,
            color: "#4338CA",
            opacity: ctaIn,
            transform: `translateY(${(1 - ctaIn) * 16}px)`,
          }}
        >
          instantgallery.app
        </div>
      </div>
    </PaperCanvas>
  );
};

// ============================================================================
// MASTER COMPOSITION: InstantGalleryFaceSearch41s (1,235f / 41.17s @ 30fps)
// ============================================================================
export const InstantGalleryFaceSearch41s: React.FC = () => {
  const frame = useCurrentFrame();

  // Ducked BGM volume: low under VO, swells naturally in VO pause (f435..f570) and outro (f1015..f1210)
  const bgmVolume = interpolate(
    frame,
    [0, 15, 430, 455, 555, 578, 1005, 1030, 1200, 1235],
    [0.02, 0.09, 0.09, 0.28, 0.28, 0.09, 0.09, 0.34, 0.3, 0.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
      {/* Looped Ducked BGM */}
      <Audio src={staticFile("audio/light_bgm.mp3")} loop volume={bgmVolume} />

      {/* 41.17s Voiceover Master (boosted pre-master so EBU R128 hits -14 LUFS cleanly) */}
      <Sequence from={0} durationInFrames={1235}>
        <Audio src={staticFile("audio/vo_master_41s.mp3")} volume={2.6} />
      </Sequence>

      {/* 10-Beat Visual Timeline */}
      <Sequence from={B01_START} durationInFrames={153}>
        <Beat01Hook />
      </Sequence>
      <Sequence from={B02_START} durationInFrames={150}>
        <Beat02DriveFriction />
      </Sequence>
      <Sequence from={B03_START} durationInFrames={89}>
        <Beat03SelfieSend />
      </Sequence>
      <Sequence from={B04_START} durationInFrames={91}>
        <Beat04AIScan />
      </Sequence>
      <Sequence from={B05_START} durationInFrames={87}>
        <Beat05MatchReveal />
      </Sequence>
      <Sequence from={B06_START} durationInFrames={95}>
        <Beat06WordLockedEvents />
      </Sequence>
      <Sequence from={B07_START} durationInFrames={162}>
        <Beat07WhatsAppDelivery />
      </Sequence>
      <Sequence from={B08_START} durationInFrames={99}>
        <Beat08DualHardware />
      </Sequence>
      <Sequence from={B09_START} durationInFrames={192}>
        <Beat09ToolCollapse />
      </Sequence>
      <Sequence from={B10_START} durationInFrames={117}>
        <Beat10BrandClose />
      </Sequence>

      {/* Tactile Micro-Foley SFX (Trimmed WAVs) */}
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={14} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={52} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={90} volume={0.5} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/whoosh.wav")} cueFrame={153} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/soft_impact.wav")} cueFrame={240} volume={0.55} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/swipe.wav")} cueFrame={303} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/tap.wav")} cueFrame={327} volume={0.75} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={341} volume={0.55} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/whoosh.wav")} cueFrame={392} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={487} volume={0.55} />

      {/* Word-locked Baraat / Candid / Stage ticks */}
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={576} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={600} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={617} volume={0.55} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/swipe.wav")} cueFrame={665} volume={0.5} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={720} volume={0.45} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/tap.wav")} cueFrame={780} volume={0.7} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/soft_impact.wav")} cueFrame={827} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={855} volume={0.45} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/pop.wav")} cueFrame={934} volume={0.45} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/whoosh.wav")} cueFrame={1020} volume={0.6} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={1036} volume={0.55} />

      <AudioCueSequence src={staticFile("audio/sfx_wav/soft_impact.wav")} cueFrame={1118} volume={0.55} />
      <AudioCueSequence src={staticFile("audio/sfx_wav/success.wav")} cueFrame={1145} volume={0.55} />
    </AbsoluteFill>
  );
};
