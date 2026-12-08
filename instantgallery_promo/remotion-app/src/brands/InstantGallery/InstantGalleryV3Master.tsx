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

export const InstantGalleryV3Master: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // 22.0s = 660 frames @ 30fps
  // Act 1 (0 - 151 / 0.00s - 5.03s): Google Flow 2AM Photographer + Real iOS Notifications
  // Act 2 (151 - 205 / 5.03s - 6.83s): Real InstantGallery 15-Tile Smooth Scroll Portal
  // Act 3 (205 - 385 / 6.83s - 12.83s): Full-Bleed 4K Lightbox + Camera Zoom on UPI Pay + Clean Watermark Fade
  // Act 4 (385 - 519 / 12.83s - 17.30s): 6 Months VIP Atelier Free Editorial Card
  // Act 5 (519 - 660 / 17.30s - 22.00s): Full-Bleed Luxury Brand Outro with Couple Slow-Mo Bokeh

  const isAct1 = frame < 151;
  const isAct2 = frame >= 151 && frame < 205;
  const isAct3 = frame >= 205 && frame < 385;
  const isAct4 = frame >= 385 && frame < 519;
  const isAct5 = frame >= 519;

  const activeCaption = V3_CAPTIONS.find((c) => t >= c.start && t <= c.end);

  return (
    <AbsoluteFill style={{ backgroundColor: "#111111", overflow: "hidden" }}>
      {/* ===================== ACT 1: REAL 2AM PHOTOGRAPHER + iOS NOTIFICATIONS (0 - 151) ===================== */}
      {isAct1 && (
        <AbsoluteFill>
          <OffthreadVideo
            src={staticFile("broll/broll_photographer.mp4")}
            muted
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 151], [1.05, 1.14])})`,
              filter: "contrast(1.06) brightness(0.88)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.08) 42%, rgba(12,10,9,0.68) 100%)",
            }}
          />

          {/* Authentic Translucent iOS Lock-Screen Notifications (Top Safe Zone) */}
          {frame >= 12 && (
            <div
              style={{
                position: "absolute",
                top: 120,
                left: 48,
                right: 48,
                backgroundColor: "rgba(250, 249, 246, 0.88)",
                backdropFilter: "blur(24px)",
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
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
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
                backgroundColor: "rgba(250, 249, 246, 0.84)",
                backdropFilter: "blur(24px)",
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
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#8A1931",
                }}
              >
                Unpaid
              </span>
            </div>
          )}

          {/* Scene Flip Flash at f110 ("Ab scene badlo!") */}
          {frame >= 110 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#FAF9F6",
                opacity: interpolate(frame, [110, 151], [0, 0.92], {
                  extrapolateRight: "clamp",
                }),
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
                  style={{
                    fontSize: 64,
                    fontWeight: 600,
                    fontStyle: "italic",
                    color: "#111111",
                  }}
                >
                  InstantGallery
                </span>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ===================== ACT 2: REAL FRAMELESS 15-PHOTO SCROLL GALLERY (151 - 205) ===================== */}
      {isAct2 && (
        <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
          {/* Clean Editorial Sticky Header */}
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
                <span style={{ fontSize: 18, fontWeight: 700, color: "#6B655E", letterSpacing: "0.08em" }}>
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

          {/* Edge-to-Edge Live Scrolling 15-Tile Photography Grid (Continuous Motion) */}
          <div
            style={{
              padding: "24px 36px",
              transform: `translateY(${interpolate(frame, [151, 205], [0, -180])}px) scale(${interpolate(
                frame,
                [151, 205],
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
      )}

      {/* ===================== ACT 3: FULL-BLEED 4K LIGHTBOX + UPI CAMERA ZOOM + UNLOCK (205 - 385) ===================== */}
      {isAct3 && (
        <AbsoluteFill style={{ backgroundColor: "#0D0C0B" }}>
          {(() => {
            const paid = frame >= 332;
            const wmOpacity = interpolate(frame, [332, 352], [0.9, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            // Smooth camera rack-focus push onto UPI payment sheet (260-328), then pull back (348-378) to reveal unlocked 4K portrait
            const zoomIn = interpolate(frame, [260, 315], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const pullOut = interpolate(frame, [350, 380], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const camScale = 1 + 0.16 * zoomIn - 0.16 * pullOut;
            const camY = -120 * zoomIn + 120 * pullOut;

            const cursorX = interpolate(frame, [285, 310], [640, 810], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const cursorY = interpolate(frame, [285, 310], [1340, 1520], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const tapScale =
              frame >= 310 && frame <= 320
                ? interpolate(frame, [310, 315, 320], [1, 0.92, 1])
                : 1;

            return (
              <AbsoluteFill
                style={{
                  transform: `translateY(${camY}px) scale(${camScale})`,
                  transformOrigin: "center center",
                }}
              >
                {/* Full-Bleed 4K Portrait */}
                <Img
                  src={staticFile("images/couple_hero_4k.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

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

                {/* Lower-Third Editorial Watermark (Never touches faces!) */}
                {wmOpacity > 0.01 && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 430,
                      left: 0,
                      right: 0,
                      textAlign: "center",
                      opacity: wmOpacity,
                      pointerEvents: "none",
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

                {/* Glassmorphic Apple/Stripe-Grade UPI Settlement Sheet */}
                <div
                  style={{
                    position: "absolute",
                    left: 48,
                    right: 48,
                    bottom: 205,
                    backgroundColor: "rgba(250, 249, 246, 0.96)",
                    backdropFilter: "blur(24px)",
                    borderRadius: 32,
                    padding: "28px 32px",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
                  }}
                >
                  {!paid ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 21, fontWeight: 600, color: "#6B655E" }}>
                          GPay • PhonePe • Paytm (0% Commission)
                        </div>
                        <div
                          style={{
                            fontSize: 46,
                            fontWeight: 800,
                            color: "#111111",
                            marginTop: 4,
                          }}
                        >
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

                {/* Pointer Cursor */}
                {frame >= 285 && frame < 328 && (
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
          })()}
        </AbsoluteFill>
      )}

      {/* ===================== ACT 4: 6 MONTHS VIP ATELIER FREE CARD (385 - 519) ===================== */}
      {isAct4 && (
        <AbsoluteFill style={{ backgroundColor: "#FAF9F6" }}>
          <Sequence from={385} durationInFrames={134}>
            <OffthreadVideo
              src={staticFile("broll/broll_couple.mp4")}
              muted
              playbackRate={0.55}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(1.06)",
                filter: "blur(10px)",
                opacity: 0.22,
              }}
            />
          </Sequence>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(circle at 50% 45%, rgba(250,249,246,0.72), #FAF9F6 90%)",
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
                  spring({ frame: frame - 385, fps, config: { damping: 14, stiffness: 170 } }),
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
                style={{
                  fontSize: 48,
                  fontStyle: "italic",
                  color: "#111111",
                  marginTop: 10,
                  marginBottom: 24,
                }}
              >
                6 Months Free
              </div>
              <div style={{ fontSize: 26, color: "#6B655E", fontWeight: 500 }}>
                No upfront • No credit card required
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================== ACT 5: LUXURY BRAND OUTRO WITH REAL COUPLE BOKEH (519 - 660) ===================== */}
      {isAct5 && (
        <AbsoluteFill style={{ backgroundColor: "#14110F" }}>
          <Sequence from={519} durationInFrames={141}>
            <OffthreadVideo
              src={staticFile("broll/broll_couple.mp4")}
              muted
              playbackRate={0.6}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(1.06)",
                filter: "blur(6px) brightness(0.45)",
                opacity: 0.45,
              }}
            />
          </Sequence>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 45%, rgba(20,17,15,0.45) 0%, rgba(17,17,17,0.92) 85%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "0 76px",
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
              style={{
                fontSize: 94,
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
              style={{
                fontSize: 48,
                color: "#FAF9F6",
                lineHeight: 1.25,
                marginBottom: 42,
              }}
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
          </div>
        </AbsoluteFill>
      )}

      {/* Subtle Minimal Real-Time Captions (Acts 1–4, Safe-Zone Clear) */}
      {!isAct5 && activeCaption && (
        <div
          style={{
            position: "absolute",
            bottom: 108,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 60,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(17, 17, 17, 0.78)",
              backdropFilter: "blur(12px)",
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
