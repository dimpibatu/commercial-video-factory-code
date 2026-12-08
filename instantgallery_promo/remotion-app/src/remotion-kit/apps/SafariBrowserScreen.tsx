import React from "react";
import { Img, staticFile } from "remotion";

export interface SafariBrowserScreenProps {
  url: string;
  studioName: string;
  tagline?: string;
  heroImage?: string;
  packages?: Array<{ name: string; price: string }>;
  scrollY?: number;
}

export const SafariBrowserScreen: React.FC<SafariBrowserScreenProps> = ({
  url,
  studioName,
  tagline = "Editorial Wedding & Portrait Photography",
  heroImage,
  packages = [
    { name: "Candid Wedding", price: "₹45,000" },
    { name: "Pre-Wedding Film", price: "₹25,000" },
  ],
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
        fontFamily: "'Plus Jakarta Sans', 'Inter', 'Noto Sans Devanagari', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* iOS Safari Top URL Bar */}
      <div
        style={{
          backgroundColor: "#F8FAFC",
          borderBottom: "1px solid #E2E8F0",
          padding: "6px 12px 8px",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            backgroundColor: "#E2E8F0",
            borderRadius: 10,
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
            <Img src={staticFile("icons/f7-lock-fill.svg")} style={{ width: 11, height: 11, opacity: 0.7 }} />
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#0F172A",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {url}
            </span>
          </div>
          <Img src={staticFile("icons/f7-arrow-clockwise.svg")} style={{ width: 12, height: 12, opacity: 0.6 }} />
        </div>
      </div>

      {/* Live Light-Mode Portfolio Website */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${-scrollY}px)` }}>
          {/* Hero */}
          <div style={{ position: "relative", height: 220, backgroundColor: "#0F172A" }}>
            {heroImage && <Img src={heroImage} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.82 }} />}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.82) 100%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 16,
              }}
            >
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#A7F3D0", textTransform: "uppercase" }}>
                Verified Portfolio
              </span>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.15, marginTop: 2 }}>
                {studioName}
              </div>
              <div style={{ fontSize: 11.5, color: "#E2E8F0", marginTop: 3 }}>{tagline}</div>
            </div>
          </div>

          {/* Packages Section */}
          <div style={{ padding: "14px 14px 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>
              Signature Packages
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  style={{
                    backgroundColor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: 10,
                    padding: "10px 12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: "#0F172A" }}>{pkg.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "#4F46E5" }}>{pkg.price}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 12,
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                borderRadius: 10,
                padding: "10px 0",
                textAlign: "center",
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              Book Consultation
            </div>
          </div>
        </div>
      </div>

      {/* Safari Bottom Toolbar */}
      <div
        style={{
          backgroundColor: "#F8FAFC",
          borderTop: "1px solid #E2E8F0",
          padding: "8px 24px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <Img src={staticFile("icons/f7-chevron-left.svg")} style={{ width: 17, height: 17, opacity: 0.75 }} />
        <Img src={staticFile("icons/f7-chevron-right.svg")} style={{ width: 17, height: 17, opacity: 0.35 }} />
        <Img src={staticFile("icons/f7-square-arrow-up.svg")} style={{ width: 17, height: 17, opacity: 0.75 }} />
        <Img src={staticFile("icons/f7-book.svg")} style={{ width: 17, height: 17, opacity: 0.75 }} />
        <Img src={staticFile("icons/f7-square-on-square.svg")} style={{ width: 17, height: 17, opacity: 0.75 }} />
      </div>
    </div>
  );
};
