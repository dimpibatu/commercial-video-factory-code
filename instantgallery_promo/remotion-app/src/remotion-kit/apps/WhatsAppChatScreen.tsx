import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface WhatsAppMessage {
  id: string;
  sender: "client" | "me";
  text?: string;
  time: string;
  appearFrame?: number;
  attachment?: {
    type: "pdf" | "link";
    title: string;
    subtitle: string;
    badge?: string;
  };
  read?: boolean;
}

export interface WhatsAppChatScreenProps {
  contactName: string;
  contactAvatar?: string;
  statusText?: "online" | "typing..." | string;
  messages: WhatsAppMessage[];
  scrollY?: number;
}

export const WhatsAppChatScreen: React.FC<WhatsAppChatScreenProps> = ({
  contactName,
  contactAvatar,
  statusText = "online",
  messages,
  scrollY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#EFEAE2",
        fontFamily: "'Inter', 'Noto Sans Devanagari', -apple-system, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle WhatsApp Doodle Pattern Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage:
            "radial-gradient(#54656F 1px, transparent 1px), radial-gradient(#54656F 1px, #EFEAE2 1px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
          pointerEvents: "none",
        }}
      />

      {/* Sticky WhatsApp Header */}
      <div
        style={{
          backgroundColor: "#F7F5F2",
          borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <Img
            src={staticFile("icons/f7-chevron-left.svg")}
            style={{ width: 18, height: 18, opacity: 0.85 }}
          />
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              overflow: "hidden",
              backgroundColor: "#CBD5E1",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 13,
              color: "#334155",
            }}
          >
            {contactAvatar ? (
              <Img src={contactAvatar} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              contactName.slice(0, 2).toUpperCase()
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#111B21",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                lineHeight: 1.15,
              }}
            >
              {contactName}
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: statusText === "typing..." ? "#00A884" : "#667781",
                lineHeight: 1.15,
              }}
            >
              {statusText}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          <Img src={staticFile("icons/f7-phone.svg")} style={{ width: 17, height: 17, opacity: 0.78 }} />
        </div>
      </div>

      {/* Chat Messages Area */}
      <div
        style={{
          flex: 1,
          padding: "12px 12px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          transform: `translateY(${-scrollY}px)`,
          zIndex: 5,
        }}
      >
        {messages.map((msg) => {
          const appearFrame = msg.appearFrame ?? 0;
          const spr =
            appearFrame > 0
              ? spring({
                  frame: Math.max(0, frame - appearFrame),
                  fps,
                  config: { damping: 18, stiffness: 220, mass: 0.7 },
                })
              : 1;
          const opacity = appearFrame > 0 ? interpolate(spr, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }) : 1;
          const translateY = appearFrame > 0 ? interpolate(spr, [0, 1], [12, 0]) : 0;

          if (appearFrame > 0 && frame < appearFrame) return null;

          const isMe = msg.sender === "me";
          return (
            <div
              key={msg.id}
              style={{
                alignSelf: isMe ? "flex-end" : "flex-start",
                maxWidth: "82%",
                backgroundColor: isMe ? "#D9FDD3" : "#FFFFFF",
                borderRadius: isMe ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
                padding: msg.attachment ? "6px 8px 6px" : "7px 10px 6px",
                boxShadow: "0 1px 2px rgba(17, 27, 33, 0.1)",
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              {msg.attachment && (
                <div
                  style={{
                    backgroundColor: isMe ? "rgba(15, 23, 42, 0.05)" : "#F8FAFC",
                    borderRadius: 8,
                    padding: "8px 10px",
                    marginBottom: msg.text ? 6 : 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    border: "1px solid rgba(15, 23, 42, 0.06)",
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 6,
                      backgroundColor: msg.attachment.type === "pdf" ? "#EF4444" : "#3B82F6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "#FFFFFF",
                      fontSize: 10,
                      fontWeight: 800,
                    }}
                  >
                    {msg.attachment.type === "pdf" ? "PDF" : "URL"}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#111B21",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {msg.attachment.title}
                    </div>
                    <div
                      style={{
                        fontSize: 10.5,
                        color: "#667781",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {msg.attachment.subtitle}
                    </div>
                  </div>
                </div>
              )}

              {msg.text && (
                <div
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.35,
                    color: "#111B21",
                    fontWeight: 400,
                    wordBreak: "break-word",
                  }}
                >
                  {msg.text}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 4,
                  marginTop: 2,
                }}
              >
                <span style={{ fontSize: 10, color: "#667781", fontWeight: 500 }}>{msg.time}</span>
                {isMe && (
                  <Img
                    src={staticFile("icons/mdi-check-all.svg")}
                    style={{
                      width: 14,
                      height: 14,
                      filter:
                        msg.read !== false
                          ? "invert(63%) sepia(67%) saturate(925%) hue-rotate(164deg) brightness(96%) contrast(94%)"
                          : "opacity(0.45)",
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sticky Bottom Input Bar */}
      <div
        style={{
          backgroundColor: "#F7F5F2",
          padding: "8px 10px 24px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderTop: "1px solid rgba(15, 23, 42, 0.06)",
          zIndex: 10,
          flexShrink: 0,
        }}
      >
        <Img src={staticFile("icons/f7-plus.svg")} style={{ width: 20, height: 20, opacity: 0.7 }} />
        <div
          style={{
            flex: 1,
            backgroundColor: "#FFFFFF",
            borderRadius: 18,
            padding: "7px 12px",
            fontSize: 12.5,
            color: "#94A3B8",
            border: "1px solid rgba(15, 23, 42, 0.08)",
          }}
        >
          Message
        </div>
        <Img src={staticFile("icons/f7-camera.svg")} style={{ width: 19, height: 19, opacity: 0.7 }} />
        <Img src={staticFile("icons/f7-mic.svg")} style={{ width: 19, height: 19, opacity: 0.7 }} />
      </div>
    </div>
  );
};
