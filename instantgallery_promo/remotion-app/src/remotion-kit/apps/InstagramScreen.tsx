import React from "react";
import { Img, staticFile } from "remotion";

export interface InstagramScreenProps {
  mode: "profile" | "feed_ad";
  username: string;
  displayName?: string;
  bio?: string;
  postsCount?: string;
  followersCount?: string;
  followingCount?: string;
  gridImages?: string[];
  adTitle?: string;
  adPrice?: string;
  adImage?: string;
  ctaLabel?: string;
  scrollY?: number;
}

export const InstagramScreen: React.FC<InstagramScreenProps> = ({
  mode,
  username,
  displayName = "Wedding & Portrait Studio",
  bio = "Candid Weddings • Pre-Wedding • Events\nDM for bookings & packages",
  postsCount = "148",
  followersCount = "4.2K",
  followingCount = "312",
  gridImages = [],
  adTitle = "Other Studio — Wedding Package",
  adPrice = "₹15,000",
  adImage,
  ctaLabel = "Book Now",
  scrollY = 0,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFFFF",
        fontFamily: "'Inter', 'Noto Sans Devanagari', -apple-system, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Sticky Top Header */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #EFEFEF",
          padding: "8px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.02em" }}>
            {mode === "profile" ? username : "Instagram"}
          </span>
          {mode === "profile" && (
            <Img src={staticFile("icons/f7-chevron-down.svg")} style={{ width: 12, height: 12, opacity: 0.7 }} />
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={staticFile("icons/f7-plus-app.svg")} style={{ width: 18, height: 18 }} />
          <Img src={staticFile("icons/f7-heart.svg")} style={{ width: 18, height: 18 }} />
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div style={{ transform: `translateY(${-scrollY}px)` }}>
          {mode === "profile" ? (
            <div style={{ padding: "12px 14px" }}>
              {/* Avatar + Stats */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    padding: 2.5,
                    background: "linear-gradient(45deg, #F59E0B, #EC4899, #8B5CF6)",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      padding: 2,
                      overflow: "hidden",
                    }}
                  >
                    {gridImages[0] ? (
                      <Img src={gridImages[0]} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", borderRadius: "50%", backgroundColor: "#E2E8F0" }} />
                    )}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 18, textAlign: "center" }}>
                  {[
                    { label: "Posts", val: postsCount },
                    { label: "Followers", val: followersCount },
                    { label: "Following", val: followingCount },
                  ].map((s) => (
                    <div key={s.label}>
                      <div style={{ fontSize: 14.5, fontWeight: 800, color: "#0F172A" }}>{s.val}</div>
                      <div style={{ fontSize: 11, color: "#475569" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{displayName}</div>
              <div style={{ fontSize: 11.5, color: "#334155", whiteSpace: "pre-line", lineHeight: 1.35, marginTop: 2 }}>
                {bio}
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#EFEFEF",
                    borderRadius: 7,
                    padding: "6px 0",
                    textAlign: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0F172A",
                  }}
                >
                  Following
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#EFEFEF",
                    borderRadius: 7,
                    padding: "6px 0",
                    textAlign: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0F172A",
                  }}
                >
                  Message
                </div>
              </div>

              {/* 3x3 Photo Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 2,
                  marginTop: 12,
                  marginLeft: -14,
                  marginRight: -14,
                }}
              >
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      aspectRatio: "1 / 1",
                      backgroundColor: "#F1F5F9",
                      overflow: "hidden",
                    }}
                  >
                    {gridImages[idx % Math.max(1, gridImages.length)] && (
                      <Img
                        src={gridImages[idx % gridImages.length]}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* Sponsored Post Header */}
              <div style={{ padding: "8px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      backgroundColor: "#1E293B",
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    AD
                  </div>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: "#0F172A" }}>{adTitle}</div>
                    <div style={{ fontSize: 10.5, color: "#64748B", fontWeight: 500 }}>Sponsored</div>
                  </div>
                </div>
                <Img src={staticFile("icons/f7-ellipsis.svg")} style={{ width: 16, height: 16, opacity: 0.7 }} />
              </div>

              {/* Ad Media */}
              <div style={{ width: "100%", height: 270, backgroundColor: "#E2E8F0", position: "relative" }}>
                {adImage && <Img src={adImage} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                <div
                  style={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    backgroundColor: "rgba(15, 23, 42, 0.86)",
                    color: "#FFFFFF",
                    padding: "6px 10px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 800,
                  }}
                >
                  Full Wedding: {adPrice}
                </div>
              </div>

              {/* Book Now CTA Bar */}
              <div
                style={{
                  backgroundColor: "#2563EB",
                  padding: "9px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "#FFFFFF",
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>{ctaLabel}</span>
                <Img src={staticFile("icons/f7-chevron-right.svg")} style={{ width: 14, height: 14, filter: "invert(1)" }} />
              </div>

              {/* Action Icons */}
              <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: 14 }}>
                  <Img src={staticFile("icons/f7-heart.svg")} style={{ width: 20, height: 20 }} />
                  <Img src={staticFile("icons/f7-bubble-left.svg")} style={{ width: 20, height: 20 }} />
                  <Img src={staticFile("icons/f7-paperplane-fill.svg")} style={{ width: 19, height: 19 }} />
                </div>
                <Img src={staticFile("icons/f7-bookmark.svg")} style={{ width: 19, height: 19 }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom 5-Icon Tab Bar */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #EFEFEF",
          padding: "8px 20px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <Img src={staticFile("icons/f7-house-fill.svg")} style={{ width: 20, height: 20 }} />
        <Img src={staticFile("icons/f7-play-rectangle-fill.svg")} style={{ width: 20, height: 20, opacity: 0.65 }} />
        <Img src={staticFile("icons/f7-plus-app.svg")} style={{ width: 20, height: 20, opacity: 0.65 }} />
        <Img src={staticFile("icons/f7-person-crop-circle.svg")} style={{ width: 20, height: 20, opacity: 0.65 }} />
      </div>
    </div>
  );
};
