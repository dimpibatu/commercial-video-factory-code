import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Check,
  Download,
  Heart,
  Lock,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import { TouchTapIndicator } from "../../remotion-kit";
import "../../styles.css";

const GALLERY_V4_PHOTOS = [
  "images/gallery_v4/01_mehendi.jpg",
  "images/gallery_v4/02_varmala.jpg",
  "images/gallery_v4/03_pheras.jpg",
  "images/gallery_v4/04_haldi.jpg",
  "images/gallery_v4/06_hero_couple.jpg", // Index 4 (Row 2, Col 2) -> Match-Cut Target!
  "images/gallery_v4/05_sangeet.jpg",
  "images/gallery_v4/07_couple_laugh.jpg",
  "images/gallery_v4/08_baraat.jpg",
  "images/gallery_v4/09_chooda.jpg",
  "images/gallery_v4/10_reception.jpg",
  "images/gallery_v4/11_bridesmaids.jpg",
  "images/gallery_v4/12_groom_safa.jpg",
];

// Optional 9:16 Safe-Zone Guide Overlay (for dev verification stills only)
const SafeZoneDebugGuide: React.FC<{ visible?: boolean }> = ({ visible }) => {
  if (!visible) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 999 }}>
      {/* Bottom 384px dead zone (y >= 1536) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 420,
          backgroundColor: "rgba(220, 38, 38, 0.16)",
          borderTop: "2px dashed rgba(220, 38, 38, 0.85)",
        }}
      />
      {/* Right 120px dead zone (x >= 960) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: 120,
          backgroundColor: "rgba(220, 38, 38, 0.16)",
          borderLeft: "2px dashed rgba(220, 38, 38, 0.85)",
        }}
      />
    </AbsoluteFill>
  );
};

// Authentic Inline Brand SVGs
const WhatsAppBadgeSvg: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect width="32" height="32" rx="8" fill="#25D366" />
    <path
      d="M16 6.5C10.76 6.5 6.5 10.64 6.5 15.74c0 1.72.49 3.4 1.41 4.86L6.8 24.8l4.36-1.12a9.64 9.64 0 0 0 4.84 1.3c5.24 0 9.5-4.14 9.5-9.24S21.24 6.5 16 6.5Zm4.72 13.06c-.2.55-1.16 1.05-1.6 1.11-.42.06-.95.09-1.53-.1-.36-.11-.82-.26-1.4-.52-2.46-1.05-4.07-3.5-4.19-3.66-.12-.17-1-1.32-1-2.51 0-1.19.63-1.78.85-2.02.22-.24.48-.3.65-.3h.47c.15 0 .35-.06.55.41.2.48.69 1.66.75 1.78.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.12-.25.25-.11.49.14.24.64 1.04 1.37 1.68.94.83 1.74 1.09 1.98 1.21.24.12.39.1.53-.06.14-.16.61-.7.77-.94.16-.24.33-.2.55-.12.22.08 1.42.66 1.66.78.24.12.4.18.46.28.06.1.06.59-.14 1.14Z"
      fill="#FFFFFF"
    />
  </svg>
);

const GPayLogoSvg: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path
      d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.4Z"
      fill="#4285F4"
    />
    <path
      d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-4.9-1.8-5.7-4.2H3v2.6C4.7 19.8 8.1 22 12 22Z"
      fill="#34A853"
    />
    <path
      d="M6.3 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3C2.4 8.9 2 10.4 2 12s.4 3.1 1 4.5l3.3-2.6Z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.7 4.2 3 7.5l3.3 2.6c.8-2.4 3-4.2 5.7-4.2Z"
      fill="#EA4335"
    />
  </svg>
);

const PhonePeLogoSvg: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10.5" fill="#5F259F" />
    <path
      d="M8.5 8.5h7v1.7h-1.8v5.8h-1.8v-5.8h-1.3c.2 1.3-.3 2.6-1.4 3.2-.6.3-1.3.4-2 .2l.4-1.5c.7.2 1.4-.2 1.5-.9.1-.3 0-.7-.2-1H8.5V8.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

const PaytmLogoSvg: React.FC = () => (
  <svg width="42" height="22" viewBox="0 0 56 22" fill="none">
    <text
      x="1"
      y="16"
      fontFamily="Inter, sans-serif"
      fontSize="14"
      fontWeight="900"
      letterSpacing="-0.5"
      fill="#002970"
    >
      pay
    </text>
    <text
      x="26"
      y="16"
      fontFamily="Inter, sans-serif"
      fontSize="14"
      fontWeight="900"
      letterSpacing="-0.5"
      fill="#00BAF2"
    >
      tm
    </text>
  </svg>
);

const EditorialHeader: React.FC<{
  line1: string;
  accent?: string;
  darkTheme?: boolean;
}> = ({ line1, accent, darkTheme }) => (
  <div
    style={{
      position: "absolute",
      top: 132,
      left: 88,
      right: 120, // Clear of right 120px safe zone
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 10,
      zIndex: 50,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Img
        src={staticFile("images/brand_logo.png")}
        style={{ width: 28, height: 28, borderRadius: 7 }}
      />
      <span
        style={{
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: darkTheme ? "rgba(250,249,246,0.82)" : "#6B655E",
          textTransform: "uppercase",
        }}
      >
        InstantGallery
      </span>
    </div>
    <div
      className="font-serif-luxury"
      style={{
        fontSize: 58,
        fontWeight: 600,
        lineHeight: 1.06,
        color: darkTheme ? "#FAF9F6" : "#111111",
        textShadow: darkTheme ? "0 4px 24px rgba(0,0,0,0.65)" : "none",
      }}
    >
      {line1}{" "}
      {accent && (
        <span style={{ fontStyle: "italic", color: darkTheme ? "#CFA34D" : "#8A1931" }}>
          {accent}
        </span>
      )}
    </div>
  </div>
);

const PhoneChassis: React.FC<{
  children: React.ReactNode;
  scale?: number;
  rotateX?: number;
}> = ({ children, scale = 1, rotateX = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: 170,
      top: 342,
      width: 700,
      height: 1140, // Ends at y=1482, safely above y=1536 dead-zone; right=870 < 960
      borderRadius: 52,
      backgroundColor: "#FAF9F6",
      border: "10px solid #1C1917",
      boxShadow:
        "0 40px 100px rgba(17, 17, 17, 0.16), 0 10px 28px rgba(17, 17, 17, 0.08)",
      overflow: "hidden",
      transform: `perspective(1400px) rotateX(${rotateX}deg) scale(${scale})`,
      transformOrigin: "center center",
      display: "flex",
      flexDirection: "column",
    }}
  >
    {/* iPhone Dynamic Island / Status Bar */}
    <div
      style={{
        height: 44,
        padding: "10px 28px 0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 15,
        fontWeight: 700,
        color: "#111111",
        flexShrink: 0,
        zIndex: 30,
      }}
    >
      <span>2:14</span>
      <div
        style={{
          width: 116,
          height: 26,
          borderRadius: 999,
          backgroundColor: "#111111",
        }}
      />
      <span>5G</span>
    </div>
    <div style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>{children}</div>
  </div>
);

// =========================================================================
// ACT 1: 2 AM PHOTOGRAPHER HOOK -> ESCALATING WHATSAPP THREAD (155 frames = 5.17s)
// =========================================================================
export const V4Act1Thread: React.FC<{ showSafeZones?: boolean }> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // f0..46: B-roll visible on V1 with subtle top toast
  // f46..58: Smooth editorial cream canvas transition into centered iPhone WhatsApp thread
  const creamOpacity = interpolate(frame, [44, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneSpring = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 16, stiffness: 160 },
  });
  const phonePush = interpolate(frame, [52, 154], [1.0, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toastY = interpolate(
    spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 190 } }),
    [0, 1],
    [-48, 0]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {/* Top legibility vignette during B-roll phase (f0..54) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - creamOpacity,
          background:
            "linear-gradient(180deg, rgba(14,12,10,0.72) 0%, rgba(14,12,10,0.12) 45%, rgba(14,12,10,0.55) 100%)",
        }}
      />

      {/* B-Roll WhatsApp Notification Toast (f10..52) */}
      {frame >= 10 && creamOpacity < 0.99 && (
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 88,
            right: 132,
            opacity: 1 - creamOpacity,
            backgroundColor: "rgba(250, 249, 246, 0.94)",
            borderRadius: 26,
            padding: "18px 22px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.38)",
            display: "flex",
            alignItems: "center",
            gap: 16,
            transform: `translateY(${toastY}px)`,
          }}
        >
          <WhatsAppBadgeSvg size={44} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: "#111111" }}>
                Sharma Ji • Client
              </span>
              <span style={{ fontSize: 17, color: "#6B655E" }}>now</span>
            </div>
            <div style={{ fontSize: 21, color: "#292524", marginTop: 3 }}>
              Photos mil gayi, kal dekhta hoon...
            </div>
          </div>
        </div>
      )}

      {/* Editorial Cream Canvas Reveal (f44..155) */}
      {creamOpacity > 0.01 && (
        <AbsoluteFill style={{ backgroundColor: "#FAF9F6", opacity: creamOpacity }}>
          <div style={{ width: "100%", height: "100%" }}>
            {frame >= 46 && (
              <PhoneChassis
                scale={interpolate(phoneSpring, [0, 1], [0.92, 1]) * phonePush}
                rotateX={interpolate(phoneSpring, [0, 1], [5, 0])}
              >
                {/* Authentic Light-Mode WhatsApp Header */}
                <div
                  style={{
                    backgroundColor: "#F6F5F3",
                    borderBottom: "1px solid #E5E2DC",
                    padding: "14px 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <Img
                    src={staticFile("images/gallery/client_avatar.jpg")}
                    style={{ width: 48, height: 48, borderRadius: 99, objectFit: "cover" }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#111111" }}>
                      Sharma Ji (Wedding)
                    </div>
                    <div style={{ fontSize: 16, color: "#6B655E" }}>last seen today at 1:48 AM</div>
                  </div>
                  <WhatsAppBadgeSvg size={28} />
                </div>

                {/* Subtle WhatsApp Cream Wallpaper */}
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    backgroundColor: "#EFEAE2",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      padding: "24px 22px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {/* Bubble 1: Photos Delivered */}
                    {frame >= 52 && (
                      <div
                        style={{
                          alignSelf: "flex-end",
                          maxWidth: "82%",
                          backgroundColor: "#D9FDD3",
                          borderRadius: "20px 20px 4px 20px",
                          padding: "16px 20px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                        }}
                      >
                        <div style={{ fontSize: 22, fontWeight: 600, color: "#111111" }}>
                          4,288 Wedding Photos sent 📸
                        </div>
                        <div
                          style={{
                            fontSize: 15,
                            color: "#57655B",
                            marginTop: 6,
                            textAlign: "right",
                          }}
                        >
                          11:42 PM ✓✓
                        </div>
                      </div>
                    )}

                    {/* Bubble 2: Client excuse ("Photos bhej di") */}
                    {frame >= 72 && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          maxWidth: "82%",
                          backgroundColor: "#FFFFFF",
                          borderRadius: "20px 20px 20px 4px",
                          padding: "16px 20px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                          transform: `translateY(${interpolate(
                            spring({
                              frame: frame - 72,
                              fps,
                              config: { damping: 15, stiffness: 200 },
                            }),
                            [0, 1],
                            [18, 0]
                          )}px)`,
                        }}
                      >
                        <div style={{ fontSize: 16, fontWeight: 700, color: "#059669", marginBottom: 4 }}>
                          Sharma Ji
                        </div>
                        <div style={{ fontSize: 22, color: "#111111" }}>
                          Kal transfer pakka kar dunga bhai 🙏
                        </div>
                        <div style={{ fontSize: 15, color: "#78716C", marginTop: 6, textAlign: "right" }}>
                          11:49 PM
                        </div>
                      </div>
                    )}

                    {/* Time-skip Pill: 3 weeks later */}
                    {frame >= 94 && (
                      <div
                        style={{
                          alignSelf: "center",
                          backgroundColor: "rgba(255,255,255,0.88)",
                          padding: "8px 20px",
                          borderRadius: 999,
                          fontSize: 16,
                          fontWeight: 700,
                          color: "#57534E",
                          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                        }}
                      >
                        3 weeks later
                      </div>
                    )}

                    {/* Bubble 3: Ghosting + Unpaid Balance Micro-Tag */}
                    {frame >= 108 && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          maxWidth: "85%",
                          backgroundColor: "#FFFFFF",
                          borderRadius: "20px 20px 20px 4px",
                          padding: "16px 20px",
                          boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                          transform: `translateY(${interpolate(
                            spring({
                              frame: frame - 108,
                              fps,
                              config: { damping: 14, stiffness: 210 },
                            }),
                            [0, 1],
                            [22, 0]
                          )}px)`,
                        }}
                      >
                        <div style={{ fontSize: 16, fontWeight: 700, color: "#059669", marginBottom: 4 }}>
                          Sharma Ji
                        </div>
                        <div style={{ fontSize: 22, color: "#111111", lineHeight: 1.3 }}>
                          Thoda busy hoon... next month pakka!
                        </div>
                        <div
                          style={{
                            marginTop: 12,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            backgroundColor: "#FDF2F4",
                            border: "1px solid rgba(138, 25, 49, 0.28)",
                            color: "#8A1931",
                            padding: "8px 14px",
                            borderRadius: 12,
                            fontSize: 18,
                            fontWeight: 700,
                          }}
                        >
                          <span>₹45,000 Pending • Unpaid</span>
                        </div>
                      </div>
                    )}

                    {/* Bubble 4: Photographer Reminder Left on Seen (f126+) */}
                    {frame >= 126 && (
                      <div
                        style={{
                          alignSelf: "flex-end",
                          maxWidth: "78%",
                          backgroundColor: "#D9FDD3",
                          borderRadius: "20px 20px 4px 20px",
                          padding: "14px 18px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                          transform: `translateY(${interpolate(
                            spring({
                              frame: frame - 126,
                              fps,
                              config: { damping: 15, stiffness: 210 },
                            }),
                            [0, 1],
                            [18, 0]
                          )}px)`,
                        }}
                      >
                        <div style={{ fontSize: 21, fontWeight: 500, color: "#111111" }}>
                          Sir balance kab clear hoga? 🙏
                        </div>
                        <div style={{ fontSize: 15, color: "#0284C7", marginTop: 4, textAlign: "right", fontWeight: 600 }}>
                          1:48 AM ✓✓ Seen
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Authentic WhatsApp Bottom Composer Bar */}
                  <div
                    style={{
                      backgroundColor: "#F6F5F3",
                      borderTop: "1px solid #E5E2DC",
                      padding: "12px 18px 20px",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 99,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#57534E",
                        fontSize: 26,
                        fontWeight: 400,
                      }}
                    >
                      +
                    </div>
                    <div
                      style={{
                        flex: 1,
                        height: 40,
                        borderRadius: 999,
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E5E2DC",
                        padding: "0 16px",
                        display: "flex",
                        alignItems: "center",
                        fontSize: 17,
                        color: "#A8A29E",
                      }}
                    >
                      Message
                    </div>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 99,
                        backgroundColor: "#25D366",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        fontSize: 17,
                        fontWeight: 700,
                      }}
                    >
                      ₹
                    </div>
                  </div>
                </div>
              </PhoneChassis>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* Sound-Off Editorial Headline (Top Safe Zone, transitions white -> ink) */}
      <EditorialHeader
        line1="Payment abhi tak"
        accent="atki hai?"
        darkTheme={creamOpacity < 0.5}
      />

      <SafeZoneDebugGuide visible={showSafeZones} />
    </AbsoluteFill>
  );
};

// =========================================================================
// ACT 2: GALLERY SKELETON LOAD + BEZIER CURSOR TAP -> MATCH-CUT (165 frames = 5.50s)
// =========================================================================
export const V4Act2GalleryMatch: React.FC<{ showSafeZones?: boolean }> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Eased human scroll inside the phone gallery (f40..104)
  const scrollY = interpolate(frame, [40, 74, 104], [0, -145, -72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Bezier cursor arc onto Row 2, Col 2 (index 4 = 06_hero_couple.jpg)
  // Phone inner grid center of tile index 4 at scrollY=-72: x ≈ 520, y ≈ 832
  const cursorT = interpolate(frame, [106, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const p0 = { x: 740, y: 1290 };
  const p1 = { x: 690, y: 950 }; // Control point for curved arc
  const p2 = { x: 520, y: 832 };
  const cursorX =
    (1 - cursorT) * (1 - cursorT) * p0.x +
    2 * (1 - cursorT) * cursorT * p1.x +
    cursorT * cursorT * p2.x;
  const cursorY =
    (1 - cursorT) * (1 - cursorT) * p0.y +
    2 * (1 - cursorT) * cursorT * p1.y +
    cursorT * cursorT * p2.y;

  const isTapped = frame >= 136;
  const tapBounce =
    frame >= 134 && frame <= 143
      ? interpolate(frame, [134, 138, 143], [1, 0.9, 1], { extrapolateRight: "clamp" })
      : 1;

  // Tap ripple ring (f137..152)
  const rippleProgress = interpolate(frame, [137, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Watermark pulse synced to spoken "watermarked 4K previews" (~f78..98)
  const wmBadgeScale =
    frame >= 78 && frame <= 98
      ? interpolate(frame, [78, 86, 98], [1, 1.09, 1], { extrapolateRight: "clamp" })
      : 1;

  // Match-Cut Expansion (f142..164): Tile index 4 expands seamlessly to fill the exact PhoneChassis screen!
  const matchT = interpolate(frame, [142, 164], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Fade in Act 3 Lightbox Chrome during final 10 frames of expansion for zero-pop continuity
  const lightboxChromeOpacity = interpolate(frame, [154, 164], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const entryScale = interpolate(frame, [0, 12], [1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Exact measured tile 4 rect at scrollY = -72:
  // x=417.3, y=716, w=205.3, h=232 -> expands to (180, 352, 680, 1120, rx=42)
  const mcLeft = interpolate(matchT, [0, 1], [417.3, 180]);
  const mcTop = interpolate(matchT, [0, 1], [716, 352]);
  const mcWidth = interpolate(matchT, [0, 1], [205.3, 680]);
  const mcHeight = interpolate(matchT, [0, 1], [232, 1120]);
  const mcRadius = interpolate(matchT, [0, 1], [16, 42]);

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <EditorialHeader line1="4K previews bhejo." accent="Bina risk." />

      <PhoneChassis scale={entryScale}>
        {/* InstantGallery App Header */}
        <div
          style={{
            position: "relative",
            padding: "14px 24px 12px",
            borderBottom: "1px solid #E7E5E4",
            backgroundColor: "#FAF9F6",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 20,
            flexShrink: 0,
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6B655E", letterSpacing: "0.08em" }}>
              CLIENT GALLERY • 4,288 PHOTOS
            </div>
            <div
              className="font-serif-luxury"
              style={{ fontSize: 36, fontWeight: 600, color: "#111111", lineHeight: 1.05 }}
            >
              Kavya &amp; Kabir
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 14px",
              borderRadius: 999,
              backgroundColor: "#FDF2F4",
              border: "1px solid rgba(138, 25, 49, 0.25)",
              color: "#8A1931",
              fontSize: 15,
              fontWeight: 700,
              transform: `scale(${wmBadgeScale})`,
            }}
          >
            <Lock size={14} />
            <span>Watermark Active</span>
          </div>
        </div>

        {/* Realistic Gallery Tabs */}
        <div
          style={{
            position: "relative",
            padding: "10px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #EFEAE2",
            backgroundColor: "#FAF9F6",
            fontSize: 15,
            fontWeight: 600,
            color: "#6B655E",
            zIndex: 20,
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 18 }}>
            <span style={{ color: "#111111", fontWeight: 700, borderBottom: "2px solid #111111", paddingBottom: 4 }}>
              All Highlights
            </span>
            <span>Favorites</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              color: "#8A1931",
              fontWeight: 700,
            }}
          >
            <Download size={14} />
            <span>4K Locked</span>
          </div>
        </div>

        {/* 12 Unique Photo Tiles with Skeleton Shimmer -> Staggered Pop -> Scroll */}
        <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
          <div
            style={{
              padding: "14px 20px",
              transform: `translateY(${scrollY}px)`,
            }}
          >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            {GALLERY_V4_PHOTOS.map((src, idx) => {
              const revealFrame = 12 + idx * 2;
              const tileLoaded = frame >= revealFrame;
              const tilePop = spring({
                frame: Math.max(0, frame - revealFrame),
                fps,
                config: { damping: 14, stiffness: 220 },
              });
              const isHeroTile = idx === 4;
              const hoverGlow = isHeroTile && frame >= 130 && frame < 143;

              return (
                <div
                  key={idx}
                  style={{
                    height: 232,
                    borderRadius: 16,
                    overflow: "hidden",
                    backgroundColor: "#EFEAE2",
                    position: "relative",
                    boxShadow: hoverGlow
                      ? "0 0 0 3px #CFA34D, 0 14px 28px rgba(17,17,17,0.18)"
                      : "0 4px 12px rgba(17,17,17,0.06)",
                    transform: isHeroTile
                      ? `scale(${hoverGlow ? 1.04 * tapBounce : 1})`
                      : "scale(1)",
                  }}
                >
                  {/* Skeleton shimmer state before photo resolves */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `linear-gradient(110deg, #ECE6DC 20%, #F7F4EE 50%, #ECE6DC 80%)`,
                      backgroundPositionX: `${(frame * 14) % 200}%`,
                    }}
                  />
                  {tileLoaded && (
                    <>
                      <Img
                        src={staticFile(src)}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: interpolate(tilePop, [0, 1], [0, 1]),
                          transform: `scale(${interpolate(tilePop, [0, 1], [0.92, 1])})`,
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 8,
                          right: 8,
                          backgroundColor: "rgba(17,17,17,0.52)",
                          color: "rgba(255,255,255,0.88)",
                          padding: "2px 7px",
                          borderRadius: 6,
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          opacity: interpolate(tilePop, [0, 1], [0, 1]),
                        }}
                      >
                        PREVIEW
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          </div>
        </div>
      </PhoneChassis>

      {/* Match-Cut Expanding Hero Photo (f142..165) */}
      {frame >= 142 && (
        <div
          style={{
            position: "absolute",
            left: mcLeft,
            top: mcTop,
            width: mcWidth,
            height: mcHeight,
            borderRadius: mcRadius,
            overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
            zIndex: 45,
          }}
        >
          <Img
            src={staticFile("images/gallery_v4/06_hero_couple.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          {/* Crossfade in Lightbox Top Chrome + Watermark so Act 2 -> Act 3 has zero pop */}
          {lightboxChromeOpacity > 0.01 && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  padding: "36px 24px 20px",
                  background: "linear-gradient(180deg, rgba(13,12,11,0.78) 0%, transparent 100%)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#FAF9F6",
                  opacity: lightboxChromeOpacity,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Img
                    src={staticFile("images/brand_logo.png")}
                    style={{ width: 28, height: 28, borderRadius: 7 }}
                  />
                  <span style={{ fontSize: 19, fontWeight: 600 }}>Bandhan Studio • 4K</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 16px",
                    borderRadius: 999,
                    backgroundColor: "rgba(17, 17, 17, 0.72)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    color: "#FAF9F6",
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  <Lock size={15} />
                  <span>Watermarked Preview</span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 310,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  opacity: lightboxChromeOpacity * 0.92,
                }}
              >
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.28)",
                    borderBottom: "1px solid rgba(255,255,255,0.28)",
                    padding: "14px 0",
                    margin: "0 48px",
                    background: "rgba(17,17,17,0.18)",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <div
                    className="font-serif-luxury"
                    style={{
                      fontSize: 30,
                      fontStyle: "italic",
                      letterSpacing: "0.2em",
                      color: "rgba(255,255,255,0.95)",
                      textShadow: "0 4px 18px rgba(0,0,0,0.85)",
                    }}
                  >
                    BANDHAN STUDIO • PREVIEW
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.24em",
                      color: "rgba(250,249,246,0.78)",
                      marginTop: 4,
                    }}
                  >
                    4K DOWNLOAD LOCKED UNTIL BALANCE CLEAR
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Tap Ripple Ring */}
      {isTapped && frame < 153 && (
        <div
          style={{
            position: "absolute",
            left: p2.x - 42,
            top: p2.y - 42,
            width: 84,
            height: 84,
            borderRadius: 999,
            border: "3px solid #CFA34D",
            opacity: 1 - rippleProgress,
            transform: `scale(${0.4 + rippleProgress * 1.3})`,
            zIndex: 55,
          }}
        />
      )}

      {/* Mobile Touch Tap Indicator (replaces desktop MousePointer2) */}
      {frame >= 106 && frame < 155 && (
        <TouchTapIndicator frame={frame} tapFrame={136} x={cursorX} y={cursorY} color="#CFA34D" />
      )}

      <SafeZoneDebugGuide visible={showSafeZones} />
    </AbsoluteFill>
  );
};

// =========================================================================
// ACT 3: REAL RACK-FOCUS + GPAY/PHONEPE/PAYTM + ₹0 FEE PROOF (213 frames = 7.10s)
// Sits OVER live-moving, rack-blurred couple_hero_4k.jpg on V1!
// =========================================================================
export const V4Act3UpiRack: React.FC<{ showSafeZones?: boolean }> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act 3 starts at global 10.67s:
  // "G Pay" @ +2.05s (f61), "PhonePe" @ +2.61s (f78), "Paytm" @ +3.25s (f97)
  // "balance clear kare" @ +3.97s (f119) -> Tap Pay @ f126 -> Spinner f128..146
  // "seedha bank mein, zero commission!" @ +4.93s (f148) -> ₹0 Fee Proof + Watermark dissolves!

  const modalIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 16, stiffness: 165 },
  });

  // Camera Rack-Focus Zoom onto UPI Sheet (f46..158) then pull back to crisp unlocked 4K portrait!
  const zoomIn = interpolate(frame, [46, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const zoomOut = interpolate(frame, [162, 186], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rackIntensity = Math.max(0, zoomIn - zoomOut);
  const phoneCamZoom = 1 + 0.08 * rackIntensity;
  const unlockFlash =
    frame >= 148 && frame <= 170
      ? interpolate(frame, [148, 154, 170], [0, 0.28, 0], { extrapolateRight: "clamp" })
      : 0;
  const shimmerX = interpolate(frame, [154, 184], [-180, 740], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Highlight active UPI pill synced to spoken words!
  const activeMethod: "gpay" | "phonepe" | "paytm" =
    frame >= 60 && frame < 77
      ? "gpay"
      : frame >= 77 && frame < 96
      ? "phonepe"
      : frame >= 96 && frame < 114
      ? "paytm"
      : "gpay"; // Selected GPay for payment
  const activeMethodName =
    activeMethod === "phonepe" ? "PhonePe" : activeMethod === "paytm" ? "Paytm" : "GPay";

  const isProcessing = frame >= 128 && frame < 148;
  const isPaid = frame >= 148;

  const wmOpacity = interpolate(frame, [148, 168], [0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bezier cursor clicks GPay (f114..122) then Pay button (f122..128)
  const cX =
    frame < 121
      ? interpolate(frame, [108, 118], [760, 298], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        })
      : interpolate(frame, [121, 127], [298, 520], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });
  const cY =
    frame < 121
      ? interpolate(frame, [108, 118], [1360, 1085], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        })
      : interpolate(frame, [121, 127], [1085, 1245], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });
  const payTap =
    frame >= 125 && frame <= 131 ? interpolate(frame, [125, 128, 131], [1, 0.94, 1]) : 1;

  // Headline swap at f148 ("Seedha bank. ₹0 fee.")
  const showZeroFeeHead = frame >= 146;

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {/* Editorial #FAF9F6 Passe-Partout Mat with EXACT Rounded Cutout for V1 couple_hero_4k.jpg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${phoneCamZoom})`,
          transformOrigin: "520px 980px",
        }}
      >
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <path
            fillRule="evenodd"
            fill="#FAF9F6"
            d="M0 0 H1080 V1920 H0 Z M222 352 H818 A42 42 0 0 1 860 394 V1430 A42 42 0 0 1 818 1472 H222 A42 42 0 0 1 180 1430 V394 A42 42 0 0 1 222 352 Z"
          />
        </svg>

        {/* Outer Phone Bezel Border matching PhoneChassis */}
        <div
          style={{
            position: "absolute",
            left: 170,
            top: 342,
            width: 700,
            height: 1140,
            borderRadius: 52,
            border: "10px solid #1C1917",
            boxShadow: "0 40px 100px rgba(17, 17, 17, 0.16)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
        {/* Rack-Focus Dark Depth Dim over blurred V1 portrait when UPI modal is active */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(14, 12, 10, ${0.44 * rackIntensity})`,
            pointerEvents: "none",
          }}
        />

        {/* Lightbox Top Chrome */}
        <div
          style={{
            padding: "36px 24px 20px",
            background: "linear-gradient(180deg, rgba(13,12,11,0.78) 0%, transparent 100%)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#FAF9F6",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img
              src={staticFile("images/brand_logo.png")}
              style={{ width: 28, height: 28, borderRadius: 7 }}
            />
            <span style={{ fontSize: 19, fontWeight: 600 }}>Bandhan Studio • 4K</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 16px",
              borderRadius: 999,
              backgroundColor: isPaid ? "rgba(5, 150, 105, 0.92)" : "rgba(17, 17, 17, 0.72)",
              border: isPaid ? "1px solid #34D399" : "1px solid rgba(255,255,255,0.22)",
              color: "#FAF9F6",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            {isPaid ? <Unlock size={15} /> : <Lock size={15} />}
            <span>{isPaid ? "4K Unlocked" : "Watermarked Preview"}</span>
          </div>
        </div>

        {/* Lower-Third Editorial Watermark + Subtle Protection Lines (Never touches couple faces; fades to 0% on payment!) */}
        {wmOpacity > 0.01 && (
          <div
            style={{
              position: "absolute",
              bottom: 310,
              left: 0,
              right: 0,
              textAlign: "center",
              opacity: wmOpacity * (1 - 0.45 * rackIntensity),
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.28)",
                borderBottom: "1px solid rgba(255,255,255,0.28)",
                padding: "14px 0",
                margin: "0 48px",
                background: "rgba(17,17,17,0.18)",
                backdropFilter: "blur(2px)",
              }}
            >
              <div
                className="font-serif-luxury"
                style={{
                  fontSize: 30,
                  fontStyle: "italic",
                  letterSpacing: "0.2em",
                  color: "rgba(255,255,255,0.95)",
                  textShadow: "0 4px 18px rgba(0,0,0,0.85)",
                }}
              >
                BANDHAN STUDIO • PREVIEW
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  color: "rgba(250,249,246,0.78)",
                  marginTop: 4,
                }}
              >
                4K DOWNLOAD LOCKED UNTIL BALANCE CLEAR
              </div>
            </div>
          </div>
        )}

        {/* Emerald Unlock Flash Ring on Payment Settlement */}
        {unlockFlash > 0.01 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              border: "6px solid #10B981",
              borderRadius: 42,
              backgroundColor: `rgba(16, 185, 129, ${unlockFlash * 0.45})`,
              opacity: unlockFlash * 3.5,
              pointerEvents: "none",
              zIndex: 18,
            }}
          />
        )}

        {/* Interactive UPI Sheet (Rack-Focus Foreground inside zoomed camera frame) */}
        {frame >= 42 && (
          <div
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              bottom: 20,
              backgroundColor: "rgba(250, 249, 246, 0.98)",
              borderRadius: 28,
              padding: "22px 22px",
              boxShadow: "0 28px 70px rgba(0,0,0,0.52)",
              border: isPaid ? "2px solid #059669" : "1px solid rgba(255,255,255,0.6)",
              transform: `translateY(${interpolate(modalIn, [0, 1], [140, 0])}px)`,
              zIndex: 25,
            }}
          >
            {!isPaid ? (
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#6B655E" }}>
                      UNLOCK 4,288 MASTER PHOTOS
                    </div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: "#111111" }}>
                      ₹45,000
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "#ECFDF5",
                      color: "#059669",
                      padding: "6px 12px",
                      borderRadius: 999,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    0% UPI Fee
                  </div>
                </div>

                {/* Real GPay / PhonePe / Paytm Brand Option Pills */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  {[
                    { id: "gpay", label: "GPay", icon: <GPayLogoSvg /> },
                    { id: "phonepe", label: "PhonePe", icon: <PhonePeLogoSvg /> },
                    { id: "paytm", label: "Paytm", icon: <PaytmLogoSvg /> },
                  ].map((opt) => {
                    const isActive = activeMethod === opt.id;
                    return (
                      <div
                        key={opt.id}
                        style={{
                          padding: "12px 10px",
                          borderRadius: 16,
                          backgroundColor: isActive ? "#FFFFFF" : "#F3EFE8",
                          border: isActive ? "2.5px solid #111111" : "1.5px solid #E5DFD6",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          boxShadow: isActive ? "0 8px 20px rgba(17,17,17,0.12)" : "none",
                          transform: `scale(${isActive ? 1.03 : 1})`,
                        }}
                      >
                        {opt.icon}
                        <span style={{ fontSize: 15, fontWeight: 700, color: "#111111" }}>
                          {opt.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Pay / Processing Button */}
                <div
                  style={{
                    transform: `scale(${payTap})`,
                    backgroundColor: isProcessing ? "#292524" : "#111111",
                    color: "#FAF9F6",
                    padding: "16px 24px",
                    borderRadius: 999,
                    fontSize: 21,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  {isProcessing ? (
                    <>
                      <div
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 99,
                          border: "3px solid rgba(255,255,255,0.3)",
                          borderTopColor: "#CFA34D",
                          transform: `rotate(${frame * 24}deg)`,
                        }}
                      />
                      <span>Verifying UPI...</span>
                    </>
                  ) : (
                    <span>Pay ₹45,000 via {activeMethodName}</span>
                  )}
                </div>
              </div>
            ) : (
              /* Paid: ₹0 Fee Proof + Active 4K Download Bar */
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 99,
                      backgroundColor: "#059669",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#111111" }}>
                      ₹45,000 Sent = ₹45,000 Received
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#059669" }}>
                      ₹0 Fee • Settled Direct to Bank
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    padding: "15px 22px",
                    borderRadius: 999,
                    fontSize: 20,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    boxShadow: "0 8px 24px rgba(5, 150, 105, 0.3)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: shimmerX,
                      width: 110,
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                      transform: "skewX(-20deg)",
                      pointerEvents: "none",
                    }}
                  />
                  <Download size={20} />
                  <span>Download 4K Masters ✓</span>
                </div>
              </div>
            )}
          </div>
        )}
        </div>
      </div>

      {/* Sound-Off Editorial Headlines */}
      {!showZeroFeeHead ? (
        <EditorialHeader line1="Pay hote hi" accent="4K unlock." />
      ) : (
        <div
          style={{
            position: "absolute",
            top: 132,
            left: 88,
            right: 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 10,
            zIndex: 50,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Img
              src={staticFile("images/brand_logo.png")}
              style={{ width: 28, height: 28, borderRadius: 7 }}
            />
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "#6B655E",
                textTransform: "uppercase",
              }}
            >
              InstantGallery
            </span>
          </div>
          <div
            className="font-serif-luxury"
            style={{ fontSize: 58, fontWeight: 600, lineHeight: 1.06, color: "#111111" }}
          >
            Seedha bank.{" "}
            <span style={{ fontStyle: "italic", color: "#059669" }}>₹0 fee.</span>
          </div>
        </div>
      )}

      {/* Mobile Touch Tap Indicator during GPay selection & Pay click */}
      {frame >= 108 && frame < 142 && (
        <TouchTapIndicator frame={frame} tapFrame={124} x={cX} y={cY} color="#059669" />
      )}

      <SafeZoneDebugGuide visible={showSafeZones} />
    </AbsoluteFill>
  );
};

// =========================================================================
// ACT 4: ANIMATED VIP OFFER COUNTER + SEQUENTIAL CHECKMARKS (128 frames = 4.27s)
// Sits OVER Optical-Flow broll_couple_v4.mp4 on V1!
// =========================================================================
export const V4Act4VipOffer: React.FC<{ showSafeZones?: boolean }> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 165 },
  });

  // Animated price countdown ₹35,000 -> ₹0 (f8..42)
  const countProgress = interpolate(frame, [8, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const displayPrice = Math.round(35000 * (1 - countProgress));
  const formattedPrice = displayPrice.toLocaleString("en-IN");

  const features = [
    { start: 44, label: "4K Uncompressed Delivery" },
    { start: 64, label: "0% UPI Bank Settlement" },
    { start: 84, label: "₹0 Upfront • No Card Needed" },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, rgba(250,249,246,0.74), rgba(250,249,246,0.92) 90%)",
      }}
    >
      <EditorialHeader line1="6 months VIP" accent="bilkul free." />

      {/* Centered VIP Atelier Card (Safely clear of bottom 384px and right 120px) */}
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 130,
          top: 390,
          backgroundColor: "#FFFFFF",
          borderRadius: 42,
          padding: "56px 48px",
          border: "1px solid #E3D8CC",
          boxShadow: "0 36px 90px rgba(108, 81, 67, 0.14)",
          textAlign: "center",
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])}) translateY(${interpolate(
            frame,
            [0, 128],
            [8, -8]
          )}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#8A1931",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          <Sparkles size={18} />
          <span>VIP Atelier Pass</span>
        </div>

        {/* Struck-through ₹35,000/yr */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: "#8C7D73",
            textDecoration: "line-through",
            marginBottom: 4,
          }}
        >
          ₹35,000/yr
        </div>

        {/* Rolling Counter -> ₹0 */}
        <div
          className="font-serif-luxury"
          style={{
            fontSize: 136,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: countProgress >= 0.99 ? "#111111" : "#6C5143",
            lineHeight: 0.98,
          }}
        >
          ₹{formattedPrice}
        </div>

        <div
          className="font-serif-luxury"
          style={{
            fontSize: 44,
            fontStyle: "italic",
            color: "#111111",
            marginTop: 10,
            marginBottom: 34,
          }}
        >
          6 Months VIP Atelier
        </div>

        {/* 3 Sequential Spring-Pop Feature Checkmarks */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
          {features.map((feat, i) => {
            const p = spring({
              frame: Math.max(0, frame - feat.start),
              fps,
              config: { damping: 14, stiffness: 210 },
            });
            const vis = frame >= feat.start;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  backgroundColor: "#FAF9F6",
                  border: "1px solid #EAE4DB",
                  padding: "14px 26px",
                  borderRadius: 999,
                  width: "88%",
                  justifyContent: "center",
                  opacity: vis ? interpolate(p, [0, 1], [0, 1]) : 0,
                  transform: `translateY(${vis ? interpolate(p, [0, 1], [16, 0]) : 16}px) scale(${
                    vis ? interpolate(p, [0, 1], [0.94, 1]) : 0.94
                  })`,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 99,
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Check size={16} strokeWidth={3} />
                </div>
                <span style={{ fontSize: 22, fontWeight: 700, color: "#111111" }}>
                  {feat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SafeZoneDebugGuide visible={showSafeZones} />
    </AbsoluteFill>
  );
};

// =========================================================================
// ACT 5: STAGGERED LUXURY BRAND OUTRO (120 frames = 4.00s)
// Sits OVER Optical-Flow broll_couple_v4.mp4 on V1!
// =========================================================================
export const V4Act5Outro: React.FC<{ showSafeZones?: boolean }> = ({ showSafeZones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({ frame, fps, config: { damping: 14, stiffness: 170 } });
  const titleSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const tagSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 14, stiffness: 190 },
  });
  const outroBreath = interpolate(frame, [45, 120], [1.0, 1.022], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaShimmerX = interpolate(frame, [60, 102], [-140, 380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgba(18,15,13,0.78) 0%, rgba(12,10,9,0.92) 85%)",
      }}
    >
      {/* Centered Staggered Stack strictly above bottom 384px (y < 1460) and clear of right 120px */}
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 120,
          top: 350,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${outroBreath})`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile("images/brand_logo.png")}
          style={{
            width: 156,
            height: 156,
            borderRadius: 38,
            boxShadow: "0 28px 70px rgba(0,0,0,0.65)",
            marginBottom: 28,
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.82, 1])})`,
          }}
        />

        <div
          style={{
            opacity: interpolate(titleSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(titleSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            className="font-serif-luxury"
            style={{
              fontSize: 88,
              fontWeight: 600,
              fontStyle: "italic",
              color: "#FAF9F6",
              lineHeight: 1.0,
            }}
          >
            InstantGallery
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.28em",
              color: "#CFA34D",
              marginTop: 10,
              marginBottom: 34,
            }}
          >
            BY STUDIO OS
          </div>
        </div>

        <div
          className="font-serif-luxury"
          style={{
            fontSize: 44,
            color: "#FAF9F6",
            lineHeight: 1.24,
            marginBottom: 34,
            opacity: interpolate(tagSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(tagSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          Every photo delivered.
          <br />
          Every rupee collected.
        </div>

        {/* Separate Offer Pill + Separate Tactile Start Free CTA + Clean Domain */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: interpolate(ctaSpring, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 24px",
              borderRadius: 999,
              border: "1px solid rgba(207, 163, 77, 0.55)",
              backgroundColor: "rgba(207, 163, 77, 0.14)",
              color: "#F3E9DA",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            <ShieldCheck size={18} color="#CFA34D" />
            <span>6 Months VIP Free • ₹0 Upfront</span>
          </div>

          <div
            style={{
              position: "relative",
              overflow: "hidden",
              backgroundColor: "#FAF9F6",
              color: "#111111",
              padding: "22px 68px",
              borderRadius: 999,
              fontSize: 30,
              fontWeight: 800,
              boxShadow: "0 18px 45px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: ctaShimmerX,
                width: 90,
                background:
                  "linear-gradient(90deg, transparent, rgba(207,163,77,0.42), transparent)",
                transform: "skewX(-20deg)",
                pointerEvents: "none",
              }}
            />
            Start free
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "rgba(250, 249, 246, 0.78)",
              letterSpacing: "0.04em",
            }}
          >
            instantgallery.app
          </div>
        </div>
      </div>

      <SafeZoneDebugGuide visible={showSafeZones} />
    </AbsoluteFill>
  );
};
