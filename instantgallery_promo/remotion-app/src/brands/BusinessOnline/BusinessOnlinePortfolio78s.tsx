import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import {
  BorderBeamCard,
  DirectorySearchScreen,
  GlassWordCaptions,
  IOSNotificationBanner,
  IPhone16Chassis,
  InstagramScreen,
  MacBookProChassis,
  NumberTicker,
  SAFE_BOTTOM,
  SafariBrowserScreen,
  WhatsAppChatScreen,
  WhatsAppStatusScreen,
} from "../../remotion-kit";
import voTimestamps from "../../../../../studio_assets/audio/voiceover/vo_timestamps.json";

export const BUSINESS_ONLINE_PORTFOLIO_78S_DURATION = 2331; // 77.71s @ 30fps

const BG_CREAM = "#FAF9F6";
const INK_PRIMARY = "#0F172A";
const INK_MUTED = "#475569";
const EMERALD = "#059669";
const CRIMSON = "#DC2626";
const INDIGO = "#4F46E5";

const TopHeadline: React.FC<{
  badge: string;
  badgeTone?: "slate" | "crimson" | "emerald" | "indigo";
  title: string;
  subtitle?: string;
  localFrame: number;
}> = ({ badge, badgeTone = "slate", title, subtitle, localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.8 },
  });
  const translateY = interpolate(enter, [0, 1], [20, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);

  const badgeColors = {
    slate: { bg: "#F1F5F9", text: "#334155", border: "#CBD5E1" },
    crimson: { bg: "#FEF2F2", text: "#B91C1C", border: "#FECACA" },
    emerald: { bg: "#ECFDF5", text: "#047857", border: "#A7F3D0" },
    indigo: { bg: "#EEF2FF", text: "#4338CA", border: "#C7D2FE" },
  }[badgeTone];

  return (
    <div
      style={{
        position: "absolute",
        top: 68,
        left: 56,
        right: 56,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
        zIndex: 20,
      }}
    >
      <div
        style={{
          backgroundColor: badgeColors.bg,
          color: badgeColors.text,
          border: `1px solid ${badgeColors.border}`,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "7px 16px",
          borderRadius: 999,
          marginBottom: 14,
        }}
      >
        {badge}
      </div>
      <div
        style={{
          fontFamily: "'Plus Jakarta Sans', 'Inter', 'Noto Sans Devanagari', sans-serif",
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: "-0.03em",
          color: INK_PRIMARY,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: "'Inter', 'Noto Sans Devanagari', sans-serif",
            fontSize: 22,
            fontWeight: 500,
            color: INK_MUTED,
            marginTop: 8,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

// Beat 01: 0 - 321 (10.70s) — WhatsApp Messy Links
const Beat01WhatsAppProblem: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="The WhatsApp Problem"
        badgeTone="crimson"
        title="Kaam Dikhao = Messy Links"
        subtitle="Insta link, purana PDF, ya third-party listing?"
        localFrame={frame}
      />
      <div style={{ position: "absolute", top: 235, left: "50%", transform: "translateX(-50%)" }}>
        <IPhone16Chassis width={510} dynamicIsland={{ mode: "idle" }}>
          <WhatsAppChatScreen
            contactName="Rohan Sharma (Client)"
            statusText={frame < 75 ? "online" : frame < 145 ? "typing..." : "online"}
            messages={[
              {
                id: "m1",
                sender: "client",
                text: "Bhaiya, apna kaam dikhao. Wedding shoot ke liye dekhna tha.",
                time: "11:42 AM",
                appearFrame: 12,
              },
              {
                id: "m2",
                sender: "me",
                text: "Sir ye mera Instagram page hai 👇",
                time: "11:43 AM",
                appearFrame: 70,
                attachment: {
                  type: "link",
                  title: "instagram.com/rahul_clicks_99",
                  subtitle: "Login to see photos & reels",
                },
              },
              {
                id: "m3",
                sender: "me",
                time: "11:43 AM",
                appearFrame: 140,
                attachment: {
                  type: "pdf",
                  title: "Wedding_Rates_2023_FINAL_v2.pdf",
                  subtitle: "42 MB • Downloading...",
                },
              },
              {
                id: "m4",
                sender: "me",
                text: "Ya is directory listing pe reviews dekh lo",
                time: "11:44 AM",
                appearFrame: 215,
              },
            ]}
          />
        </IPhone16Chassis>
      </div>
    </AbsoluteFill>
  );
};

// Beat 02: 321 - 695 (12.48s) — Instagram Profile -> Feed Ad -> Directory Search
const Beat02AlgorithmTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const gridImgs = [
    staticFile("images/couple_hero_4k.jpg"),
    staticFile("images/haldi_candid.jpg"),
    staticFile("images/sangeet_dance.jpg"),
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="The Algorithm Trap"
        badgeTone="crimson"
        title="Aapka Client Competitors Ko Mila"
        subtitle="Instagram ads & directory listings steal your lead"
        localFrame={frame}
      />
      <div style={{ position: "absolute", top: 235, left: "50%", transform: "translateX(-50%)" }}>
        <IPhone16Chassis width={510} dynamicIsland={{ mode: "idle" }}>
          <div style={{ position: "relative", flex: 1, width: "100%", height: "100%", overflow: "hidden" }}>
            <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={130}>
              <InstagramScreen
                mode="profile"
                username="rahul_clicks_99"
                gridImages={gridImgs}
                scrollY={interpolate(frame, [0, 120], [0, 90], { extrapolateRight: "clamp" })}
              />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={slide({ direction: "from-right" })}
              timing={linearTiming({ durationInFrames: 18 })}
            />
            <TransitionSeries.Sequence durationInFrames={130}>
              <InstagramScreen
                mode="feed_ad"
                username="other_studio_official"
                adTitle="Other Studio • Sponsored"
                adPrice="₹15,000"
                adImage={staticFile("images/haldi_candid.jpg")}
                ctaLabel="Book Now — 50% Off"
              />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={slide({ direction: "from-right" })}
              timing={linearTiming({ durationInFrames: 18 })}
            />
            <TransitionSeries.Sequence durationInFrames={150}>
              <DirectorySearchScreen
                query="Wedding Photographer"
                listings={[
                  {
                    id: "d1",
                    name: "ClickFast Studio",
                    rating: "4.6",
                    reviews: 128,
                    distance: "1.2 km",
                    price: "₹12,000",
                    thumb: staticFile("images/couple_hero_4k.jpg"),
                  },
                  {
                    id: "d2",
                    name: "Royal Lens Events",
                    rating: "4.5",
                    reviews: 84,
                    distance: "2.4 km",
                    price: "₹14,500",
                    thumb: staticFile("images/haldi_candid.jpg"),
                  },
                  {
                    id: "d3",
                    name: "Budget Candid Pro",
                    rating: "4.4",
                    reviews: 210,
                    distance: "3.1 km",
                    price: "₹9,999",
                    thumb: staticFile("images/sangeet_dance.jpg"),
                  },
                ]}
              />
            </TransitionSeries.Sequence>
          </TransitionSeries>
          </div>
        </IPhone16Chassis>
      </div>
    </AbsoluteFill>
  );
};

// Beat 03: 695 - 839 (4.80s) — Client Bargaining
const Beat03Bargaining: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="Lost Authority"
        badgeTone="crimson"
        title="Phir Shuru Hoti Hai Bargaining"
        subtitle="No custom website = no premium pricing power"
        localFrame={frame}
      />
      <div style={{ position: "absolute", top: 235, left: "50%", transform: "translateX(-50%)" }}>
        <IPhone16Chassis width={510} dynamicIsland={{ mode: "idle" }}>
          <WhatsAppChatScreen
            contactName="Rohan Sharma (Client)"
            statusText="online"
            messages={[
              {
                id: "b1",
                sender: "client",
                text: "Wo doosre wale toh aadhe rate mein ₹12,000 mein kar rahe hain...",
                time: "11:48 AM",
                appearFrame: 8,
              },
              {
                id: "b2",
                sender: "client",
                text: "Aap thoda kam kar lo toh final karein?",
                time: "11:49 AM",
                appearFrame: 52,
              },
            ]}
          />
        </IPhone16Chassis>
      </div>
    </AbsoluteFill>
  );
};

// Beat 04: 839 - 1265 (14.18s) — Safari Browser & Custom Domain Reveal
const Beat04CustomDomain: React.FC = () => {
  const frame = useCurrentFrame();
  const typedChars = Math.min(
    "yourname.business-online.in".length,
    Math.floor(interpolate(frame, [10, 80], [0, 27], { extrapolateRight: "clamp" }))
  );
  const currentUrl = "yourname.business-online.in".slice(0, Math.max(8, typedChars));
  const showExpanded = frame >= 150;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="The Game Changer"
        badgeTone="indigo"
        title="Apna Khud Ka Portfolio Link"
        subtitle="Na kisi app ka naam, na koi competitor"
        localFrame={frame}
      />
      <div style={{ position: "absolute", top: 235, left: "50%", transform: "translateX(-50%)" }}>
        <IPhone16Chassis
          width={510}
          dynamicIsland={
            showExpanded
              ? {
                  mode: "expanded",
                  title: "Verified Domain",
                  subtitle: "yourname.business-online.in",
                  tone: "emerald",
                  transitionFrame: 150,
                }
              : { mode: "idle" }
          }
        >
          <SafariBrowserScreen
            url={currentUrl}
            studioName="Rahul Verma Studio"
            tagline="Editorial Wedding & Portrait Photography"
            heroImage={staticFile("images/couple_hero_4k.jpg")}
            scrollY={interpolate(frame, [140, 360], [0, 120], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </IPhone16Chassis>
      </div>
    </AbsoluteFill>
  );
};

// Beat 05: 1265 - 1538 (9.10s) — Creator Roles + Advance Notification
const Beat05CreatorRoles: React.FC = () => {
  const frame = useCurrentFrame();
  const roles = [
    "Freelancer",
    "Wedding Studio",
    "Video Editor",
    "Gear Rental",
    "Album Lab",
    "MUA & Stylist",
  ];
  const roleIdx = Math.min(roles.length - 1, Math.floor(frame / 28));

  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="Built For Every Creator"
        badgeTone="emerald"
        title={roles[roleIdx]}
        subtitle="Pehle hi impression mein status upar, bargaining khatam"
        localFrame={frame}
      />
      <div style={{ position: "absolute", top: 235, left: "50%", transform: "translateX(-50%)" }}>
        <IPhone16Chassis width={510} dynamicIsland={{ mode: "idle" }}>
          <WhatsAppStatusScreen
            authorName="Rahul Verma Studio"
            timeAgo="Just now"
            imageSrc={staticFile("images/sangeet_dance.jpg")}
            viewsCount={482}
            caption="New 2026 Wedding Portfolio Live 🔗"
          />
          <IOSNotificationBanner
            appName="WhatsApp"
            title="Rohan Sharma"
            body="Sir, ₹15,000 advance bhej diya hai ✅"
            timeLabel="now"
            appearFrame={110}
          />
        </IPhone16Chassis>
      </div>
    </AbsoluteFill>
  );
};

// Beat 06-07: 1538 - 2096 (18.62s) — Market Cost Slash -> ₹0
const Beat06PriceSlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slashProgress = interpolate(frame, [140, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const revealZero = frame >= 210;
  const zeroScale = revealZero
    ? spring({ frame: frame - 210, fps, config: { damping: 14, stiffness: 180 } })
    : 0;
  const floatY = Math.sin(frame / 18) * 6;
  const features = [
    "✓ Custom Domain Included",
    "✓ Zero Commission Bookings",
    "✓ Instant WhatsApp Inquiry",
    "✓ Live in 60 Seconds",
  ];
  const featureCycle = Math.floor(Math.max(0, frame - 210) / 45);
  const featureIdx = featureCycle % features.length;
  const featureLocalFrame = Math.max(0, frame - 210) % 45;
  const featureOpacity = interpolate(featureLocalFrame, [0, 8, 37, 45], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const featureY = interpolate(featureLocalFrame, [0, 8], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="Market Reality"
        badgeTone={revealZero ? "emerald" : "crimson"}
        title={revealZero ? "Aapke Liye ₹0" : "Website Banwane Ka Kharcha?"}
        subtitle={
          revealZero
            ? "Apna custom domain & portfolio aaj hi live karo"
            : "Market mein ₹25,000 se ₹90,000 tak lagte hain"
        }
        localFrame={frame}
      />

      <div
        style={{
          position: "absolute",
          top: 520,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
        }}
      >
        {/* Market Invoice Card */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#FFFFFF",
            borderRadius: 28,
            padding: "36px 40px",
            border: "2px solid #FECACA",
            boxShadow: "0 18px 48px rgba(220, 38, 38, 0.08)",
            position: "relative",
            textAlign: "center",
            transform: `translateY(${Math.sin(frame / 14) * 8}px) rotate(${Math.sin(frame / 16) * 1.4}deg)`,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 700, color: CRIMSON, marginBottom: 8 }}>
            Agency Portfolio Website + Domain
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 64,
              fontWeight: 800,
              color: INK_PRIMARY,
            }}
          >
            ₹{Math.round(interpolate(frame, [15, 105], [25000, 90000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })).toLocaleString("en-IN")}
          </div>

          {/* Deterministic Crimson Slash */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 600 160"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <line
              x1="60"
              y1="130"
              x2={60 + 480 * slashProgress}
              y2={130 - 100 * slashProgress}
              stroke={CRIMSON}
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Agency Cost Breakdown (fills center ROI before ₹0 reveal) */}
        {!revealZero && (
          <div
            style={{
              width: "100%",
              backgroundColor: "#FFFFFF",
              backgroundImage: "linear-gradient(110deg, #FFFFFF 35%, #FEF2F2 50%, #FFFFFF 65%)",
              backgroundSize: "200% 100%",
              backgroundPosition: `${interpolate(frame % 45, [0, 45], [200, -100])}% 0%`,
              borderRadius: 24,
              padding: "24px 32px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 12px 32px rgba(15, 23, 42, 0.05)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              transform: `translateY(${Math.sin(frame / 10) * 10}px)`,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 10,
                backgroundColor: "#FEE2E2",
                borderRadius: 999,
                overflow: "hidden",
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: `${interpolate(frame, [0, 205], [8, 100], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #EF4444, #DC2626)",
                  borderRadius: 999,
                }}
              />
            </div>
            {[
              { label: "Domain & SSL Setup", price: "₹4,500/yr", start: 10 },
              { label: "Custom Mobile UI Design", price: "₹35,000", start: 45 },
              { label: "Gallery & Booking Backend", price: "₹30,500", start: 80 },
              { label: "Annual Maintenance", price: "₹20,000", start: 115 },
            ].map((item, idx) => {
              const itemOpacity = interpolate(frame, [item.start, item.start + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const itemX = interpolate(frame, [item.start, item.start + 12], [-18, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 22,
                    fontWeight: 600,
                    color: INK_PRIMARY,
                    opacity: itemOpacity,
                    transform: `translateX(${itemX}px)`,
                    paddingBottom: idx < 3 ? 10 : 0,
                    borderBottom: idx < 3 ? "1px solid #F1F5F9" : "none",
                  }}
                >
                  <span>{item.label}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: CRIMSON, fontWeight: 700 }}>
                    {item.price}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Emerald ₹0 Card */}
        {revealZero && (
          <div style={{ width: "100%", transform: `translateY(${floatY}px) scale(${zeroScale})` }}>
            <BorderBeamCard frame={frame} borderRadius={28} style={{ padding: "36px 40px", textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: EMERALD, marginBottom: 6 }}>
                BusinessOnline.in
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', 'Noto Sans Devanagari', sans-serif",
                  fontSize: 68,
                  fontWeight: 900,
                  color: INK_PRIMARY,
                }}
              >
                ₹0 Free Demo
              </div>
              <div style={{ fontSize: 21, fontWeight: 600, color: INK_MUTED, marginTop: 6 }}>
                yourstudio.business-online.in
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: "inline-block",
                  backgroundColor: "#ECFDF5",
                  color: "#047857",
                  border: "1px solid #A7F3D0",
                  borderRadius: 999,
                  padding: "8px 20px",
                  fontSize: 19,
                  fontWeight: 700,
                  opacity: featureOpacity,
                  transform: `translateY(${featureY}px)`,
                }}
              >
                {features[featureIdx]}
              </div>
            </BorderBeamCard>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Beat 08: 2096 - 2331 (7.83s) — Final CTA Lockup
const Beat08CTA: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <TopHeadline
        badge="Link In Bio"
        badgeTone="emerald"
        title="Apna Level Dikhao"
        subtitle="Free demo ka link bio mein hai"
        localFrame={frame}
      />
      <div
        style={{
          position: "absolute",
          top: 340,
          left: "50%",
          transform: "translateX(-50%)",
          width: 820,
        }}
      >
        <MacBookProChassis width={820}>
          <SafariBrowserScreen
            url="business-online.in"
            studioName="Rahul Verma Studio"
            tagline="Live Portfolio • Instant Bookings • Zero Commission"
            heroImage={staticFile("images/couple_hero_4k.jpg")}
            scrollY={interpolate(frame, [0, 235], [0, 140], { extrapolateRight: "clamp" })}
          />
        </MacBookProChassis>
      </div>
    </AbsoluteFill>
  );
};

export const BusinessOnlinePortfolio78s: React.FC = () => {
  const frame = useCurrentFrame();
  const subtleFloatY = Math.sin(frame / 14) * 14;
  const subtleFloatX = Math.cos(frame / 18) * 10;
  const subtleScale = 1 + 0.025 * Math.sin(frame / 24);

  return (
    <AbsoluteFill style={{ backgroundColor: BG_CREAM }}>
      <Audio src={staticFile("audio/bo_portfolio_vo.mp3")} volume={2.2} />
      <AbsoluteFill style={{ transform: `translate(${subtleFloatX}px, ${subtleFloatY}px) scale(${subtleScale})` }}>

      <Sequence from={0} durationInFrames={321}>
        <Beat01WhatsAppProblem />
      </Sequence>
      <Sequence from={321} durationInFrames={374}>
        <Beat02AlgorithmTrap />
      </Sequence>
      <Sequence from={695} durationInFrames={144}>
        <Beat03Bargaining />
      </Sequence>
      <Sequence from={839} durationInFrames={426}>
        <Beat04CustomDomain />
      </Sequence>
      <Sequence from={1265} durationInFrames={273}>
        <Beat05CreatorRoles />
      </Sequence>
      <Sequence from={1538} durationInFrames={558}>
        <Beat06PriceSlash />
      </Sequence>
      <Sequence from={2096} durationInFrames={235}>
        <Beat08CTA />
      </Sequence>
      </AbsoluteFill>

      {/* Universal Frosted Glass Captions strictly above SAFE_BOTTOM = 1500 */}
      <GlassWordCaptions words={voTimestamps.words} />
    </AbsoluteFill>
  );
};
