import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioCueSequence } from "../../remotion-kit";

// --- PURE LUXURY LIGHT-MODE COLOR TOKENS ---
const C = {
  bgCanvas: "#F8F9FD",
  bgSubtle: "#F1F4FA",
  cardBg: "#FFFFFF",
  cardBorder: "rgba(15, 23, 42, 0.08)",
  cardBorderActive: "rgba(37, 99, 235, 0.25)",
  shadowSoft: "0 20px 45px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04)",
  shadowElevated: "0 30px 70px rgba(37, 99, 235, 0.12), 0 4px 14px rgba(15, 23, 42, 0.06)",
  textMain: "#0F172A", // Deep Obsidian Charcoal
  textMuted: "#64748B", // Slate Muted
  textSubtle: "#94A3B8",
  royalBlue: "#1D4ED8", // High-Status Cobalt
  royalBlueLight: "#EFF6FF",
  crimsonRed: "#E11D48", // Warning / Contrast Accent
  crimsonLight: "#FFF1F2",
  emeraldGreen: "#059669", // Success & WhatsApp
  emeraldLight: "#ECFDF5",
  waGreen: "#00A884",
  waBubbleUser: "#DCF8C6",
  waBubbleOther: "#FFFFFF",
};

// Safe-zones for 9:16 vertical reels
const SAFE_TOP = 160;
const SAFE_BOTTOM = 1500; // Leaves 420px clearance for Instagram/TikTok UI chrome

export const BusinessOnlineMasterV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig(); // 60 FPS

  // TOTAL DURATION: 1820 frames (30.33s @ 60 FPS)
  // Continuous global camera zoom & subtle organic drift to prevent dead holds (Rubric Point 101-105)
  const cameraScale = interpolate(frame, [0, 1820], [1.0, 1.07]);
  const driftY = Math.sin(frame * 0.035) * 6;
  const driftX = Math.cos(frame * 0.025) * 5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bgCanvas,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* --- LUXURY AMBIENT BACKGROUND (100% LIGHT MODE) --- */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* Breathing glowing radial orb top-right (Cobalt) */}
        <div
          style={{
            position: "absolute",
            top: -150 + Math.sin(frame * 0.02) * 40,
            right: -100 + Math.cos(frame * 0.02) * 30,
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.09) 0%, rgba(248, 249, 253, 0) 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Warm coral ambient orb bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: -150 + Math.cos(frame * 0.025) * 40,
            left: -120 + Math.sin(frame * 0.025) * 30,
            width: 750,
            height: 750,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(225, 29, 72, 0.05) 0%, rgba(248, 249, 253, 0) 70%)",
            filter: "blur(50px)",
          }}
        />
        {/* Subtle geometric dot matrix overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(rgba(15, 23, 42, 0.04) 1.5px, transparent 1.5px)",
            backgroundSize: "36px 36px",
            opacity: 0.6,
          }}
        />
      </AbsoluteFill>

      {/* --- MASTER AUDIO BED --- */}
      {/* 1. Official ElevenLabs 1-Take Voiceover by Anika (30.28s) */}
      <Audio src={staticFile("audio/vo_master.mp3")} volume={1.0} />

      {/* 2. Ducked Background Music Bed */}
      <Audio src={staticFile("audio/bgm.mp3")} volume={0.15} />

      {/* 3. Tactile SFX Events wrapped in <Sequence> via AudioCueSequence */}
      {/* WhatsApp send pop */}
      <AudioCueSequence src={staticFile("audio/sfx/pop.mp3")} cueFrame={20} durationInFrames={55} volume={0.7} />
      {/* Rented link warning glitch */}
      <AudioCueSequence src={staticFile("audio/sfx/glitch.mp3")} cueFrame={330} durationInFrames={60} volume={0.55} />
      {/* Keyboard tap audio */}
      <AudioCueSequence src={staticFile("audio/sfx/keyboard.mp3")} cueFrame={600} durationInFrames={70} volume={0.65} />
      {/* Official domain chime revelation */}
      <AudioCueSequence src={staticFile("audio/sfx/chime.mp3")} cueFrame={680} durationInFrames={80} volume={0.8} />
      {/* Card 1 Portfolio Shutter */}
      <AudioCueSequence src={staticFile("audio/sfx/shutter.mp3")} cueFrame={1010} durationInFrames={60} volume={0.65} />
      {/* Card 2 Calendar slot lock */}
      <AudioCueSequence src={staticFile("audio/sfx/lock.mp3")} cueFrame={1120} durationInFrames={60} volume={0.7} />
      {/* Card 3 Quotation swoosh */}
      <AudioCueSequence src={staticFile("audio/sfx/swoosh.mp3")} cueFrame={1235} durationInFrames={60} volume={0.65} />
      {/* Card 4 Follow-up bot chime */}
      <AudioCueSequence src={staticFile("audio/sfx/chime.mp3")} cueFrame={1340} durationInFrames={60} volume={0.75} />
      {/* Enterprise Climax Drum Hit */}
      <AudioCueSequence src={staticFile("audio/sfx/drum_hit.mp3")} cueFrame={1485} durationInFrames={75} volume={0.85} />
      {/* Outro Brand Chord */}
      <AudioCueSequence src={staticFile("audio/sfx/logo_chord.mp3")} cueFrame={1620} durationInFrames={100} volume={0.8} />

      {/* ======================================================== */}
      {/* CAMERA ROOT LAYER (Smooth 3D drift across all 1820 frames) */}
      {/* ======================================================== */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translate(${driftX}px, ${driftY}px)`,
          transformOrigin: "center center",
        }}
      >
        {/* ======================================================== */}
        {/* ACT 1: ACTIONABLE WHATSAPP HOOK (0 - 170 frames / 0 - 2.8s) */}
        {/* "Apne client ko apna link WhatsApp karo."                 */}
        {/* ======================================================== */}
        {frame < 175 && (
          <Act1WhatsAppHook frame={frame} fps={fps} />
        )}

        {/* ======================================================== */}
        {/* ACT 2: THE 2 BROKEN REALITIES (170 - 630 frames / 2.8 - 10.5s) */}
        {/* "Sirf Instagram profile? Ya kisi tool ka rented link?   */}
        {/*  Blank aur rented link par koi premium client trust nahi karta." */}
        {/* ======================================================== */}
        {frame >= 170 && frame < 635 && (
          <Act2TheBrokenReality frame={frame - 170} fps={fps} />
        )}

        {/* ======================================================== */}
        {/* ACT 3: OFFICIAL ADDRESS REVELATION (630 - 1010 frames / 10.5 - 16.8s) */}
        {/* "Unhe dikhna chahiye aapka official address: arjun.business-online.in." */}
        {/* ======================================================== */}
        {frame >= 630 && frame < 1015 && (
          <Act3OfficialAddressReveal frame={frame - 630} fps={fps} />
        )}

        {/* ======================================================== */}
        {/* ACT 4: 4 ENTERPRISE CAPABILITY CARDS (1010 - 1485 frames / 16.8 - 24.7s) */}
        {/* "Portfolio se impress karo, calendar pe dates manage karo, */}
        {/*  professional quotation bhejo. Follow-up? System sambhalega." */}
        {/* ======================================================== */}
        {frame >= 1010 && frame < 1490 && (
          <Act4FourEnterpriseCards frame={frame - 1010} fps={fps} />
        )}

        {/* ======================================================== */}
        {/* ACT 5: FREELANCER TO ENTERPRISE CLIMAX & CTA (1485 - 1820 frames) */}
        {/* "Freelancer ki tarah mat dikho. Enterprise ki tarah operate karo. Business Online." */}
        {/* ======================================================== */}
        {frame >= 1485 && (
          <Act5ClimaxOutro frame={frame - 1485} fps={fps} />
        )}

        {/* ======================================================== */}
        {/* TOP BRAND HEADER (Persistent high-status watermarking)   */}
        {/* ======================================================== */}
        <div
          style={{
            position: "absolute",
            top: SAFE_TOP - 90,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 70px",
            zIndex: 100,
          }}
        >
          {/* Brand Logo Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(12px)",
              padding: "10px 20px",
              borderRadius: 30,
              border: "1px solid rgba(15, 23, 42, 0.08)",
              boxShadow: "0 4px 16px rgba(15, 23, 42, 0.05)",
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                background: "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 24,
                fontWeight: 900,
              }}
            >
              B
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: C.textMain,
              }}
            >
              business-online<span style={{ color: C.royalBlue }}>.in</span>
            </span>
          </div>

          {/* Verified Official Domain Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(37, 99, 235, 0.08)",
              padding: "8px 16px",
              borderRadius: 20,
              border: "1px solid rgba(37, 99, 235, 0.18)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#1D4ED8",
                boxShadow: "0 0 10px #1D4ED8",
              }}
            />
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: C.royalBlue,
                letterSpacing: "0.02em",
                textTransform: "uppercase",
              }}
            >
              Official Hub
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// =========================================================================
// SUB-COMPONENTS
// =========================================================================

// -------------------------------------------------------------------------
// ACT 1: ACTIONABLE WHATSAPP HOOK (0 - 170 frames)
// "Apne client ko apna link WhatsApp karo."
// -------------------------------------------------------------------------
const Act1WhatsAppHook: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const enterSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const typeProgress = interpolate(frame, [10, 50], [0, 32], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const typedText = "arjun.business-online.in".slice(0, Math.floor(typeProgress));
  const isSent = frame >= 65;
  const sendPopSpring = spring({ frame: frame - 65, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 50px",
      }}
    >
      {/* Top Hook Question (Dual-Font Headline) */}
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP - 10,
          textAlign: "center",
          transform: `translateY(${interpolate(enterSpring, [0, 1], [30, 0])}px)`,
          opacity: enterSpring,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: C.royalBlue,
            marginBottom: 10,
          }}
        >
          3-Second Client Test
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.15,
            color: C.textMain,
            letterSpacing: "-0.03em",
          }}
        >
          Apne client ko apna link <br />
          <span
            className="font-serif-luxury"
            style={{
              fontSize: 62,
              fontWeight: 400,
              color: C.emeraldGreen,
              letterSpacing: "-0.01em",
            }}
          >
            WhatsApp
          </span>{" "}
          karo.
        </div>
      </div>

      {/* 3D Photorealistic Smartphone Chassis */}
      <div
        style={{
          marginTop: 180,
          width: 580,
          height: 980,
          borderRadius: 52,
          background: "#FFFFFF",
          border: "8px solid #E2E8F0",
          boxShadow: "0 35px 90px rgba(15, 23, 42, 0.14), 0 10px 30px rgba(15, 23, 42, 0.06)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
          transform: `perspective(1200px) rotateX(${interpolate(frame, [0, 170], [8, 0])}deg) scale(${interpolate(enterSpring, [0, 1], [0.92, 1.0])})`,
        }}
      >
        {/* Dynamic Island Pill */}
        <div
          style={{
            position: "absolute",
            top: 14,
            left: "50%",
            transform: "translateX(-50%)",
            width: 140,
            height: 32,
            borderRadius: 16,
            background: "#0F172A",
            zIndex: 50,
          }}
        />

        {/* WhatsApp App Bar */}
        <div
          style={{
            padding: "54px 24px 16px",
            background: "#F0F2F5",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              AS
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.textMain }}>
                Amit Sharma (Client)
              </div>
              <div style={{ fontSize: 24, color: C.emeraldGreen, fontWeight: 600 }}>
                ● online
              </div>
            </div>
          </div>
          <div style={{ fontSize: 24, color: C.textMuted, fontWeight: 600 }}>
            Wedding Shoot 2026
          </div>
        </div>

        {/* WhatsApp Chat Body */}
        <div
          style={{
            flex: 1,
            background: "#EFEAE2",
            backgroundImage: "radial-gradient(#D6CEBE 1px, transparent 1px)",
            backgroundSize: "20px 20px",
            padding: "24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Client Received Message */}
          <div
            style={{
              alignSelf: "flex-start",
              background: C.waBubbleOther,
              padding: "14px 18px",
              borderRadius: "18px 18px 18px 4px",
              maxWidth: "80%",
              boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ fontSize: 22, color: C.textMain, fontWeight: 500, lineHeight: 1.4 }}>
              Hi Arjun! Can you share your portfolio & available wedding dates for December?
            </div>
            <div style={{ fontSize: 24, color: C.textSubtle, textAlign: "right", marginTop: 4 }}>
              10:24 AM
            </div>
          </div>

          {/* User Outgoing Sent Bubble (Action Trigger) */}
          {isSent && (
            <div
              style={{
                alignSelf: "flex-end",
                background: C.waBubbleUser,
                padding: "14px 18px",
                borderRadius: "18px 18px 4px 18px",
                maxWidth: "85%",
                boxShadow: "0 3px 8px rgba(0,0,0,0.07)",
                transform: `scale(${interpolate(sendPopSpring, [0, 1], [0.8, 1])})`,
                opacity: sendPopSpring,
                border: "1px solid rgba(0, 168, 132, 0.2)",
              }}
            >
              <div style={{ fontSize: 22, color: C.textMain, fontWeight: 600 }}>
                Sure Amit! Check here:
              </div>
              <div
                style={{
                  color: C.royalBlue,
                  fontWeight: 700,
                  fontSize: 22,
                  marginTop: 4,
                  textDecoration: "underline",
                }}
              >
                arjun.business-online.in
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: C.emeraldGreen,
                  textAlign: "right",
                  marginTop: 6,
                  fontWeight: 700,
                }}
              >
                10:25 AM ✓✓
              </div>
            </div>
          )}
        </div>

        {/* WhatsApp Chat Input Bar */}
        <div
          style={{
            padding: "16px 20px 32px",
            background: "#F0F2F5",
            borderTop: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              background: "#FFFFFF",
              borderRadius: 24,
              padding: "12px 18px",
              fontSize: 22,
              color: typedText ? C.textMain : C.textSubtle,
              fontWeight: 500,
              border: "1px solid #CBD5E1",
              minHeight: 22,
            }}
          >
            {isSent ? "Message" : typedText || "Message..."}
          </div>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "50%",
              background: C.waGreen,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: 22,
              boxShadow: "0 4px 12px rgba(0, 168, 132, 0.35)",
            }}
          >
            ➤
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -------------------------------------------------------------------------
// ACT 2: THE 2 BROKEN REALITIES (170 - 630 frames)
// "Sirf Instagram profile? Ya kisi tool ka rented link?
//  Blank aur rented link par koi premium client trust nahi karta."
// -------------------------------------------------------------------------
const Act2TheBrokenReality: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const enterSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const isSecondReality = frame >= 220; // Switch to tool rented link

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 60px",
      }}
    >
      {/* Top Contrast Headline */}
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP - 10,
          textAlign: "center",
          opacity: enterSpring,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 20px",
            borderRadius: 30,
            background: C.crimsonLight,
            border: "1px solid rgba(225, 29, 72, 0.2)",
            color: C.crimsonRed,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          {isSecondReality ? "Reality 2: Rented Tool Domain" : "Reality 1: Instagram Link"}
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.15,
            color: C.textMain,
            letterSpacing: "-0.03em",
          }}
        >
          {!isSecondReality ? (
            <>
              Sirf <span style={{ color: "#E1306C" }}>Instagram</span> profile?
            </>
          ) : (
            <>
              Ya kisi tool ka <span style={{ color: C.crimsonRed }}>rented link</span>?
            </>
          )}
        </div>
      </div>

      {/* Comparison Cards: Instagram vs Third-Party Subdomain */}
      <div
        style={{
          marginTop: 180,
          width: 620,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Card 1: Instagram Raw Profile Link */}
        <div
          style={{
            background: C.cardBg,
            borderRadius: 28,
            padding: "28px 32px",
            border: isSecondReality ? "1px solid rgba(15, 23, 42, 0.06)" : "2px solid rgba(225, 48, 108, 0.3)",
            boxShadow: C.shadowSoft,
            opacity: isSecondReality ? 0.6 : 1,
            transform: `scale(${isSecondReality ? 0.96 : 1.0})`,
            transition: "all 0.3s ease",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 24,
                  fontWeight: 900,
                }}
              >
                📸
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.textMain }}>
                  instagram.com/arjun_clicks
                </div>
                <div style={{ fontSize: 24, color: C.textMuted }}>
                  Algorithmic Feed • DMs Clutter • Competitor Ads
                </div>
              </div>
            </div>
            <div
              style={{
                background: C.crimsonLight,
                color: C.crimsonRed,
                padding: "6px 14px",
                borderRadius: 20,
                fontWeight: 700,
                fontSize: 24,
              }}
            >
              Not A Website
            </div>
          </div>
        </div>

        {/* Card 2: Rented Tool Domain Link */}
        <div
          style={{
            background: C.cardBg,
            borderRadius: 28,
            padding: "32px",
            border: isSecondReality ? "2px solid rgba(225, 29, 72, 0.4)" : "1px solid rgba(15, 23, 42, 0.06)",
            boxShadow: isSecondReality ? C.shadowElevated : C.shadowSoft,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Third party banner warning */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              background: "#FFF1F2",
              padding: "6px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(225, 29, 72, 0.15)",
            }}
          >
            <span style={{ fontSize: 24, fontWeight: 800, color: C.crimsonRed, textTransform: "uppercase" }}>
              ⚠️ Third-Party Branding Advertised to Your Client
            </span>
            <span style={{ fontSize: 24, fontWeight: 700, color: C.crimsonRed }}>
              0% Ownership
            </span>
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.crimsonRed, letterSpacing: "-0.01em" }}>
              quot-arjunphotography-photoowl.ai
            </div>
            <div style={{ fontSize: 24, color: C.textMuted, marginTop: 4 }}>
              Client perception: "Ye to kisi aur ki tool use kar raha hai..."
            </div>
          </div>

          {/* Negative Trust Meter */}
          <div
            style={{
              marginTop: 24,
              padding: "16px 20px",
              background: "#F8FAFC",
              borderRadius: 18,
              border: "1px solid #E2E8F0",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: C.textMain }}>
                Client Trust Score
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: C.crimsonRed }}>
                Low (Unprofessional)
              </span>
            </div>
            <div
              style={{
                height: 8,
                borderRadius: 4,
                background: "#E2E8F0",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "25%",
                  height: "100%",
                  background: C.crimsonRed,
                  borderRadius: 4,
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Impact Callout */}
        <div
          style={{
            textAlign: "center",
            padding: "20px 24px",
            background: "rgba(255, 255, 255, 0.9)",
            borderRadius: 24,
            border: "1px solid rgba(15, 23, 42, 0.08)",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: C.textMain,
            }}
          >
            Blank aur rented link par koi{" "}
            <span
              className="font-serif-luxury"
              style={{
                fontSize: 26,
                color: C.crimsonRed,
                fontStyle: "italic",
              }}
            >
              premium client
            </span>{" "}
            trust nahi karta.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -------------------------------------------------------------------------
// ACT 3: OFFICIAL ADDRESS REVELATION (630 - 1010 frames)
// "Unhe dikhna chahiye aapka official address: arjun.business-online.in."
// -------------------------------------------------------------------------
const Act3OfficialAddressReveal: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const enterSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cardScale = spring({ frame: frame - 25, fps, config: { damping: 12, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 50px",
      }}
    >
      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP - 10,
          textAlign: "center",
          opacity: enterSpring,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 22px",
            borderRadius: 30,
            background: C.royalBlueLight,
            border: "1px solid rgba(37, 99, 235, 0.25)",
            color: C.royalBlue,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          <span>✓</span> 100% Verified Identity
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.15,
            color: C.textMain,
            letterSpacing: "-0.03em",
          }}
        >
          Unhe dikhna chahiye aapka <br />
          <span
            className="font-serif-luxury"
            style={{
              fontSize: 64,
              fontWeight: 400,
              color: C.royalBlue,
            }}
          >
            official address
          </span>
        </div>
      </div>

      {/* Hero Domain Glass Card */}
      <div
        style={{
          marginTop: 180,
          width: 660,
          background: C.cardBg,
          borderRadius: 36,
          padding: "36px",
          border: "2px solid rgba(37, 99, 235, 0.2)",
          boxShadow: C.shadowElevated,
          transform: `scale(${interpolate(cardScale, [0, 1], [0.88, 1.0])})`,
          opacity: cardScale,
        }}
      >
        {/* Domain Bar */}
        <div
          style={{
            background: "#F1F5F9",
            borderRadius: 22,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #CBD5E1",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 22 }}>🔒</span>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.textMain, letterSpacing: "-0.02em" }}>
              arjun<span style={{ color: C.royalBlue }}>.business-online.in</span>
            </div>
          </div>
        </div>

        {/* WhatsApp Rich OpenGraph Link Preview bloom */}
        <div
          style={{
            marginTop: 24,
            background: "#FFFFFF",
            borderRadius: 24,
            border: "1px solid #E2E8F0",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
          }}
        >
          {/* Cover Photo */}
          <div style={{ height: 260, position: "relative", overflow: "hidden" }}>
            <Img
              src={staticFile("images/couple_hero_4k.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${interpolate(frame, [0, 380], [1.0, 1.08])})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 16,
                background: "rgba(15, 23, 42, 0.75)",
                backdropFilter: "blur(8px)",
                color: "#FFFFFF",
                padding: "6px 14px",
                borderRadius: 20,
                fontSize: 24,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span>●</span> Live 4K Client Portal
            </div>
          </div>

          {/* Details */}
          <div style={{ padding: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>
                Arjun Photography | Official Studio
              </div>
              <span style={{ color: C.royalBlue, fontSize: 22 }}>✓</span>
            </div>
            <div style={{ fontSize: 22, color: C.textMuted, marginTop: 6 }}>
              Direct Booking • 4K Portfolio • Instant Quotations • Automated Follow-up
            </div>

            {/* Micro Feature Badges */}
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <div
                style={{
                  background: C.emeraldLight,
                  color: C.emeraldGreen,
                  padding: "6px 14px",
                  borderRadius: 14,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                100% White-Label
              </div>
              <div
                style={{
                  background: C.royalBlueLight,
                  color: C.royalBlue,
                  padding: "6px 14px",
                  borderRadius: 14,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                Zero 3rd-Party Ads
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -------------------------------------------------------------------------
// ACT 4: 4 ENTERPRISE CAPABILITY CARDS (1010 - 1485 frames)
// "Portfolio se impress karo, calendar pe dates manage karo,
//  professional quotation bhejo. Follow-up? System sambhalega."
// -------------------------------------------------------------------------
const Act4FourEnterpriseCards: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  // Step 1: 0 - 110 (1010 - 1120 frames): Portfolio
  // Step 2: 110 - 225 (1120 - 1235 frames): Calendar
  // Step 3: 225 - 330 (1235 - 1340 frames): Quotation
  // Step 4: 330 - 475 (1340 - 1485 frames): Follow-up bot
  const activeIndex = frame < 110 ? 0 : frame < 225 ? 1 : frame < 330 ? 2 : 3;
  const cardSpring = spring({ frame: frame % 110, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 60px",
      }}
    >
      {/* Top Headline Indicator */}
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP - 10,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 24px",
            borderRadius: 30,
            background: C.royalBlueLight,
            border: "1px solid rgba(37, 99, 235, 0.2)",
            color: C.royalBlue,
            fontWeight: 800,
            fontSize: 22,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          <span>Feature 0{activeIndex + 1} / 04</span>
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: C.textMain,
            letterSpacing: "-0.03em",
          }}
        >
          {activeIndex === 0 && (
            <>
              Portfolio se{" "}
              <span className="font-serif-luxury" style={{ color: C.royalBlue, fontSize: 62 }}>
                impress
              </span>{" "}
              karo.
            </>
          )}
          {activeIndex === 1 && (
            <>
              Calendar pe{" "}
              <span className="font-serif-luxury" style={{ color: C.royalBlue, fontSize: 62 }}>
                dates manage
              </span>{" "}
              karo.
            </>
          )}
          {activeIndex === 2 && (
            <>
              Professional{" "}
              <span className="font-serif-luxury" style={{ color: C.royalBlue, fontSize: 62 }}>
                quotation
              </span>{" "}
              bhejo.
            </>
          )}
          {activeIndex === 3 && (
            <>
              Follow-up?{" "}
              <span className="font-serif-luxury" style={{ color: C.emeraldGreen, fontSize: 62 }}>
                System sambhalega.
              </span>
            </>
          )}
        </div>
      </div>

      {/* The 4 Dynamic Interactive Cards */}
      <div
        style={{
          marginTop: 180,
          width: 660,
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1.0])})`,
        }}
      >
        {/* CARD 1: 4K HIGH-RES PORTFOLIO GALLERY */}
        {activeIndex === 0 && (
          <div
            style={{
              background: C.cardBg,
              borderRadius: 32,
              padding: "32px",
              boxShadow: C.shadowElevated,
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.textMain }}>
                  4K Client Viewing Room
                </div>
                <div style={{ fontSize: 24, color: C.textMuted }}>
                  Zero compression • Luxury Masonry Layout
                </div>
              </div>
              <div
                style={{
                  background: C.royalBlueLight,
                  color: C.royalBlue,
                  padding: "6px 14px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                100% Hi-Res
              </div>
            </div>

            {/* Masonry Image Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ height: 200, borderRadius: 18, overflow: "hidden" }}>
                <Img src={staticFile("images/haldi_candid.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ height: 200, borderRadius: 18, overflow: "hidden" }}>
                <Img src={staticFile("images/sangeet_dance.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        )}

        {/* CARD 2: REAL-TIME CALENDAR & DATE MANAGEMENT */}
        {activeIndex === 1 && (
          <div
            style={{
              background: C.cardBg,
              borderRadius: 32,
              padding: "32px",
              boxShadow: C.shadowElevated,
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.textMain }}>
                  Live Booking Calendar
                </div>
                <div style={{ fontSize: 24, color: C.textMuted }}>
                  December 2026 • Real-Time Client Slots
                </div>
              </div>
              <div
                style={{
                  background: C.emeraldLight,
                  color: C.emeraldGreen,
                  padding: "6px 14px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                Auto-Synced
              </div>
            </div>

            {/* Date Slots Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              <div
                style={{
                  padding: "18px 12px",
                  borderRadius: 18,
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, color: C.textMuted, fontWeight: 600 }}>12 Dec</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.crimsonRed, marginTop: 4 }}>
                  Booked 💍
                </div>
              </div>
              <div
                style={{
                  padding: "18px 12px",
                  borderRadius: 18,
                  background: C.royalBlueLight,
                  border: "2px solid #3B82F6",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, color: C.royalBlue, fontWeight: 700 }}>14 Dec</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.royalBlue, marginTop: 4 }}>
                  Reserved ⚡
                </div>
              </div>
              <div
                style={{
                  padding: "18px 12px",
                  borderRadius: 18,
                  background: C.emeraldLight,
                  border: "1px solid rgba(5, 150, 105, 0.3)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, color: C.emeraldGreen, fontWeight: 700 }}>18 Dec</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.emeraldGreen, marginTop: 4 }}>
                  Available ✨
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 3: PROFESSIONAL QUOTATION GENERATOR */}
        {activeIndex === 2 && (
          <div
            style={{
              background: C.cardBg,
              borderRadius: 32,
              padding: "32px",
              boxShadow: C.shadowElevated,
              border: "1px solid rgba(15, 23, 42, 0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>
                  Estimate #QT-2026-889
                </div>
                <div style={{ fontSize: 24, color: C.textMuted }}>
                  Client: Amit Sharma • Wedding Cinematic Package
                </div>
              </div>
              <div
                style={{
                  background: "#F1F5F9",
                  color: C.textMain,
                  padding: "6px 14px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                Verified PDF
              </div>
            </div>

            <div style={{ background: "#F8FAFC", borderRadius: 20, padding: "20px", border: "1px solid #E2E8F0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ fontSize: 22, color: C.textMain, fontWeight: 600 }}>3-Day Cinematic 4K Shoot</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>₹1,50,000</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 22, color: C.textMain, fontWeight: 600 }}>Drone & Candid Photography</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>₹35,000</span>
              </div>
              <div style={{ height: 1, background: "#CBD5E1", margin: "14px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>Total Investment</span>
                <span style={{ fontSize: 24, fontWeight: 900, color: C.royalBlue }}>₹1,85,000</span>
              </div>
            </div>

            {/* Instant UPI Pay Button */}
            <div
              style={{
                marginTop: 20,
                background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
                borderRadius: 20,
                padding: "16px",
                textAlign: "center",
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 800,
                boxShadow: "0 8px 24px rgba(29, 78, 216, 0.28)",
              }}
            >
              Client Action: Accept & Pay Advance ⚡
            </div>
          </div>
        )}

        {/* CARD 4: AUTOMATED AGENTIC FOLLOW-UP */}
        {activeIndex === 3 && (
          <div
            style={{
              background: C.cardBg,
              borderRadius: 32,
              padding: "32px",
              boxShadow: C.shadowElevated,
              border: "2px solid rgba(5, 150, 105, 0.3)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: C.emeraldLight,
                    color: C.emeraldGreen,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                  }}
                >
                  🤖
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.textMain }}>
                    Autonomous Follow-Up Bot
                  </div>
                  <div style={{ fontSize: 24, color: C.emeraldGreen, fontWeight: 600 }}>
                    Active 24/7 • Instant Lead Engagement
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Notification Bubble */}
            <div
              style={{
                background: "#EFEAE2",
                borderRadius: 22,
                padding: "20px",
                border: "1px solid #D6CEBE",
              }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  borderRadius: 16,
                  padding: "16px 20px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 700, color: C.emeraldGreen, marginBottom: 4 }}>
                  Automated Reminder to Amit Sharma (Day 2)
                </div>
                <div style={{ fontSize: 22, color: C.textMain, lineHeight: 1.4, fontWeight: 500 }}>
                  "Hi Amit, only 1 slot left for 14th Dec! Would you like to confirm the booking today?"
                </div>
                <div style={{ fontSize: 24, color: C.textSubtle, textAlign: "right", marginTop: 6 }}>
                  Sent automatically at 11:00 AM ✓✓
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// -------------------------------------------------------------------------
// ACT 5: FREELANCER TO ENTERPRISE CLIMAX & CTA (1485 - 1820 frames)
// "Freelancer ki tarah mat dikho. Enterprise ki tarah operate karo. Business Online."
// -------------------------------------------------------------------------
const Act5ClimaxOutro: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const enterSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const isEnterprise = frame >= 85;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 60px",
      }}
    >
      {/* Top Climax Contrast Text */}
      <div
        style={{
          position: "absolute",
          top: SAFE_TOP - 20,
          textAlign: "center",
          opacity: enterSpring,
        }}
      >
        {!isEnterprise ? (
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: C.crimsonRed,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            <span style={{ textDecoration: "line-through", opacity: 0.6 }}>Freelancer</span> <br />
            ki tarah mat dikho.
          </div>
        ) : (
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: C.royalBlue,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            <span
              className="font-serif-luxury"
              style={{
                fontSize: 68,
                fontWeight: 400,
                color: C.royalBlue,
              }}
            >
              Enterprise
            </span> <br />
            ki tarah operate karo.
          </div>
        )}
      </div>

      {/* Hero Brand Outro Box */}
      <div
        style={{
          marginTop: 180,
          width: 660,
          background: C.cardBg,
          borderRadius: 40,
          padding: "48px 40px",
          textAlign: "center",
          boxShadow: C.shadowElevated,
          border: "2px solid rgba(37, 99, 235, 0.2)",
        }}
      >
        {/* Brand Icon */}
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 24,
            background: "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 100%)",
            margin: "0 auto 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontSize: 42,
            fontWeight: 900,
            boxShadow: "0 12px 32px rgba(29, 78, 216, 0.35)",
          }}
        >
          B
        </div>

        {/* Master Brand Name */}
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: C.textMain,
            letterSpacing: "-0.03em",
          }}
        >
          Business Online
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: C.royalBlue,
            marginTop: 6,
          }}
        >
          business-online.in
        </div>

        <div
          style={{
            fontSize: 22,
            color: C.textMuted,
            marginTop: 16,
            lineHeight: 1.4,
          }}
        >
          Your Portfolio • Your Domain • Your Client Machine. <br />
          No coding required. Instant setup.
        </div>

        {/* Action Button */}
        <div
          style={{
            marginTop: 36,
            background: "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)",
            borderRadius: 24,
            padding: "20px 32px",
            color: "#FFFFFF",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "-0.01em",
            boxShadow: "0 10px 30px rgba(29, 78, 216, 0.3)",
          }}
        >
          Get Your Official Website Today ⚡
        </div>

        {/* Social Proof Actions */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 20,
              background: "#F1F5F9",
              fontSize: 24,
              fontWeight: 700,
              color: C.textMain,
            }}
          >
            🔖 Save for later
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 20,
              background: "#F1F5F9",
              fontSize: 24,
              fontWeight: 700,
              color: C.textMain,
            }}
          >
            ↗ Share with a friend
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
