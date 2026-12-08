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
import { Check, Lock, MousePointer2, Unlock } from "lucide-react";
import "../../styles.css";

const GALLERY_TILES = Array.from({ length: 15 }, (_, i) =>
  `images/gallery/tile_${String(i + 1).padStart(2, "0")}.jpg`
);

const V3_CAPTIONS = [
  { start: 0.0, end: 2.2, text: "Bhai, wedding shoot free mein kiya tha?" },
  { start: 2.25, end: 3.6, text: "Payment abhi tak atka hai?" },
  { start: 3.65, end: 5.05, text: "Ab scene badlo!" },
  { start: 5.1, end: 7.4, text: "Client ko watermarked 4K previews dikhao" },
  { start: 7.45, end: 8.7, text: "Full-res download?" },
  { start: 8.75, end: 11.1, text: "Pehle GPay, PhonePe ya Paytm se balance clear" },
  { start: 11.15, end: 12.85, text: "Seedha tere bank mein — 0% commission!" },
  { start: 12.9, end: 15.6, text: "Aur sun, 6 months VIP Atelier free!" },
  { start: 15.65, end: 17.3, text: "No upfront • No card" },
];

// 1. Act 1 Transparent Overlay (151 frames = 5.03s): iOS Notifications + Iris Flip
export const Act1NotifsLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {/* Subtle top/bottom gradient for legibility over raw V1 B-roll */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(12,10,9,0.52) 0%, rgba(12,10,9,0) 40%, rgba(12,10,9,0.62) 100%)",
        }}
      />

      {frame >= 12 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 48,
            right: 48,
            backgroundColor: "rgba(250, 249, 246, 0.90)",
            borderRadius: 28,
            padding: "20px 24px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            display: "flex",
            alignItems: "center",
            gap: 18,
            transform: `translateY(${interpolate(
              spring({ frame: frame - 12, fps, config: { damping: 15, stiffness: 200 } }),
              [0, 1],
              [-60, 0]
            )}px)`,
          }}
        >
          <Img
            src={staticFile("images/gallery/client_avatar.jpg")}
            style={{ width: 64, height: 64, borderRadius: 16, objectFit: "cover" }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 23, fontWeight: 700, color: "#111111" }}>
                Sharma Ji • WhatsApp
              </span>
              <span style={{ fontSize: 18, color: "#6B655E" }}>now</span>
            </div>
            <div style={{ fontSize: 22, color: "#292524", marginTop: 4 }}>
              Bhai thoda busy hoon... payment next month pakka 🙏
            </div>
          </div>
        </div>
      )}

      {frame >= 56 && (
        <div
          style={{
            position: "absolute",
            top: 266,
            left: 48,
            right: 48,
            backgroundColor: "rgba(250, 249, 246, 0.86)",
            borderRadius: 26,
            padding: "18px 24px",
            boxShadow: "0 18px 45px rgba(0,0,0,0.3)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            transform: `translateY(${interpolate(
              spring({ frame: frame - 56, fps, config: { damping: 15, stiffness: 200 } }),
              [0, 1],
              [-40, 0]
            )}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 21, fontWeight: 700, color: "#111111" }}>
              25GB_Wedding_RAW.zip
            </div>
            <div style={{ fontSize: 19, color: "#6B655E" }}>
              Client downloaded 3 weeks ago • ₹45,000 Pending
            </div>
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#8A1931" }}>Unpaid</span>
        </div>
      )}

      {frame >= 110 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#FAF9F6",
            opacity: interpolate(frame, [110, 151], [0, 0.94], { extrapolateRight: "clamp" }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: interpolate(frame, [114, 126], [0, 1], { extrapolateRight: "clamp" }),
              transform: `scale(${interpolate(frame, [114, 151], [0.92, 1.04])})`,
            }}
          >
            <Img
              src={staticFile("images/brand_logo.png")}
              style={{ width: 68, height: 68, borderRadius: 18 }}
            />
            <span
              className="font-serif-luxury"
              style={{ fontSize: 64, fontWeight: 600, fontStyle: "italic", color: "#111111" }}
            >
              InstantGallery
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 2. Act 2 Gallery Scroll Plate (54 frames = 1.80s): Kavya & Kabir 15-Photo Grid
export const Act2GalleryLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
      <div
        style={{
          padding: "92px 48px 24px",
          borderBottom: "1px solid #E7E5E4",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          backgroundColor: "#FAF9F6",
          zIndex: 20,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <Img
              src={staticFile("images/brand_logo.png")}
              style={{ width: 28, height: 28, borderRadius: 7 }}
            />
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#6B655E",
                letterSpacing: "0.08em",
              }}
            >
              CLIENT GALLERY
            </span>
          </div>
          <div
            className="font-serif-luxury"
            style={{ fontSize: 54, fontWeight: 600, color: "#111111", lineHeight: 1.05 }}
          >
            Kavya &amp; Kabir
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "#F3E9DA",
            color: "#6C5143",
            fontSize: 19,
            fontWeight: 700,
          }}
        >
          <Lock size={17} />
          <span>Preview Mode</span>
        </div>
      </div>

      <div
        style={{
          padding: "24px 36px",
          transform: `translateY(${interpolate(frame, [0, 54], [0, -180])}px) scale(${interpolate(
            frame,
            [0, 54],
            [1.0, 1.05]
          )})`,
          transformOrigin: "center top",
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          {GALLERY_TILES.map((tileSrc, idx) => (
            <div
              key={idx}
              style={{
                height: 315,
                borderRadius: 18,
                overflow: "hidden",
                backgroundColor: "#EFEAE2",
                boxShadow: "0 8px 24px rgba(17,17,17,0.06)",
              }}
            >
              <Img
                src={staticFile(tileSrc)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 3. Act 3 Transparent UPI & Watermark Overlay (180 frames = 6.00s, sits OVER raw couple_hero_4k.jpg on V1!)
export const Act3UpiOverlayLayer: React.FC = () => {
  const frame = useCurrentFrame();
  // Local frames 0..180 correspond to global frames 205..385
  const paid = frame >= 127;
  const wmOpacity = interpolate(frame, [127, 147], [0.92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorX = interpolate(frame, [80, 105], [640, 810], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [80, 105], [1340, 1520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tapScale =
    frame >= 105 && frame <= 115
      ? interpolate(frame, [105, 110, 115], [1, 0.92, 1])
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {/* Top Minimal Viewer Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          padding: "86px 48px 28px",
          background: "linear-gradient(180deg, rgba(13,12,11,0.75) 0%, transparent 100%)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#FAF9F6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Img
            src={staticFile("images/brand_logo.png")}
            style={{ width: 32, height: 32, borderRadius: 8 }}
          />
          <span style={{ fontSize: 24, fontWeight: 600 }}>Bandhan Studio • 4K</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "9px 20px",
            borderRadius: 999,
            backgroundColor: paid ? "rgba(25,56,36,0.9)" : "rgba(17,17,17,0.72)",
            border: paid ? "1px solid #10B981" : "1px solid rgba(255,255,255,0.2)",
            color: paid ? "#A7F3D0" : "#FAF9F6",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          {paid ? <Unlock size={18} /> : <Lock size={18} />}
          <span>{paid ? "4K Original Unlocked" : "Watermarked Preview"}</span>
        </div>
      </div>

      {/* Lower-Third Watermark (Fades to 0% upon UPI settlement) */}
      {wmOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            bottom: 430,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: wmOpacity,
          }}
        >
          <div
            className="font-serif-luxury"
            style={{
              fontSize: 42,
              fontStyle: "italic",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,0.92)",
              textShadow: "0 4px 20px rgba(0,0,0,0.8)",
            }}
          >
            BANDHAN STUDIO • PREVIEW
          </div>
        </div>
      )}

      {/* UPI Settlement Sheet */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          bottom: 205,
          backgroundColor: "rgba(250, 249, 246, 0.96)",
          borderRadius: 32,
          padding: "28px 32px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
        }}
      >
        {!paid ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 21, fontWeight: 600, color: "#6B655E" }}>
                GPay • PhonePe • Paytm (0% Commission)
              </div>
              <div style={{ fontSize: 46, fontWeight: 800, color: "#111111", marginTop: 4 }}>
                ₹45,000
              </div>
            </div>
            <div
              style={{
                transform: `scale(${tapScale})`,
                backgroundColor: "#111111",
                color: "#FAF9F6",
                padding: "20px 36px",
                borderRadius: 999,
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              Pay &amp; Unlock
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 99,
                backgroundColor: "#111111",
                color: "#CFA34D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={32} strokeWidth={3} />
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#111111" }}>
                ₹45,000 Settled Direct to Bank
              </div>
              <div style={{ fontSize: 21, color: "#6B655E" }}>
                0% commission • 4K downloads unlocked
              </div>
            </div>
          </div>
        )}
      </div>

      {frame >= 80 && frame < 123 && (
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            zIndex: 40,
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.45))",
          }}
        >
          <MousePointer2 size={46} fill="#FFFFFF" color="#111111" />
        </div>
      )}
    </AbsoluteFill>
  );
};

// 4. Act 4 Transparent VIP Offer Card (134 frames = 4.47s, sits OVER slow-mo broll_couple.mp4 on V1!)
export const Act4VipOverlayLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, rgba(250,249,246,0.78), rgba(250,249,246,0.92) 90%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 72px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 40,
          padding: "64px 52px",
          border: "1px solid #E3D8CC",
          boxShadow: "0 35px 90px rgba(108,81,67,0.14)",
          width: "100%",
          transform: `scale(${interpolate(
            spring({ frame, fps, config: { damping: 14, stiffness: 170 } }),
            [0, 1],
            [0.92, 1]
          )})`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "#8A1931",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          VIP ATELIER PASS
        </div>
        <div
          className="font-serif-luxury"
          style={{ fontSize: 148, fontWeight: 700, color: "#111111", lineHeight: 1.0 }}
        >
          ₹0
        </div>
        <div
          className="font-serif-luxury"
          style={{ fontSize: 48, fontStyle: "italic", color: "#111111", marginTop: 10, marginBottom: 24 }}
        >
          6 Months Free
        </div>
        <div style={{ fontSize: 26, color: "#6B655E", fontWeight: 500 }}>
          No upfront • No credit card required
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 5. Act 5 Transparent Brand Outro Overlay (141 frames = 4.70s, sits OVER slow-mo broll_couple.mp4 on V1!)
export const Act5OutroOverlayLayer: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 45%, rgba(20,17,15,0.58) 0%, rgba(17,17,17,0.92) 85%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 76px",
        opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <Img
        src={staticFile("images/brand_logo.png")}
        style={{
          width: 190,
          height: 190,
          borderRadius: 46,
          boxShadow: "0 30px 80px rgba(0,0,0,0.65)",
          marginBottom: 34,
        }}
      />
      <div
        className="font-serif-luxury"
        style={{ fontSize: 94, fontWeight: 600, fontStyle: "italic", color: "#FAF9F6", lineHeight: 1.0 }}
      >
        InstantGallery
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: "0.26em",
          color: "#CFA34D",
          marginTop: 12,
          marginBottom: 40,
        }}
      >
        BY STUDIO OS
      </div>
      <div
        className="font-serif-luxury"
        style={{ fontSize: 48, color: "#FAF9F6", lineHeight: 1.25, marginBottom: 42 }}
      >
        Payment pe control.
        <br />
        Delivery superfast.
      </div>
      <div
        style={{
          backgroundColor: "#FAF9F6",
          color: "#111111",
          padding: "24px 68px",
          borderRadius: 999,
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        Start free • instantgallery.app
      </div>
    </AbsoluteFill>
  );
};

// 6. V3 Captions Only Transparent Track (519 frames = 17.30s, sits on V3!)
export const V3CaptionsLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const activeCaption = V3_CAPTIONS.find((c) => t >= c.start && t <= c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      {activeCaption && (
        <div
          style={{
            position: "absolute",
            bottom: 108,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(17, 17, 17, 0.80)",
              color: "#FAF9F6",
              padding: "12px 26px",
              borderRadius: 999,
              fontSize: 29,
              fontWeight: 600,
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            }}
          >
            {activeCaption.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
