import React from "react";

interface PhoneMockupProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  darkBezel?: boolean;
  statusLight?: boolean;
  style?: React.CSSProperties;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  width = 660,
  height = 1180,
  darkBezel = true,
  statusLight = false,
  style = {},
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 68,
        padding: 16,
        background: darkBezel
          ? "linear-gradient(145deg, #272524 0%, #111111 55%, #1c1917 100%)"
          : "linear-gradient(145deg, #E3D8CC 0%, #CEB9A9 100%)",
        boxShadow:
          "0 40px 90px rgba(17, 17, 17, 0.32), 0 0 0 2px rgba(255,255,255,0.12) inset",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {/* Screen container */}
      <div
        style={{
          flex: 1,
          borderRadius: 54,
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Status bar + Dynamic Island */}
        <div
          style={{
            height: 60,
            padding: "16px 32px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 20,
            color: statusLight ? "#FFFFFF" : "#111111",
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          <span>9:41</span>
          <div
            style={{
              width: 156,
              height: 36,
              borderRadius: 20,
              backgroundColor: "#0B0B0B",
              position: "absolute",
              left: "50%",
              top: 14,
              transform: "translateX(-50%)",
            }}
          />
          <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 18 }}>
            <span>5G</span>
            <div
              style={{
                width: 34,
                height: 17,
                borderRadius: 5,
                border: `2px solid ${statusLight ? "#fff" : "#111"}`,
                padding: 2,
                display: "flex",
              }}
            >
              <div
                style={{
                  flex: 1,
                  borderRadius: 2,
                  backgroundColor: statusLight ? "#fff" : "#111",
                }}
              />
            </div>
          </div>
        </div>
        {/* App Content */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
};
