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
import { Check, CheckCheck, Lock, MousePointer2, Unlock } from "lucide-react";
import { PhoneMockup } from "../../components/PhoneMockup";
import "../../styles.css";

const GALLERY_TILES = Array.from({ length: 15 }, (_, i) =>
  `images/gallery/tile_${String(i + 1).padStart(2, "0")}.jpg`
);

export const InstantGalleryV2Luxury: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 19.5s = 585 frames @ 30fps
  // Beat 1 (0 - 144 / 0.0s - 4.8s): Authentic WhatsApp Pain
  // Beat 2 (144 - 315 / 4.8s - 10.5s): InstantGallery 15-Tile Skeleton-to-Photo Gallery
  // Beat 3 (315 - 444 / 10.5s - 14.8s): Dark 4K Lightbox + Camera Zoom on UPI Pay + Watermark Fade
  // Beat 4 (444 - 585 / 14.8s - 19.5s): Full-Bleed Luxury Morph Outro

  const isOutro = frame >= 444;
  const isFlipped = frame >= 144;
  const isGallery = frame >= 144 && frame < 315;
  const isLightbox = frame >= 315 && frame < 444;

  // Camera zoom-in on gallery (Beat 2) & zoom-in on UPI button (Beat 3)
  const galleryCamScale = isGallery
    ? interpolate(frame, [144, 315], [1.0, 1.07], { extrapolateRight: "clamp" })
    : 1;

  // In Beat 3, smooth camera push-in onto the bottom UPI Pay action sheet
  const lightboxZoomProgress = isLightbox
    ? interpolate(frame, [340, 395], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const phoneScale = isLightbox
    ? interpolate(lightboxZoomProgress, [0, 1], [1, 1.24])
    : galleryCamScale;
  const phoneTranslateY = isLightbox
    ? interpolate(lightboxZoomProgress, [0, 1], [0, -170])
    : 0;

  // Morph transition (frames 444 - 462)
  const morphSpring = spring({
    frame: Math.max(0, frame - 444),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F6", overflow: "hidden" }}>
      {/* ===================== BEATS 1–3: EDITORIAL TOP-LEFT HEADER + PHONE ===================== */}
      {!isOutro && (
        <AbsoluteFill>
          {/* Top-left Wedd.ai-style clean editorial header (NO pill badge, NO ALL-CAPS) */}
          <div
            style={{
              position: "absolute",
              top: 108,
              left: 72,
              right: 72,
              zIndex: 30,
              opacity: isLightbox ? interpolate(lightboxZoomProgress, [0, 0.5], [1, 0]) : 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <Img
                src={staticFile("images/brand_logo.png")}
                style={{ width: 34, height: 34, borderRadius: 9 }}
              />
              <span
                className="font-serif-luxury"
                style={{
                  fontSize: 30,
                  fontWeight: 600,
                  fontStyle: "italic",
                  color: "#111111",
                }}
              >
                InstantGallery
              </span>
            </div>

            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: "#111111",
              }}
            >
              <div>Payment kab bhejoge?</div>
              {isFlipped && (
                <div
                  style={{
                    color: "#8A1931",
                    opacity: interpolate(frame - 144, [0, 8], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(
                      spring({ frame: frame - 144, fps, config: { damping: 16, stiffness: 180 } }),
                      [0, 1],
                      [18, 0]
                    )}px)`,
                  }}
                >
                  Clear hote hi unlock.
                </div>
              )}
            </div>
          </div>

          {/* Persistent Centered iPhone Frame with Real Camera Movement */}
          <div
            style={{
              position: "absolute",
              top: 395,
              left: "50%",
              transform: `translateX(-50%) translateY(${phoneTranslateY}px) scale(${phoneScale})`,
              transformOrigin: "center center",
              zIndex: 20,
            }}
          >
            <PhoneMockup width={730} height={1340} statusLight={isLightbox}>
              {/* ---------- BEAT 1: 100% AUTHENTIC LIGHT-MODE WHATSAPP ---------- */}
              {!isFlipped && (
                <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  {/* Authentic iOS WhatsApp Header */}
                  <div
                    style={{
                      backgroundColor: "#F6F6F6",
                      borderBottom: "1px solid #E5E5EA",
                      padding: "16px 24px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <Img
                      src={staticFile("images/gallery/client_avatar.jpg")}
                      style={{ width: 54, height: 54, borderRadius: 99, objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontSize: 25, fontWeight: 700, color: "#111111" }}>
                        Sharma Ji (Wedding)
                      </div>
                      <div style={{ fontSize: 17, color: "#6B7280" }}>online</div>
                    </div>
                  </div>

                  {/* Authentic WhatsApp Chat Canvas */}
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: "#EFEAE2",
                      padding: "24px 22px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {/* Date Pill */}
                    <div
                      style={{
                        alignSelf: "center",
                        backgroundColor: "#E5E0D8",
                        color: "#57534E",
                        fontSize: 16,
                        fontWeight: 600,
                        padding: "5px 16px",
                        borderRadius: 10,
                        marginBottom: 4,
                      }}
                    >
                      12 Feb
                    </div>

                    {/* Bubble 1: Photographer */}
                    <div
                      style={{
                        alignSelf: "flex-end",
                        backgroundColor: "#DCF8C6",
                        padding: "14px 18px",
                        borderRadius: "18px 4px 18px 18px",
                        maxWidth: "82%",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                      }}
                    >
                      <div style={{ fontSize: 22, color: "#111111", lineHeight: 1.3 }}>
                        Sir, saari 4,200 wedding photos Drive pe upload kar di hain
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "flex-end",
                          alignItems: "center",
                          gap: 5,
                          marginTop: 4,
                          fontSize: 15,
                          color: "#6B7280",
                        }}
                      >
                        <span>6:15 PM</span>
                        <CheckCheck size={17} color="#34B7F1" />
                      </div>
                    </div>

                    {/* Bubble 2: Client */}
                    {frame >= 24 && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          backgroundColor: "#FFFFFF",
                          padding: "14px 18px",
                          borderRadius: "4px 18px 18px 18px",
                          maxWidth: "74%",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                          transform: `scale(${spring({
                            frame: frame - 24,
                            fps,
                            config: { damping: 14, stiffness: 220 },
                          })})`,
                        }}
                      >
                        <div style={{ fontSize: 22, color: "#111111" }}>
                          Thank you! Download kar li 👍
                        </div>
                        <div style={{ fontSize: 15, color: "#6B7280", marginTop: 4 }}>6:40 PM</div>
                      </div>
                    )}

                    {/* Bubble 3: Photographer asks balance */}
                    {frame >= 52 && (
                      <div
                        style={{
                          alignSelf: "flex-end",
                          backgroundColor: "#DCF8C6",
                          padding: "14px 18px",
                          borderRadius: "18px 4px 18px 18px",
                          maxWidth: "78%",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                          transform: `scale(${spring({
                            frame: frame - 52,
                            fps,
                            config: { damping: 14, stiffness: 220 },
                          })})`,
                        }}
                      >
                        <div style={{ fontSize: 22, color: "#111111" }}>
                          Balance ₹45,000 kab bhej rahe ho?
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            gap: 5,
                            marginTop: 4,
                            fontSize: 15,
                            color: "#6B7280",
                          }}
                        >
                          <span>6:42 PM</span>
                          <CheckCheck size={17} color="#34B7F1" />
                        </div>
                      </div>
                    )}

                    {/* 3 weeks later */}
                    {frame >= 85 && (
                      <div
                        style={{
                          alignSelf: "center",
                          backgroundColor: "#E5E0D8",
                          color: "#57534E",
                          fontSize: 16,
                          fontWeight: 600,
                          padding: "5px 16px",
                          borderRadius: 10,
                          marginTop: 6,
                        }}
                      >
                        3 weeks later
                      </div>
                    )}

                    {/* Bubble 4: Excuse */}
                    {frame >= 98 && (
                      <div
                        style={{
                          alignSelf: "flex-start",
                          backgroundColor: "#FFFFFF",
                          padding: "14px 18px",
                          borderRadius: "4px 18px 18px 18px",
                          maxWidth: "80%",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                          transform: `scale(${spring({
                            frame: frame - 98,
                            fps,
                            config: { damping: 14, stiffness: 220 },
                          })})`,
                        }}
                      >
                        <div style={{ fontSize: 22, color: "#111111", lineHeight: 1.3 }}>
                          Bhai thoda busy hoon... next month pakka 🙏
                        </div>
                        <div style={{ fontSize: 15, color: "#6B7280", marginTop: 4 }}>11:18 PM</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ---------- BEAT 2: 15-TILE SKELETON-TO-PHOTO CLIENT GALLERY ---------- */}
              {isGallery && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    backgroundColor: "#FAF9F6",
                    padding: "18px 22px",
                  }}
                >
                  {/* Clean Editorial Gallery Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingBottom: 16,
                      borderBottom: "1px solid #E7E5E4",
                    }}
                  >
                    <div>
                      <div
                        className="font-serif-luxury"
                        style={{ fontSize: 32, fontWeight: 600, color: "#111111" }}
                      >
                        Kavya &amp; Kabir
                      </div>
                      <div style={{ fontSize: 17, color: "#6B655E" }}>
                        Royal Palace • 4,288 Master Photos
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "7px 14px",
                        borderRadius: 999,
                        backgroundColor: "#F3E9DA",
                        color: "#6C5143",
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    >
                      <Lock size={15} />
                      <span>Preview Mode</span>
                    </div>
                  </div>

                  {/* 3x5 Masonry Grid with Staggered Skeleton -> Real Photo Load */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr",
                      gap: 10,
                      marginTop: 18,
                      flex: 1,
                    }}
                  >
                    {GALLERY_TILES.map((tileSrc, idx) => {
                      const revealFrame = 152 + Math.floor(idx / 3) * 14 + (idx % 3) * 4;
                      const loaded = frame >= revealFrame;
                      const imgOpacity = interpolate(
                        frame - revealFrame,
                        [0, 8],
                        [0, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                      );

                      return (
                        <div
                          key={idx}
                          style={{
                            borderRadius: 14,
                            overflow: "hidden",
                            backgroundColor: "#EFEAE2",
                            position: "relative",
                            height: 210,
                          }}
                        >
                          {loaded && (
                            <Img
                              src={staticFile(tileSrc)}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                opacity: imgOpacity,
                              }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ---------- BEAT 3: DARK 4K LIGHTBOX + UPI ZOOM + UNLOCK ---------- */}
              {isLightbox && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    backgroundColor: "#0D0C0B",
                    position: "relative",
                  }}
                >
                  {(() => {
                    const paid = frame >= 396;
                    const wmOpacity = interpolate(frame, [396, 414], [0.88, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const cursorX = interpolate(frame, [345, 378], [460, 365], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const cursorY = interpolate(frame, [345, 378], [980, 1138], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                    const clickScale =
                      frame >= 378 && frame <= 386
                        ? interpolate(frame, [378, 382, 386], [1, 0.94, 1])
                        : 1;

                    return (
                      <>
                        {/* Top Bar */}
                        <div
                          style={{
                            padding: "16px 26px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            color: "#FAF9F6",
                            zIndex: 10,
                          }}
                        >
                          <div style={{ fontSize: 20, fontWeight: 600 }}>Bandhan Studio</div>
                          <div
                            style={{
                              fontSize: 16,
                              fontWeight: 700,
                              padding: "6px 14px",
                              borderRadius: 999,
                              backgroundColor: paid ? "#193824" : "rgba(255,255,255,0.12)",
                              color: paid ? "#A7F3D0" : "#E5E7EB",
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            {paid ? <Unlock size={14} /> : <Lock size={14} />}
                            <span>{paid ? "4K Original • 12 MP" : "Preview Copy"}</span>
                          </div>
                        </div>

                        {/* Full-Height 4K Couple Portrait */}
                        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                          <Img
                            src={staticFile("images/couple_hero_4k.jpg")}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />

                          {/* Subtle Watermark placed cleanly in LOWER THIRD (never on faces!) */}
                          {wmOpacity > 0.01 && (
                            <div
                              style={{
                                position: "absolute",
                                bottom: 265,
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
                                  fontSize: 32,
                                  fontStyle: "italic",
                                  letterSpacing: "0.18em",
                                  color: "rgba(255,255,255,0.92)",
                                  textShadow: "0 2px 14px rgba(0,0,0,0.75)",
                                }}
                              >
                                BANDHAN STUDIO • PREVIEW
                              </div>
                            </div>
                          )}

                          {/* Clean Minimal UPI Settlement Bottom Bar */}
                          <div
                            style={{
                              position: "absolute",
                              left: 24,
                              right: 24,
                              bottom: 34,
                              backgroundColor: "#FAF9F6",
                              borderRadius: 26,
                              padding: "22px 24px",
                              boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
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
                                  <div style={{ fontSize: 17, color: "#6B655E", fontWeight: 600 }}>
                                    GPay • PhonePe • Paytm (0% Cut)
                                  </div>
                                  <div
                                    style={{
                                      fontSize: 34,
                                      fontWeight: 800,
                                      color: "#111111",
                                      marginTop: 2,
                                    }}
                                  >
                                    ₹45,000
                                  </div>
                                </div>
                                <div
                                  style={{
                                    transform: `scale(${clickScale})`,
                                    backgroundColor: "#111111",
                                    color: "#FFFFFF",
                                    padding: "16px 28px",
                                    borderRadius: 999,
                                    fontSize: 21,
                                    fontWeight: 700,
                                  }}
                                >
                                  Pay &amp; Unlock
                                </div>
                              </div>
                            ) : (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                }}
                              >
                                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                                  <div
                                    style={{
                                      width: 46,
                                      height: 46,
                                      borderRadius: 99,
                                      backgroundColor: "#111111",
                                      color: "#CFA34D",
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Check size={26} strokeWidth={3} />
                                  </div>
                                  <div>
                                    <div
                                      style={{ fontSize: 23, fontWeight: 800, color: "#111111" }}
                                    >
                                      ₹45,000 Settled Direct
                                    </div>
                                    <div style={{ fontSize: 17, color: "#6B655E" }}>
                                      0% commission • 4K downloads unlocked
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Simulated Pointer Cursor */}
                          {frame >= 345 && frame < 395 && (
                            <div
                              style={{
                                position: "absolute",
                                left: cursorX,
                                top: cursorY,
                                zIndex: 40,
                                filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.45))",
                              }}
                            >
                              <MousePointer2 size={38} fill="#FFFFFF" color="#111111" />
                            </div>
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </PhoneMockup>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================== BEAT 4: WEDD.AI-STYLE FULL-BLEED LUXURY OUTRO (444 - 585) ===================== */}
      {isOutro && (
        <AbsoluteFill
          style={{
            background: "linear-gradient(165deg, #181412 0%, #111111 65%, #241914 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 84px",
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(morphSpring, [0, 1], [0.86, 1])})`,
              opacity: interpolate(frame - 444, [0, 10], [0, 1], { extrapolateRight: "clamp" }),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Img
              src={staticFile("images/brand_logo.png")}
              style={{
                width: 190,
                height: 190,
                borderRadius: 46,
                boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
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
                marginBottom: 46,
              }}
            >
              BY STUDIO OS
            </div>

            <div
              className="font-serif-luxury"
              style={{
                fontSize: 48,
                fontWeight: 500,
                color: "#FAF9F6",
                lineHeight: 1.25,
                marginBottom: 40,
              }}
            >
              Every photo delivered.
              <br />
              Every rupee collected.
            </div>

            {/* Single Subtle Offer Pill */}
            <div
              style={{
                border: "1px solid rgba(207, 163, 77, 0.55)",
                backgroundColor: "rgba(207, 163, 77, 0.12)",
                color: "#F3E9DA",
                padding: "13px 30px",
                borderRadius: 999,
                fontSize: 25,
                fontWeight: 600,
                marginBottom: 42,
              }}
            >
              6 Months Free • ₹0 Upfront
            </div>

            {/* Clean White CTA */}
            <div
              style={{
                backgroundColor: "#FAF9F6",
                color: "#111111",
                padding: "24px 68px",
                borderRadius: 999,
                fontSize: 32,
                fontWeight: 700,
                boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
              }}
            >
              Start free
            </div>

            <div
              style={{
                marginTop: 26,
                fontSize: 24,
                color: "#AF9280",
                fontWeight: 500,
                letterSpacing: "0.04em",
              }}
            >
              instantgallery.app
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
