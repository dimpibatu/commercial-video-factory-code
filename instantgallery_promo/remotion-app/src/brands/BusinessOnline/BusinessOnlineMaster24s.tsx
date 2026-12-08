import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioCueSequence } from "../../remotion-kit";

// --- Design Tokens (Reference 3 & VectorLab Taste Guide) ---
const COLORS = {
  creamBg: "#F8F9F4",
  obsidianBg: "#0B0B0E",
  darkSurface: "#141418",
  lightSurface: "#FFFFFF",
  textDark: "#0F0F12",
  textMuted: "#6B6E77",
  textLight: "#F5F5F7",
  neonLime: "#C6FF33",
  brandGold: "#E5A93C",
  dangerRed: "#FF453A",
  successGreen: "#30D158",
  borderLight: "rgba(0, 0, 0, 0.08)",
  borderDark: "rgba(255, 255, 255, 0.12)",
};

// Safe Zone Enforcer
const SAFE_TOP = 180;
const SAFE_BOTTOM = 1500;

export const BusinessOnlineMaster24s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig(); // 60 FPS

  // --- ACT BREAKDOWNS (Frame counts at 60 FPS) ---
  // Total: 24.0s = 1440 frames
  // Act 1: 0 to 310 (0s - 5.17s) - The Status Problem
  // Act 2: 310 to 730 (5.17s - 12.17s) - The Domain Shock
  // Act 3: 730 to 1150 (12.17s - 19.17s) - The High-Tech Business Engine
  // Act 4: 1150 to 1440 (19.17s - 24.0s) - Brand Domination & Outro

  // Continuous organic camera & subtle parallax drift across all 1440 frames (Zero dead holds)
  const globalScale = interpolate(frame, [0, 1440], [1.0, 1.08]);
  const subtleFloatY = Math.sin(frame * 0.04) * 8;
  const subtleFloatX = Math.cos(frame * 0.03) * 6;
  const bgHue = (frame * 0.15) % 360;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: frame >= 310 && frame < 730 ? COLORS.obsidianBg : frame >= 1150 ? COLORS.obsidianBg : COLORS.creamBg,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* --- MASTER AUDIO BED --- */}
      {/* 1-Take Continuous Voiceover from ElevenLabs */}
      <Audio src={staticFile("audio/vo_master.mp3")} volume={1.0} />

      {/* Tactile SFX sync points wrapped in <Sequence> via AudioCueSequence */}
      {/* Pop on WhatsApp message */}
      <AudioCueSequence src={staticFile("audio/sfx/pop.mp3")} cueFrame={10} durationInFrames={60} volume={0.65} />
      {/* Glitch on 3rd-party rented link */}
      <AudioCueSequence src={staticFile("audio/sfx/glitch.mp3")} cueFrame={320} durationInFrames={60} volume={0.5} />
      {/* Keyboard keystrokes during URL typing */}
      <AudioCueSequence src={staticFile("audio/sfx/keyboard.mp3")} cueFrame={420} durationInFrames={70} volume={0.6} />
      {/* Sub bass boom on official domain lock */}
      <AudioCueSequence src={staticFile("audio/sfx/sub_impact.mp3")} cueFrame={540} durationInFrames={70} volume={0.8} />
      {/* Shutter click on 4K gallery */}
      <AudioCueSequence src={staticFile("audio/sfx/shutter.mp3")} cueFrame={740} durationInFrames={60} volume={0.65} />
      {/* Calendar slot lock click */}
      <AudioCueSequence src={staticFile("audio/sfx/lock.mp3")} cueFrame={840} durationInFrames={60} volume={0.7} />
      {/* Quotation send swoosh */}
      <AudioCueSequence src={staticFile("audio/sfx/swoosh.mp3")} cueFrame={935} durationInFrames={60} volume={0.65} />
      {/* Automated follow-up success chime */}
      <AudioCueSequence src={staticFile("audio/sfx/chime.mp3")} cueFrame={1030} durationInFrames={60} volume={0.75} />
      {/* Cinematic drum hit on Enterprise statement */}
      <AudioCueSequence src={staticFile("audio/sfx/drum_hit.mp3")} cueFrame={1155} durationInFrames={65} volume={0.85} />
      {/* Ambient Logo Chord on final frame */}
      <AudioCueSequence src={staticFile("audio/sfx/logo_chord.mp3")} cueFrame={1270} durationInFrames={100} volume={0.8} />

      {/* ======================================================== */}
      {/* ACT 1: THE STATUS PROBLEM (0 - 310 frames / 0 - 5.17s)    */}
      {/* ======================================================== */}
      {frame < 310 && (
        <AbsoluteFill
          style={{
            transform: `scale(${globalScale}) translate(${subtleFloatX}px, ${subtleFloatY}px)`,
            padding: "80px 60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Editorial Category Tag */}
          <div
            style={{
              marginTop: SAFE_TOP - 80,
              backgroundColor: "rgba(0, 0, 0, 0.06)",
              padding: "10px 24px",
              borderRadius: "100px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: COLORS.textMuted,
            }}
          >
            REALITY CHECK
          </div>

          {/* Main Editorial Headline */}
          <div
            style={{
              marginTop: 24,
              fontSize: 64,
              fontWeight: 900,
              textAlign: "center",
              lineHeight: 1.1,
              color: COLORS.textDark,
              letterSpacing: "-0.03em",
              maxWidth: 900,
            }}
          >
            {frame < 120 ? (
              <>
                SIRF <span style={{ color: "#E1306C" }}>INSTAGRAM</span> LINK?
              </>
            ) : (
              <>
                PEHLE <span style={{ color: COLORS.dangerRed }}>RATE COMPARE</span>.<br />
                PHIR VALUE.
              </>
            )}
          </div>

          {/* Phone / Chat Mockup Card */}
          <div
            style={{
              marginTop: 60,
              width: 820,
              backgroundColor: COLORS.lightSurface,
              borderRadius: 36,
              padding: 40,
              boxShadow: "0 30px 80px rgba(0, 0, 0, 0.08)",
              border: `1px solid ${COLORS.borderLight}`,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            {/* WhatsApp Chat Simulation */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                borderBottom: `1px solid ${COLORS.borderLight}`,
                paddingBottom: 20,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  backgroundColor: "#25D366",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFF",
                  fontWeight: "bold",
                  fontSize: 24,
                }}
              >
                N
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.textDark }}>
                  Neha (Bride Client)
                </div>
                <div style={{ fontSize: 22, color: "#25D366", fontWeight: 600 }}>
                  Online
                </div>
              </div>
            </div>

            {/* Client Incoming Bubble */}
            <div
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#F2F2F7",
                padding: "20px 28px",
                borderRadius: "24px 24px 24px 6px",
                fontSize: 26,
                color: COLORS.textDark,
                maxWidth: "75%",
                fontWeight: 500,
              }}
            >
              "Bhaiya portfolio bhejo please? Reception finalize karna hai."
            </div>

            {/* Creator Reply: Instagram Link */}
            <div
              style={{
                alignSelf: "flex-end",
                backgroundColor: "#DCF8C6",
                padding: "20px 28px",
                borderRadius: "24px 24px 6px 24px",
                fontSize: 26,
                color: "#000",
                maxWidth: "80%",
                fontWeight: 600,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span>Check my work here 👇</span>
              <span style={{ color: "#0066CC", textDecoration: "underline" }}>
                instagram.com/arjun_films
              </span>
            </div>

            {/* Friction Overlay when frame >= 120 */}
            {frame >= 120 && (
              <div
                style={{
                  marginTop: 10,
                  backgroundColor: "#FFF5F5",
                  border: `2px solid ${COLORS.dangerRed}`,
                  borderRadius: 24,
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 24, fontWeight: 800, color: COLORS.dangerRed }}>
                    ⚠️ CLIENT PERCEPTION: FREELANCER
                  </span>
                  <span style={{ fontSize: 22, color: COLORS.textMuted }}>
                    Bargain Mode Active
                  </span>
                </div>
                <div style={{ fontSize: 24, color: COLORS.textDark, fontWeight: 600 }}>
                  "Budget bohot tight hai bhaiya, doosra banda 50% kam me kar raha hai."
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}

      {/* ======================================================== */}
      {/* ACT 2: THE DOMAIN SHOCK (310 - 730 frames / 5.17 - 12.17s)*/}
      {/* ======================================================== */}
      {frame >= 310 && frame < 730 && (
        <AbsoluteFill
          style={{
            transform: `scale(${globalScale}) translate(${subtleFloatX}px, ${subtleFloatY}px)`,
            padding: "80px 60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* STAGE A: The Cheap Third-Party Platform Link (310 - 430 frames) */}
          {frame < 430 && (
            <div
              style={{
                width: 860,
                backgroundColor: COLORS.darkSurface,
                borderRadius: 36,
                padding: "50px 40px",
                border: "2px dashed rgba(255, 69, 58, 0.4)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 20,
                transform: `translate(${Math.sin(frame * 0.4) * 5}px, ${Math.cos(frame * 0.3) * 4}px) scale(${1.0 + Math.sin(frame * 0.08) * 0.02})`,
                boxShadow: `0 20px 60px rgba(255, 69, 58, ${0.1 + Math.sin(frame * 0.2) * 0.08})`,
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(255, 69, 58, 0.15)",
                  color: COLORS.dangerRed,
                  padding: "8px 20px",
                  borderRadius: 100,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                }}
              >
                CHEAP & RENTED TOOL LINK
              </div>

              <div
                style={{
                  fontSize: 32,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "rgba(255, 255, 255, 0.4)",
                  textDecoration: "line-through",
                  letterSpacing: "-0.02em",
                }}
              >
                quote-arjun-justdial.com/p/8923
              </div>

              <div
                style={{
                  fontSize: 32,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "rgba(255, 255, 255, 0.4)",
                  textDecoration: "line-through",
                }}
              >
                arjunphotography.photoowl.ai
              </div>

              <div
                style={{
                  fontSize: 24,
                  color: "rgba(255, 255, 255, 0.6)",
                  marginTop: 10,
                  fontWeight: 500,
                }}
              >
                Client ko lagta hai aap kisi aur ki tool use kar rahe ho.
              </div>
            </div>
          )}

          {/* STAGE B: The Cinematic Domain Spotlight Reveal (430 - 730 frames) */}
          {frame >= 430 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 36,
                width: "100%",
              }}
            >
              {/* Category Pill */}
              <div
                style={{
                  backgroundColor: "rgba(198, 255, 51, 0.15)",
                  color: COLORS.neonLime,
                  padding: "10px 28px",
                  borderRadius: 100,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  border: `1px solid ${COLORS.neonLime}`,
                }}
              >
                YOUR OFFICIAL IDENTITY
              </div>

              {/* Editorial Headline */}
              <div
                style={{
                  fontSize: 68,
                  fontWeight: 900,
                  textAlign: "center",
                  color: COLORS.textLight,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                }}
              >
                TOOL KA LINK NAHI.<br />
                <span style={{ color: COLORS.neonLime }}>STUDIO KA ADDRESS.</span>
              </div>

              {/* The Hero Browser Address Bar */}
              <div
                style={{
                  width: 900,
                  backgroundColor: "#18181D",
                  borderRadius: 32,
                  padding: "36px 48px",
                  border: `2px solid ${COLORS.neonLime}`,
                  boxShadow: `0 0 100px rgba(198, 255, 51, 0.25)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <span style={{ fontSize: 32 }}>🔒</span>
                  <div
                    style={{
                      fontSize: 40,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    arjun<span style={{ color: COLORS.neonLime }}>.business-online.in</span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: COLORS.neonLime,
                    color: "#000",
                    fontWeight: 800,
                    fontSize: 22,
                    padding: "8px 20px",
                    borderRadius: 100,
                  }}
                >
                  OFFICIAL
                </div>
              </div>

              {/* Value Subtitle */}
              <div
                style={{
                  fontSize: 28,
                  color: "rgba(255, 255, 255, 0.7)",
                  textAlign: "center",
                  maxWidth: 820,
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                "Business" kisi software ka naam nahi lagta.<br />
                Client ko lagta hai ye aapka <strong>khud ka proprietary online system</strong> hai.
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ======================================================== */}
      {/* ACT 3: THE HIGH-TECH BUSINESS ENGINE (730 - 1150 frames) */}
      {/* ======================================================== */}
      {frame >= 730 && frame < 1150 && (
        <AbsoluteFill
          style={{
            transform: `scale(${globalScale}) translate(${subtleFloatX}px, ${subtleFloatY}px)`,
            padding: "80px 60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Sub-Act 1: Smart 4K Portfolio (730 - 835 frames) */}
          {frame < 835 && (
            <>
              <div
                style={{
                  marginTop: SAFE_TOP - 80,
                  backgroundColor: "rgba(0, 0, 0, 0.06)",
                  padding: "10px 24px",
                  borderRadius: 100,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.brandGold,
                }}
              >
                CAPABILITY 01
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: 64,
                  fontWeight: 900,
                  textAlign: "center",
                  color: COLORS.textDark,
                  letterSpacing: "-0.03em",
                }}
              >
                SMART <span style={{ color: COLORS.brandGold }}>4K PORTFOLIO</span>
              </div>
              <div
                style={{
                  marginTop: 40,
                  width: 860,
                  height: 900,
                  backgroundColor: COLORS.lightSurface,
                  borderRadius: 36,
                  padding: 30,
                  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.08)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    borderRadius: 24,
                    backgroundImage: `url(${staticFile("images/couple_hero_4k.jpg")})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      bottom: 20,
                      left: 20,
                      backgroundColor: "rgba(0, 0, 0, 0.7)",
                      color: "#FFF",
                      padding: "6px 16px",
                      borderRadius: 100,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    4K RAW HDR
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 24,
                    backgroundImage: `url(${staticFile("images/haldi_candid.jpg")})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      bottom: 20,
                      left: 20,
                      backgroundColor: "rgba(0, 0, 0, 0.7)",
                      color: "#FFF",
                      padding: "6px 16px",
                      borderRadius: 100,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    AI SELECTION
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Sub-Act 2: Date Management & Calendar (835 - 935 frames) */}
          {frame >= 835 && frame < 935 && (
            <>
              <div
                style={{
                  marginTop: SAFE_TOP - 80,
                  backgroundColor: "rgba(0, 0, 0, 0.06)",
                  padding: "10px 24px",
                  borderRadius: 100,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#0066CC",
                }}
              >
                CAPABILITY 02
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: 64,
                  fontWeight: 900,
                  textAlign: "center",
                  color: COLORS.textDark,
                  letterSpacing: "-0.03em",
                }}
              >
                EVENT & <span style={{ color: "#0066CC" }}>DATE CALENDAR</span>
              </div>
              <div
                style={{
                  marginTop: 40,
                  width: 860,
                  backgroundColor: COLORS.lightSurface,
                  borderRadius: 36,
                  padding: 40,
                  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textDark }}>
                  November 2026 - Wedding Season
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 16,
                  }}
                >
                  {["Nov 21", "Nov 22", "Nov 23", "Nov 24"].map((date, idx) => (
                    <div
                      key={date}
                      style={{
                        padding: "24px 16px",
                        borderRadius: 20,
                        backgroundColor: idx === 3 ? "#E8F5E9" : "#F5F5F7",
                        border: idx === 3 ? "2px solid #2E7D32" : "1px solid #E0E0E0",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.textDark }}>
                        {date}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          marginTop: 8,
                          color: idx === 3 ? "#2E7D32" : "#757575",
                        }}
                      >
                        {idx === 3 ? "✓ LOCKED" : "BOOKED"}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    padding: 20,
                    backgroundColor: "#F9F9FB",
                    borderRadius: 20,
                    fontSize: 22,
                    fontWeight: 600,
                    color: COLORS.textDark,
                  }}
                >
                  ⚡ Zero date clash anxiety. Clients see live availability in 1 click.
                </div>
              </div>
            </>
          )}

          {/* Sub-Act 3: Dynamic Quotation (935 - 1030 frames) */}
          {frame >= 935 && frame < 1030 && (
            <>
              <div
                style={{
                  marginTop: SAFE_TOP - 80,
                  backgroundColor: "rgba(0, 0, 0, 0.06)",
                  padding: "10px 24px",
                  borderRadius: 100,
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#9C27B0",
                }}
              >
                CAPABILITY 03
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: 64,
                  fontWeight: 900,
                  textAlign: "center",
                  color: COLORS.textDark,
                  letterSpacing: "-0.03em",
                }}
              >
                DYNAMIC <span style={{ color: "#9C27B0" }}>SMART QUOTATIONS</span>
              </div>
              <div
                style={{
                  marginTop: 40,
                  width: 860,
                  backgroundColor: COLORS.lightSurface,
                  borderRadius: 36,
                  padding: 40,
                  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 28, fontWeight: 800, color: COLORS.textDark }}>
                    Luxury Wedding Package
                  </span>
                  <span style={{ fontSize: 36, fontWeight: 900, color: COLORS.textDark }}>
                    ₹1,25,000
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 22, color: COLORS.textMuted }}>
                  <div>✓ 2 Days Traditional + Candid Photography</div>
                  <div>✓ 4K Cinematic Teaser + Drone Shoot</div>
                  <div>✓ Instant AI Gallery Delivery</div>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    backgroundColor: "#111",
                    color: "#FFF",
                    padding: "20px",
                    borderRadius: 20,
                    textAlign: "center",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  🚀 Sent to Client via WhatsApp & Email
                </div>
              </div>
            </>
          )}

          {/* Sub-Act 4: Automated Follow-up (1030 - 1150 frames) */}
          {frame >= 1030 && (
            <>
              <div
                style={{
                  marginTop: SAFE_TOP - 80,
                  backgroundColor: "rgba(0, 0, 0, 0.06)",
                  padding: "10px 24px",
                  borderRadius: 100,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.successGreen,
                }}
              >
                CAPABILITY 04
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: 64,
                  fontWeight: 900,
                  textAlign: "center",
                  color: COLORS.textDark,
                  letterSpacing: "-0.03em",
                }}
              >
                AUTOMATED <span style={{ color: COLORS.successGreen }}>CLIENT FOLLOW-UP</span>
              </div>
              <div
                style={{
                  marginTop: 40,
                  width: 860,
                  backgroundColor: COLORS.lightSurface,
                  borderRadius: 36,
                  padding: 40,
                  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontSize: 32 }}>🤖</span>
                  <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.textDark }}>
                    Agentic System Workflow
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "#F0FDF4",
                    border: "1px solid #BBF7D0",
                    borderRadius: 20,
                    padding: 24,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#166534" }}>
                      Auto-Reminder Sent (WhatsApp)
                    </div>
                    <div style={{ fontSize: 22, color: "#15803D" }}>
                      "Hi Neha, your quotation is ready to approve."
                    </div>
                  </div>
                  <div style={{ backgroundColor: "#22C55E", color: "#FFF", padding: "8px 16px", borderRadius: 100, fontSize: 22, fontWeight: 800 }}>
                    AUTO
                  </div>
                </div>
                <div style={{ fontSize: 22, color: COLORS.textDark, fontWeight: 600 }}>
                  Client perceives: A 24/7 high-tech agency team is running your backend.
                </div>
              </div>
            </>
          )}
        </AbsoluteFill>
      )}

      {/* ======================================================== */}
      {/* ACT 4: BRAND DOMINATION (1150 - 1440 frames / 19.17 - 24s)*/}
      {/* ======================================================== */}
      {frame >= 1150 && (
        <AbsoluteFill
          style={{
            transform: `scale(${globalScale}) translate(${subtleFloatX}px, ${subtleFloatY}px)`,
            padding: "80px 60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 36,
          }}
        >
          {/* STAGE A: The Manifesto (1150 - 1260 frames) */}
          {frame < 1260 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 30, maxWidth: 940 }}>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 800,
                  color: "rgba(255, 255, 255, 0.4)",
                  letterSpacing: "-0.02em",
                }}
              >
                FREELANCER KI TARAH MAT DIKHO.
              </div>
              <div
                style={{
                  fontSize: 76,
                  fontWeight: 900,
                  color: COLORS.neonLime,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                ENTERPRISE KI TARAH OPERATE KARO.
              </div>
            </div>
          ) : (
            /* STAGE B: Final Brand Lockup (1260 - 1440 frames) */
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
                width: "100%",
              }}
            >
              {/* Brand Logo & Name */}
              <div
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: 28,
                  backgroundColor: COLORS.lightSurface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 48,
                  boxShadow: "0 20px 60px rgba(255, 255, 255, 0.15)",
                }}
              >
                🌐
              </div>

              <div
                style={{
                  fontSize: 72,
                  fontWeight: 900,
                  color: COLORS.textLight,
                  letterSpacing: "-0.04em",
                }}
              >
                Business Online
              </div>

              {/* Official Tagline */}
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: "rgba(255, 255, 255, 0.8)",
                  maxWidth: 820,
                  lineHeight: 1.3,
                }}
              >
                Apne business ko do apna official online address.
              </div>

              {/* Call to action button */}
              <div
                style={{
                  marginTop: 10,
                  backgroundColor: COLORS.neonLime,
                  color: "#000",
                  padding: "24px 56px",
                  borderRadius: 100,
                  fontSize: 30,
                  fontWeight: 900,
                  letterSpacing: "-0.01em",
                  boxShadow: "0 10px 40px rgba(198, 255, 51, 0.35)",
                }}
              >
                business-online.in →
              </div>

              <div
                style={{
                  fontSize: 22,
                  color: "rgba(255, 255, 255, 0.4)",
                  marginTop: 6,
                }}
              >
                by Parinay Technologies • Specialized Solutions
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
