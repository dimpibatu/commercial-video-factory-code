import React from "react";
import { Img, staticFile } from "remotion";

export interface DirectoryListing {
  id: string;
  name: string;
  rating: string;
  reviews: number;
  distance: string;
  price: string;
  thumb?: string;
}

export interface DirectorySearchScreenProps {
  query: string;
  listings: DirectoryListing[];
  scrollY?: number;
}

export const DirectorySearchScreen: React.FC<DirectorySearchScreenProps> = ({
  query,
  listings,
  scrollY = 0,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#F8FAFC",
        fontFamily: "'Inter', 'Noto Sans Devanagari', -apple-system, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Sticky Search Header */}
      <div
        style={{
          backgroundColor: "#FFFFFF",
          padding: "8px 12px 10px",
          borderBottom: "1px solid #E2E8F0",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            backgroundColor: "#F1F5F9",
            borderRadius: 10,
            padding: "7px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #E2E8F0",
          }}
        >
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#0F172A" }}>{query}</span>
          <span style={{ fontSize: 10.5, fontWeight: 700, color: "#2563EB" }}>Near Me</span>
        </div>

        <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
          {["Rating 4.5+", "Verified", "Lowest Price"].map((chip, idx) => (
            <div
              key={chip}
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                padding: "4px 8px",
                borderRadius: 999,
                backgroundColor: idx === 2 ? "#EFF6FF" : "#F8FAFC",
                color: idx === 2 ? "#1D4ED8" : "#475569",
                border: `1px solid ${idx === 2 ? "#BFDBFE" : "#E2E8F0"}`,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>

      {/* Listings */}
      <div style={{ flex: 1, overflow: "hidden", padding: "10px 12px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, transform: `translateY(${-scrollY}px)` }}>
          {listings.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 12,
                padding: 10,
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 6px rgba(15, 23, 42, 0.04)",
                display: "flex",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 8,
                  backgroundColor: "#E2E8F0",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {item.thumb && <Img src={item.thumb} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#0F172A",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.name}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                  <span
                    style={{
                      backgroundColor: "#16A34A",
                      color: "#FFFFFF",
                      fontSize: 10,
                      fontWeight: 800,
                      padding: "1px 5px",
                      borderRadius: 4,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    {item.rating}
                    <Img src={staticFile("icons/f7-star-fill.svg")} style={{ width: 9, height: 9, filter: "invert(1)" }} />
                  </span>
                  <span style={{ fontSize: 10.5, color: "#64748B" }}>({item.reviews}) • {item.distance}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "#0F172A" }}>{item.price}</span>
                  <div
                    style={{
                      backgroundColor: "#16A34A",
                      color: "#FFFFFF",
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: "4px 9px",
                      borderRadius: 6,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <Img src={staticFile("icons/f7-phone-fill.svg")} style={{ width: 10, height: 10, filter: "invert(1)" }} />
                    Call Now
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
