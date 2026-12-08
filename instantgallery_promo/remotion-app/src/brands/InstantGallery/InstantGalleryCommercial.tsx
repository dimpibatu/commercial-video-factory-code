import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Check,
  CheckCheck,
  Lock,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Unlock,
  AlertTriangle,
  IndianRupee,
  Zap,
} from "lucide-react";
import { KineticCaptions } from "../../components/KineticCaptions";
import { PhoneMockup } from "../../components/PhoneMockup";
import "../../styles.css";

interface Props {
  transparentBg?: boolean;
}

const TopHeaderBar: React.FC<{
  dark?: boolean;
  eyebrow: string;
  headline: string;
  accentWord?: string;
  accentColor?: string;
}> = ({ dark = false, eyebrow, headline, accentWord, accentColor = "#CFA34D" }) => {
  const parts = accentWord && headline.includes(accentWord) ? headline.split(accentWord) : null;
  return (
    <div
      style={{
        position: "absolute",
        top: 86,
        left: 56,
        right: 56,
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Brand mini badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "8px 20px",
          borderRadius: 999,
          backgroundColor: dark ? "rgba(255,255,255,0.1)" : "#FFFFFF",
          border: dark ? "1px solid rgba(255,255,255,0.18)" : "1px solid #E5E7EB",
          boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
          marginBottom: 18,
        }}
      >
        <Img
          src={staticFile("images/brand_logo.png")}
          style={{ width: 28, height: 28, borderRadius: 7 }}
        />
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: dark ? "#FDE68A" : "#111111",
          }}
        >
          {eyebrow}
        </span>
      </div>

      {/* Main Hook / Section Headline */}
      <div
        style={{
          fontSize: 50,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: dark ? "#FFFFFF" : "#111111",
          textShadow: dark ? "0 8px 30px rgba(0,0,0,0.6)" : "none",
          whiteSpace: "nowrap",
        }}
      >
        {parts ? (
          <>
            <span>{parts[0]}</span>
            <span style={{ color: accentColor }}>{accentWord}</span>
            <span>{parts[1]}</span>
          </>
        ) : (
          headline
        )}
      </div>
    </div>
  );
};

export const InstantGalleryCommercial: React.FC<Props> = ({ transparentBg = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act ranges (30fps, total 975 frames = 32.5s)
  const isAct1 = frame < 112; // 0.00 - 3.73s: Pain Hook
  const isAct2 = frame >= 112 && frame < 279; // 3.73 - 9.30s: AI Culling + Grade
  const isAct3 = frame >= 279 && frame < 394; // 9.30 - 13.13s: WhatsApp Face Match
  const isAct4 = frame >= 394 && frame < 634; // 13.13 - 21.13s: 0% UPI Balance Lock
  const isAct5 = frame >= 634 && frame < 870; // 21.13 - 29.00s: 6 Months VIP FREE
  const isAct6 = frame >= 870; // 29.00 - 32.50s: Brand Morph End-Card

  return (
    <AbsoluteFill
      style={{
        backgroundColor: transparentBg ? "transparent" : isAct1 ? "#14100E" : "#FAF9F6",
        overflow: "hidden",
      }}
    >
      {/* ===================== ACT 1: PAIN HOOK (0 - 112) ===================== */}
      {isAct1 && (
        <AbsoluteFill>
          {!transparentBg && (
            <>
              <OffthreadVideo
                src={staticFile("broll/broll_photographer.mp4")}
                muted
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${interpolate(frame, [0, 112], [1.04, 1.1])})`,
                  filter: `brightness(${interpolate(frame, [0, 24], [0.88, 0.48], {
                    extrapolateRight: "clamp",
                  })}) contrast(1.08)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(15,12,10,0.72) 0%, rgba(15,12,10,0.32) 32%, rgba(20,12,10,0.82) 100%)",
                }}
              />
            </>
          )}

          <TopHeaderBar
            dark
            eyebrow="2:14 AM • PENDING INVOICES"
            headline="SHOOT KIYA. PAYMENT KAHAN?"
            accentWord="PAYMENT KAHAN?"
            accentColor="#EF4444"
          />

          {/* Red Urgent Ticker */}
          <div
            style={{
              position: "absolute",
              top: 298,
              left: "50%",
              transform: `translateX(-50%) scale(${
                1 + 0.03 * Math.sin((frame / fps) * Math.PI * 4)
              })`,
              backgroundColor: "rgba(220, 38, 38, 0.92)",
              color: "#FFFFFF",
              padding: "11px 26px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 10,
              whiteSpace: "nowrap",
              boxShadow: "0 12px 30px rgba(220,38,38,0.4)",
              zIndex: 25,
            }}
          >
            <AlertTriangle size={24} />
            <span>₹45,000 BALANCE OVERDUE • 23 DAYS</span>
          </div>

          {/* WhatsApp Chaos Phone */}
          <div
            style={{
              position: "absolute",
              top: 390,
              left: "50%",
              transform: `translateX(-50%) translateY(${interpolate(
                spring({ frame, fps, config: { damping: 14, stiffness: 140 } }),
                [0, 1],
                [90, 0]
              )}px)`,
            }}
          >
            <PhoneMockup width={680} height={1140}>
              {/* WhatsApp Header */}
              <div
                style={{
                  backgroundColor: "#075E54",
                  color: "#FFFFFF",
                  padding: "22px 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontSize: 28, fontWeight: 700 }}>Sharma Ji (Wedding Client)</div>
                  <div style={{ fontSize: 18, opacity: 0.8 }}>last seen today at 2:08 AM</div>
                </div>
                <span
                  style={{
                    backgroundColor: "#EF4444",
                    padding: "6px 14px",
                    borderRadius: 999,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  UNPAID
                </span>
              </div>

              {/* Chat Body */}
              <div
                style={{
                  backgroundColor: "#EFEAE2",
                  height: "100%",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                {/* Bubble 1: Photographer sent Drive link */}
                <div
                  style={{
                    alignSelf: "flex-end",
                    backgroundColor: "#DCF8C6",
                    padding: "18px 22px",
                    borderRadius: "20px 4px 20px 20px",
                    maxWidth: "82%",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ fontSize: 23, fontWeight: 600, color: "#111" }}>
                    Sir, 25GB Google Drive ZIP bhej diya hai. ₹45,000 balance kab bhejoge?
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 6,
                      fontSize: 16,
                      color: "#6B7280",
                    }}
                  >
                    <span>3 weeks ago</span>
                    <CheckCheck size={18} color="#3B82F6" />
                  </div>
                </div>

                {/* Bubble 2: Client delay */}
                {frame >= 18 && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      backgroundColor: "#FFFFFF",
                      padding: "18px 22px",
                      borderRadius: "4px 20px 20px 20px",
                      maxWidth: "78%",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      transform: `scale(${spring({
                        frame: frame - 18,
                        fps,
                        config: { damping: 14, stiffness: 220 },
                      })})`,
                    }}
                  >
                    <div style={{ fontSize: 24, fontWeight: 600, color: "#111" }}>
                      Bhai abhi ZIP download nahi ho raha... payment next week pakka 🙏
                    </div>
                    <div style={{ fontSize: 16, color: "#6B7280", marginTop: 6 }}>11:42 PM</div>
                  </div>
                )}

                {/* Bubble 3: Guest spam */}
                {frame >= 45 && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      backgroundColor: "#FFFFFF",
                      padding: "18px 22px",
                      borderRadius: "4px 20px 20px 20px",
                      maxWidth: "82%",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      transform: `scale(${spring({
                        frame: frame - 45,
                        fps,
                        config: { damping: 14, stiffness: 220 },
                      })})`,
                    }}
                  >
                    <div style={{ fontSize: 24, fontWeight: 700, color: "#DC2626" }}>
                      +142 New Messages: "Bhaiya meri haldi wali photos kab milengi?!" 😩
                    </div>
                  </div>
                )}

                {/* Red Status Alert */}
                {frame >= 70 && (
                  <div
                    style={{
                      marginTop: 12,
                      backgroundColor: "#FEF2F2",
                      border: "2px solid #EF4444",
                      borderRadius: 18,
                      padding: "20px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transform: `scale(${spring({
                        frame: frame - 70,
                        fps,
                        config: { damping: 12, stiffness: 220 },
                      })})`,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: "#991B1B" }}>
                        Drive ZIP Link Downloaded
                      </div>
                      <div style={{ fontSize: 18, color: "#B91C1C" }}>
                        Balance Paid: ₹0 • Client Not Picking Up
                      </div>
                    </div>
                    <Lock size={34} color="#DC2626" />
                  </div>
                )}
              </div>
            </PhoneMockup>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================== ACT 2: AI CULLING & GRADE (112 - 279) ===================== */}
      {isAct2 && (
        <AbsoluteFill>
          {!transparentBg && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at 50% 20%, #FFFDF8 0%, #FAF9F6 70%)",
              }}
            />
          )}

          <TopHeaderBar
            eyebrow="INSTANTGALLERY • AI WORKFLOW"
            headline="1,000 RAWs → 90 SEC"
            accentWord="90 SEC"
            accentColor="#059669"
          />

          {/* Phase 2A (112-192): AI Culling Mac Window */}
          {frame < 194 ? (
            <div
              style={{
                position: "absolute",
                top: 320,
                left: 64,
                right: 64,
                backgroundColor: "#FFFFFF",
                borderRadius: 34,
                border: "1.5px solid #E5E7EB",
                boxShadow: "0 30px 70px rgba(17,17,17,0.12)",
                overflow: "hidden",
                transform: `scale(${interpolate(
                  spring({ frame: frame - 112, fps, config: { damping: 16, stiffness: 180 } }),
                  [0, 1],
                  [0.92, 1]
                )})`,
              }}
            >
              {/* macOS Window Chrome */}
              <div
                style={{
                  height: 64,
                  backgroundColor: "#F9F8F5",
                  borderBottom: "1px solid #E5E7EB",
                  padding: "0 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 15, height: 15, borderRadius: 99, background: "#FF5F56" }} />
                  <div style={{ width: 15, height: 15, borderRadius: 99, background: "#FFBD2E" }} />
                  <div style={{ width: 15, height: 15, borderRadius: 99, background: "#27C93F" }} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 600, color: "#6B7280" }}>
                  app.instantgallery.app/ai-cull
                </div>
                <span
                  style={{
                    backgroundColor: "#ECFDF5",
                    color: "#047857",
                    padding: "6px 14px",
                    borderRadius: 999,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  AI CULLING LIVE
                </span>
              </div>

              <div style={{ padding: 36 }}>
                {/* Live Counter */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    marginBottom: 24,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        color: "#6B7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      RAWs Processed
                    </div>
                    <div
                      className="font-serif-luxury"
                      style={{ fontSize: 82, fontWeight: 700, color: "#111111", lineHeight: 1 }}
                    >
                      {Math.min(
                        1000,
                        Math.round(interpolate(frame, [115, 175], [40, 1000], { extrapolateRight: "clamp" }))
                      ).toLocaleString()}
                      <span style={{ fontSize: 36, color: "#9CA3AF" }}> / 1,000</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#059669" }}>
                      Sharp Picks Ready
                    </div>
                    <div style={{ fontSize: 54, fontWeight: 900, color: "#059669", lineHeight: 1 }}>
                      {Math.min(
                        248,
                        Math.round(interpolate(frame, [115, 175], [12, 248], { extrapolateRight: "clamp" }))
                      )}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div
                  style={{
                    height: 18,
                    backgroundColor: "#F3F4F6",
                    borderRadius: 999,
                    overflow: "hidden",
                    marginBottom: 30,
                  }}
                >
                  <div
                    style={{
                      width: `${interpolate(frame, [115, 175], [8, 100], {
                        extrapolateRight: "clamp",
                      })}%`,
                      height: "100%",
                      background: "linear-gradient(90deg, #111111 0%, #CFA34D 60%, #10B981 100%)",
                      borderRadius: 999,
                    }}
                  />
                </div>

                {/* 3x2 Culled Photo Grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 16,
                  }}
                >
                  {[
                    { img: "images/couple_hero_4k.jpg", badge: "9.8 ★", ok: true },
                    { img: "images/haldi_candid.jpg", badge: "9.6 ★", ok: true },
                    { img: "images/couple_raw_flat.jpg", badge: "BLINK", ok: false },
                    { img: "images/sangeet_dance.jpg", badge: "9.9 ★", ok: true },
                    { img: "images/haldi_candid.jpg", badge: "BLUR", ok: false },
                    { img: "images/couple_hero_4k.jpg", badge: "9.7 ★", ok: true },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        height: 280,
                        borderRadius: 20,
                        overflow: "hidden",
                        position: "relative",
                        border: item.ok ? "3px solid #10B981" : "3px solid #EF4444",
                        opacity: item.ok ? 1 : frame > 155 ? 0.35 : 0.85,
                      }}
                    >
                      <Img
                        src={staticFile(item.img)}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 12,
                          right: 12,
                          padding: "6px 12px",
                          borderRadius: 999,
                          backgroundColor: item.ok ? "#10B981" : "#EF4444",
                          color: "#FFF",
                          fontSize: 18,
                          fontWeight: 800,
                        }}
                      >
                        {item.badge}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Phase 2B (194-279): RAW -> Warm Royal Gold Split-Slider */
            <div
              style={{
                position: "absolute",
                top: 310,
                left: 64,
                right: 64,
                height: 1120,
                borderRadius: 38,
                overflow: "hidden",
                border: "2px solid #E5E7EB",
                boxShadow: "0 30px 80px rgba(17,17,17,0.16)",
                backgroundColor: "#111",
              }}
            >
              {/* Underlying Graded Image */}
              <Img
                src={staticFile("images/couple_hero_4k.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Clipped Left RAW Flat Image */}
              {(() => {
                const sliderPct = interpolate(frame, [196, 268], [82, 14], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
                      }}
                    >
                      <Img
                        src={staticFile("images/couple_raw_flat.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>

                    {/* Slider Divider Line */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: `${sliderPct}%`,
                        width: 5,
                        backgroundColor: "#FFFFFF",
                        boxShadow: "0 0 20px rgba(0,0,0,0.6)",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: 66,
                          height: 66,
                          borderRadius: 99,
                          backgroundColor: "#FFFFFF",
                          color: "#111111",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 900,
                          fontSize: 24,
                          boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
                        }}
                      >
                        ↔
                      </div>
                    </div>
                  </>
                );
              })()}

              {/* Labels */}
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  left: 28,
                  backgroundColor: "rgba(17,17,17,0.8)",
                  color: "#E5E7EB",
                  padding: "10px 20px",
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                BEFORE: RAW FLAT
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  right: 28,
                  backgroundColor: "#CFA34D",
                  color: "#111111",
                  padding: "10px 22px",
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Sparkles size={20} />
                <span>WARM ROYAL GOLD AI LUT</span>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ===================== ACT 3: WHATSAPP INSTANTFACE (279 - 394) ===================== */}
      {isAct3 && (
        <AbsoluteFill>
          {!transparentBg && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at 50% 20%, #F3FAF6 0%, #FAF9F6 75%)",
              }}
            />
          )}

          <TopHeaderBar
            eyebrow="INSTANTFACE™ WHATSAPP BOT"
            headline="SELFIE BHEJO. PHOTOS PAO."
            accentWord="PHOTOS PAO."
            accentColor="#059669"
          />

          <div
            style={{
              position: "absolute",
              top: 310,
              left: "50%",
              transform: `translateX(-50%) scale(${interpolate(
                spring({ frame: frame - 279, fps, config: { damping: 14, stiffness: 180 } }),
                [0, 1],
                [0.92, 1]
              )})`,
            }}
          >
            <PhoneMockup width={700} height={1220}>
              {/* WhatsApp Header */}
              <div
                style={{
                  backgroundColor: "#075E54",
                  color: "#FFFFFF",
                  padding: "20px 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Img
                    src={staticFile("images/brand_logo.png")}
                    style={{ width: 48, height: 48, borderRadius: 12 }}
                  />
                  <div>
                    <div style={{ fontSize: 26, fontWeight: 800 }}>InstantFace™ Bot ✓</div>
                    <div style={{ fontSize: 17, color: "#A7F3D0" }}>Bandhan Studio • Official</div>
                  </div>
                </div>
                <span
                  style={{
                    backgroundColor: "#10B981",
                    padding: "6px 14px",
                    borderRadius: 999,
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  ₹0 / MSG
                </span>
              </div>

              {/* Chat Canvas */}
              <div
                style={{
                  backgroundColor: "#EFEAE2",
                  height: "100%",
                  padding: 26,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                {/* Guest sends Selfie */}
                <div
                  style={{
                    alignSelf: "flex-end",
                    backgroundColor: "#DCF8C6",
                    padding: 14,
                    borderRadius: "22px 4px 22px 22px",
                    width: 290,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ position: "relative", borderRadius: 16, overflow: "hidden" }}>
                    <Img
                      src={staticFile("images/guest_selfie.jpg")}
                      style={{ width: "100%", height: 240, objectFit: "cover" }}
                    />
                    {/* Scanning Laser Box */}
                    {frame >= 295 && frame < 332 && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 16,
                          border: "3px dashed #10B981",
                          borderRadius: 14,
                          boxShadow: "0 0 0 200px rgba(16,185,129,0.16)",
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#111",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>My Selfie</span>
                    <CheckCheck size={20} color="#3B82F6" />
                  </div>
                </div>

                {/* Instant Scan Status */}
                {frame >= 302 && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      backgroundColor: "#111111",
                      color: "#FFFFFF",
                      padding: "14px 24px",
                      borderRadius: 999,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontSize: 22,
                      fontWeight: 700,
                    }}
                  >
                    <ScanFace size={26} color="#10B981" />
                    <span>
                      {frame < 330
                        ? "Scanning 4,200 Wedding Photos..."
                        : "MATCHED 99.4% • Found 48 Photos in 0.4s"}
                    </span>
                  </div>
                )}

                {/* Matched Gallery Grid Reply */}
                {frame >= 330 && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      backgroundColor: "#FFFFFF",
                      padding: 18,
                      borderRadius: "4px 24px 24px 24px",
                      width: "95%",
                      boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
                      transform: `scale(${spring({
                        frame: frame - 330,
                        fps,
                        config: { damping: 14, stiffness: 220 },
                      })})`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 12,
                      }}
                    >
                      <span style={{ fontSize: 22, fontWeight: 800, color: "#111" }}>
                        Your Private 4K Gallery Ready ✨
                      </span>
                      <span
                        style={{
                          backgroundColor: "#ECFDF5",
                          color: "#059669",
                          padding: "5px 12px",
                          borderRadius: 999,
                          fontSize: 18,
                          fontWeight: 800,
                        }}
                      >
                        2 SEC
                      </span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                      {["images/haldi_candid.jpg", "images/sangeet_dance.jpg", "images/couple_hero_4k.jpg"].map(
                        (src, i) => (
                          <div
                            key={i}
                            style={{
                              height: 250,
                              borderRadius: 14,
                              overflow: "hidden",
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
                                backgroundColor: "rgba(16,185,129,0.92)",
                                color: "#FFF",
                                fontSize: 14,
                                fontWeight: 800,
                                padding: "3px 8px",
                                borderRadius: 6,
                              }}
                            >
                              99.4%
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </PhoneMockup>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================== ACT 4: 0% UPI BALANCE LOCK (394 - 634) ===================== */}
      {isAct4 && (
        <AbsoluteFill>
          {!transparentBg && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(circle at 50% 25%, #FFFDF8 0%, #FAF9F6 75%)",
              }}
            />
          )}

          {(() => {
            const unlocked = frame >= 565;
            const showUpiSheet = frame >= 492 && frame < 595;
            const paymentSuccess = frame >= 545;
            const wmOpacity = interpolate(frame, [558, 578], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <>
                <TopHeaderBar
                  eyebrow="0% UPI BALANCE LOCK • DIRECT TO BANK"
                  headline={
                    unlocked ? "BALANCE CLEAR = UNLOCKED!" : "PAY BALANCE = FULL RES"
                  }
                  accentWord={unlocked ? "UNLOCKED!" : "FULL RES"}
                  accentColor={unlocked ? "#059669" : "#CFA34D"}
                />

                {/* Hero 4K Client Gallery Card */}
                <div
                  style={{
                    position: "absolute",
                    top: 310,
                    left: 64,
                    right: 64,
                    height: 1140,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 36,
                    border: unlocked ? "3px solid #10B981" : "1.5px solid #E5E7EB",
                    boxShadow: "0 30px 75px rgba(17,17,17,0.14)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Gallery Card Header */}
                  <div
                    style={{
                      padding: "22px 30px",
                      borderBottom: "1px solid #E5E7EB",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 25, fontWeight: 800, color: "#111" }}>
                        Kavya & Kabir • Royal Palace 4K
                      </div>
                      <div style={{ fontSize: 18, color: "#6B7280" }}>
                        4,288 Original Master Photos
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 18px",
                        borderRadius: 999,
                        backgroundColor: unlocked ? "#ECFDF5" : "#FEF2F2",
                        color: unlocked ? "#047857" : "#DC2626",
                        fontSize: 20,
                        fontWeight: 800,
                      }}
                    >
                      {unlocked ? <Unlock size={20} /> : <Lock size={20} />}
                      <span>{unlocked ? "4K UNLOCKED" : "MASTER LOCKED"}</span>
                    </div>
                  </div>

                  {/* Photo Canvas */}
                  <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                    <Img
                      src={staticFile("images/couple_hero_4k.jpg")}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: `scale(${interpolate(frame, [394, 634], [1.0, 1.07])})`,
                      }}
                    />

                    {/* Watermark Overlay (Dissolves upon payment!) */}
                    {wmOpacity > 0.01 && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          opacity: wmOpacity,
                          backgroundColor: "rgba(17,17,17,0.28)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                          padding: 30,
                        }}
                      >
                        <div
                          className="font-serif-luxury"
                          style={{
                            fontSize: 44,
                            fontStyle: "italic",
                            letterSpacing: "0.14em",
                            color: "rgba(255,255,255,0.92)",
                            textShadow: "0 4px 18px rgba(0,0,0,0.6)",
                          }}
                        >
                          BANDHAN STUDIO • PREVIEW COPY
                        </div>
                        <div
                          style={{
                            marginTop: 12,
                            fontSize: 22,
                            fontWeight: 700,
                            color: "#FDE68A",
                            backgroundColor: "rgba(17,17,17,0.72)",
                            padding: "8px 20px",
                            borderRadius: 999,
                          }}
                        >
                          Full 4K Uncompressed Master Locked
                        </div>
                      </div>
                    )}

                    {/* UPI Direct Settlement Bottom Sheet */}
                    {showUpiSheet && (
                      <div
                        style={{
                          position: "absolute",
                          left: 28,
                          right: 28,
                          bottom: 28,
                          backgroundColor: "#FFFFFF",
                          borderRadius: 28,
                          padding: 28,
                          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
                          border: "2px solid #E5E7EB",
                          transform: `translateY(${interpolate(
                            spring({
                              frame: frame - 492,
                              fps,
                              config: { damping: 14, stiffness: 200 },
                            }),
                            [0, 1],
                            [300, 0]
                          )}px)`,
                        }}
                      >
                        {!paymentSuccess ? (
                          <>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginBottom: 16,
                              }}
                            >
                              <div>
                                <div style={{ fontSize: 20, fontWeight: 700, color: "#6B7280" }}>
                                  Clear Final Balance via UPI
                                </div>
                                <div style={{ fontSize: 42, fontWeight: 900, color: "#111" }}>
                                  ₹45,000
                                </div>
                              </div>
                              <div
                                style={{
                                  backgroundColor: "#ECFDF5",
                                  color: "#047857",
                                  padding: "8px 16px",
                                  borderRadius: 999,
                                  fontSize: 19,
                                  fontWeight: 800,
                                }}
                              >
                                Direct to Studio Bank
                              </div>
                            </div>
                            <div style={{ display: "flex", gap: 14 }}>
                              {["GPay", "PhonePe", "Paytm"].map((app, i) => (
                                <div
                                  key={app}
                                  style={{
                                    flex: 1,
                                    padding: "16px 0",
                                    borderRadius: 16,
                                    textAlign: "center",
                                    fontSize: 24,
                                    fontWeight: 800,
                                    backgroundColor: i === 0 && frame >= 522 ? "#111111" : "#F3F4F6",
                                    color: i === 0 && frame >= 522 ? "#FFFFFF" : "#111111",
                                    border: "2px solid #E5E7EB",
                                  }}
                                >
                                  {app}
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                              <div
                                style={{
                                  width: 64,
                                  height: 64,
                                  borderRadius: 99,
                                  backgroundColor: "#10B981",
                                  color: "#FFF",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <Check size={38} strokeWidth={3} />
                              </div>
                              <div>
                                <div style={{ fontSize: 28, fontWeight: 900, color: "#065F46" }}>
                                  ₹45,000 Received!
                                </div>
                                <div style={{ fontSize: 20, fontWeight: 600, color: "#047857" }}>
                                  Settled straight to your bank
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 0% Commission Zoom Loupe Badge */}
                    {frame >= 572 && (
                      <div
                        style={{
                          position: "absolute",
                          top: "42%",
                          left: "50%",
                          transform: `translate(-50%, -50%) scale(${spring({
                            frame: frame - 572,
                            fps,
                            config: { damping: 12, stiffness: 220 },
                          })})`,
                          backgroundColor: "#111111",
                          color: "#FDE68A",
                          padding: "24px 42px",
                          borderRadius: 999,
                          border: "3px solid #CFA34D",
                          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          fontSize: 34,
                          fontWeight: 900,
                          whiteSpace: "nowrap",
                        }}
                      >
                        <ShieldCheck size={42} color="#10B981" />
                        <span>0% COMMISSION</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ===================== ACT 5: 6 MONTHS VIP FREE (634 - 870) ===================== */}
      {isAct5 && (
        <AbsoluteFill>
          {!transparentBg && (
            <>
              <Sequence from={634} durationInFrames={236}>
                <OffthreadVideo
                  src={staticFile("broll/broll_couple.mp4")}
                  muted
                  playbackRate={0.52}
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scale(1.06)",
                    filter: "blur(6px) brightness(0.95)",
                    opacity: 0.28,
                  }}
                />
              </Sequence>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(207,163,77,0.22), rgba(250,249,246,0.84))",
                }}
              />
            </>
          )}

          <TopHeaderBar
            eyebrow="VIP ATELIER PASS • LIMITED OFFER"
            headline="6 MONTHS VIP FREE"
            accentWord="FREE"
            accentColor="#059669"
          />

          {/* Main Pricing Card */}
          <div
            style={{
              position: "absolute",
              top: 345,
              left: 72,
              right: 72,
              backgroundColor: "#FFFFFF",
              borderRadius: 42,
              padding: "56px 42px 48px",
              border: "2px solid #CFA34D",
              boxShadow: "0 35px 90px rgba(108, 81, 67, 0.18)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transform: `scale(${interpolate(
                spring({ frame: frame - 634, fps, config: { damping: 14, stiffness: 170 } }),
                [0, 1],
                [0.9, 1]
              )})`,
            }}
          >
            {/* FREE Stamp */}
            {frame >= 670 && (
              <div
                style={{
                  position: "absolute",
                  top: -24,
                  right: 36,
                  transform: `rotate(-6deg) scale(${spring({
                    frame: frame - 670,
                    fps,
                    config: { damping: 10, stiffness: 260 },
                  })})`,
                  backgroundColor: "#10B981",
                  color: "#FFFFFF",
                  padding: "12px 28px",
                  borderRadius: 16,
                  fontSize: 28,
                  fontWeight: 900,
                  boxShadow: "0 10px 25px rgba(16,185,129,0.35)",
                }}
              >
                100% FREE
              </div>
            )}

            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: "#AF9280",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              6-Month VIP Atelier Access
            </div>

            <div
              className="font-serif-luxury"
              style={{
                fontSize: 156,
                fontWeight: 700,
                color: "#111111",
                lineHeight: 1.0,
                marginTop: 12,
              }}
            >
              ₹0
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#4B5563", marginBottom: 34 }}>
              Full 4K • Unlimited Events • Camera2Cloud
            </div>

            {/* 3 Offer Rows popping sequentially */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                {
                  showAt: 715,
                  title: "No Upfront • No Credit Card",
                  sub: "60 seconds mein studio setup ready",
                  icon: <Zap size={28} color="#CFA34D" />,
                },
                {
                  showAt: 775,
                  title: "Baad mein sirf ₹499 / wedding",
                  sub: "Unlimited guests • 1-year 4K edge storage",
                  icon: <IndianRupee size={28} color="#059669" />,
                },
                {
                  showAt: 825,
                  title: "Off-Season = ₹0 Bill",
                  sub: "Zero monthly retainers • Pay only when you shoot",
                  icon: <ShieldCheck size={28} color="#111111" />,
                },
              ].map((row, idx) =>
                frame >= row.showAt ? (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      padding: "22px 26px",
                      borderRadius: 24,
                      backgroundColor: "#FAF9F6",
                      border: "1.5px solid #E5E7EB",
                      textAlign: "left",
                      transform: `translateY(${interpolate(
                        spring({
                          frame: frame - row.showAt,
                          fps,
                          config: { damping: 14, stiffness: 200 },
                        }),
                        [0, 1],
                        [24, 0]
                      )}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {row.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: "#111111" }}>
                        {row.title}
                      </div>
                      <div style={{ fontSize: 21, fontWeight: 500, color: "#6B7280" }}>
                        {row.sub}
                      </div>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================== ACT 6: BRAND MORPH END-CARD (870 - 975) ===================== */}
      {isAct6 && (
        <AbsoluteFill
          style={{
            background: transparentBg
              ? "transparent"
              : "linear-gradient(160deg, #FAF9F6 0%, #EFE6DA 50%, #E3D8CC 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 64px",
          }}
        >
          {/* Radial Morph Reveal */}
          {(() => {
            const p = spring({
              frame: frame - 870,
              fps,
              config: { damping: 14, stiffness: 140 },
            });
            return (
              <div
                style={{
                  transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`,
                  opacity: interpolate(frame - 870, [0, 8], [0, 1], { extrapolateRight: "clamp" }),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Img
                  src={staticFile("images/brand_logo.png")}
                  style={{
                    width: 220,
                    height: 220,
                    borderRadius: 52,
                    boxShadow: "0 30px 70px rgba(108, 81, 67, 0.28)",
                    marginBottom: 34,
                  }}
                />
                <div
                  className="font-serif-luxury"
                  style={{
                    fontSize: 96,
                    fontWeight: 600,
                    fontStyle: "italic",
                    color: "#111111",
                    lineHeight: 1.0,
                  }}
                >
                  InstantGallery
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: "0.24em",
                    color: "#6C5143",
                    marginTop: 10,
                    marginBottom: 42,
                  }}
                >
                  BY STUDIO OS
                </div>

                <div
                  style={{
                    fontSize: 44,
                    fontWeight: 900,
                    color: "#111111",
                    letterSpacing: "-0.02em",
                    marginBottom: 28,
                  }}
                >
                  SHOOT MORE. EDIT LESS.{" "}
                  <span style={{ color: "#059669" }}>GET PAID.</span>
                </div>

                {/* 3 Feature Pills */}
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                    justifyContent: "center",
                    marginBottom: 48,
                  }}
                >
                  {["AI Culling", "InstantFace™", "0% UPI Lock"].map((feat) => (
                    <span
                      key={feat}
                      style={{
                        backgroundColor: "#FFFFFF",
                        color: "#111111",
                        border: "1.5px solid #CEB9A9",
                        padding: "12px 24px",
                        borderRadius: 999,
                        fontSize: 24,
                        fontWeight: 700,
                      }}
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Primary CTA Pill */}
                <div
                  style={{
                    backgroundColor: "#111111",
                    color: "#FFFFFF",
                    padding: "26px 56px",
                    borderRadius: 999,
                    fontSize: 34,
                    fontWeight: 800,
                    boxShadow: "0 20px 50px rgba(17,17,17,0.25)",
                  }}
                >
                  Start Free Trial • instantgallery.app
                </div>
                <div style={{ marginTop: 20, fontSize: 23, fontWeight: 600, color: "#6C5143" }}>
                  6 Months VIP Pass Free • ₹0 Upfront
                </div>
              </div>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* Persistent Word-Synced Hinglish Kinetic Captions (Acts 1–5) */}
      {!isAct6 && <KineticCaptions />}
    </AbsoluteFill>
  );
};
