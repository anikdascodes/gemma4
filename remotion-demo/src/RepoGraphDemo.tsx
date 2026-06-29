import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Sequence,
} from "remotion";
import React from "react";

// ── Asset definitions ───────────────────────────────────────
const step1 = staticFile("/step1.png");
const step2 = staticFile("/step2.png");
const step3 = staticFile("/step3.png");
const step4 = staticFile("/step4.png");

// ── Custom HSL theme variables for video ────────────────────
const THEME = {
  bg: "#080c10",
  emerald: "#34d399",
  blue: "#63b3ed",
  amber: "#fbb324",
  fuchsia: "#d946ef",
  text: "#f8fafc",
  subtext: "#94a3b8",
};

// ══════════════════════════════════════════════════════════════
// SCENE 0: INTRO TITLE CARD (0s - 4s, Frames 0 - 120)
// ══════════════════════════════════════════════════════════════
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const logoSpring = spring({ frame, fps, config: { damping: 11 } });
  const titleSpring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const subSpring = spring({ frame: frame - 30, fps, config: { damping: 12 } });

  // Floating dots movement
  const gridMove = (frame * 0.2) % 32;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
      {/* Grid background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(circle, #1e293b 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        backgroundPosition: `${gridMove}px ${gridMove}px`,
        opacity: 0.4
      }} />

      {/* Radial spotlight */}
      <div style={{
        position: "absolute",
        width: 800,
        height: 800,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(52,211,153,0.12) 0%, transparent 70%)",
        filter: "blur(60px)",
      }} />

      {/* Logo */}
      <div style={{
        transform: `scale(${logoSpring})`,
        opacity: logoSpring,
        width: 100,
        height: 100,
        borderRadius: 24,
        background: "rgba(52,211,153,0.1)",
        border: `2px solid ${THEME.emerald}`,
        boxShadow: `0 0 30px rgba(52,211,153,0.3)`,
        display: "grid",
        placeItems: "center",
        marginBottom: 30,
      }}>
        {/* Network diagram logo representation */}
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={THEME.emerald} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="16" width="6" height="6" rx="1" />
          <rect x="2" y="16" width="6" height="6" rx="1" />
          <rect x="9" y="2" width="6" height="6" rx="1" />
          <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
          <path d="M12 12V8" />
        </svg>
      </div>

      {/* Main Title */}
      <h1 style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 72,
        fontWeight: 900,
        color: THEME.text,
        margin: 0,
        transform: `translateY(${interpolate(titleSpring, [0, 1], [30, 0])}px)`,
        opacity: titleSpring,
        letterSpacing: "-0.03em",
      }}>
        RepoGraph <span style={{ color: THEME.emerald, textShadow: `0 0 20px rgba(52,211,153,0.4)` }}>AI</span>
      </h1>

      {/* Subtitle */}
      <p style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 22,
        color: THEME.subtext,
        margin: "15px 0 0 0",
        transform: `translateY(${interpolate(subSpring, [0, 1], [20, 0])}px)`,
        opacity: subSpring,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
      }}>
        Gemma 4 Codebase Swarm Orchestrator
      </p>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// SCENE 1: PREMIUM LANDING PAGE (4s - 10s, Frames 120 - 300)
// ══════════════════════════════════════════════════════════════
const LandingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Scroll down page preview
  const scrollY = interpolate(frame, [0, durationInFrames], [0, -180]);

  // Scale entrance
  const scale = interpolate(frame, [0, 20], [1.1, 1], { extrapolateRight: "clamp" });
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, overflow: "hidden" }}>
      {/* Title Header overlay */}
      <div style={{
        position: "absolute",
        top: 40,
        left: 60,
        zIndex: 10,
        fontFamily: "'Inter', sans-serif",
        opacity: interpolate(frame, [0, 15], [0, 1]),
      }}>
        <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: THEME.emerald, fontFamily: "'JetBrains Mono', monospace", fontWeight: "bold" }}>01 / Landing</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: THEME.text, marginTop: 4 }}>Production-Grade SaaS UI</div>
      </div>

      {/* Image Container with Scroll effect */}
      <div style={{
        position: "absolute",
        top: 140,
        left: 60,
        right: 60,
        bottom: 60,
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        transform: `scale(${scale})`,
        opacity,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
      }}>
        <img
          src={step1}
          alt="Landing page"
          style={{
            width: "100%",
            transform: `translateY(${scrollY}px)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// SCENE 2: AUTONOMOUS SWARM (10s - 16s, Frames 300 - 480)
// ══════════════════════════════════════════════════════════════
const SwarmScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slow zoom in on the cards
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.08]);
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, overflow: "hidden" }}>
      {/* Title Header overlay */}
      <div style={{
        position: "absolute",
        top: 40,
        left: 60,
        zIndex: 10,
        fontFamily: "'Inter', sans-serif",
        opacity: interpolate(frame, [0, 15], [0, 1]),
      }}>
        <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: THEME.blue, fontFamily: "'JetBrains Mono', monospace", fontWeight: "bold" }}>02 / Swarm</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: THEME.text, marginTop: 4 }}>Four Specialized Gemma 4 Agents</div>
      </div>

      {/* Cards Image Container */}
      <div style={{
        position: "absolute",
        top: 140,
        left: 60,
        right: 60,
        bottom: 60,
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        opacity,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
      }}>
        <img
          src={step2}
          alt="Swarm agents"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 60%",
            transform: `scale(${scale})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// SCENE 3: AST ANALYSIS (16s - 22s, Frames 480 - 660)
// ══════════════════════════════════════════════════════════════
const AnalyzeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1, 1.05]);
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, overflow: "hidden" }}>
      {/* Title Header overlay */}
      <div style={{
        position: "absolute",
        top: 40,
        left: 60,
        zIndex: 10,
        fontFamily: "'Inter', sans-serif",
        opacity: interpolate(frame, [0, 15], [0, 1]),
      }}>
        <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: THEME.amber, fontFamily: "'JetBrains Mono', monospace", fontWeight: "bold" }}>03 / Ingestion</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: THEME.text, marginTop: 4 }}>Real-Time AST In-Flight Analysis</div>
      </div>

      {/* Image Container */}
      <div style={{
        position: "absolute",
        top: 140,
        left: 60,
        right: 60,
        bottom: 60,
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        opacity,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
      }}>
        <img
          src={step3}
          alt="Ingesting codebase"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// SCENE 4: CODEBASE CONSOLE (22s - 28s, Frames 660 - 840)
// ══════════════════════════════════════════════════════════════
const ConsoleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Scroll/Panning visual effect on dashboard
  const posX = interpolate(frame, [0, durationInFrames], [-20, 0]);
  const posY = interpolate(frame, [0, durationInFrames], [-30, 0]);
  const scale = interpolate(frame, [0, durationInFrames], [1.08, 1.02]);
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, overflow: "hidden" }}>
      {/* Title Header overlay */}
      <div style={{
        position: "absolute",
        top: 40,
        left: 60,
        zIndex: 10,
        fontFamily: "'Inter', sans-serif",
        opacity: interpolate(frame, [0, 15], [0, 1]),
      }}>
        <div style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: 2, color: THEME.fuchsia, fontFamily: "'JetBrains Mono', monospace", fontWeight: "bold" }}>04 / Console</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: THEME.text, marginTop: 4 }}>Dark Mermaid Canvas & Code Explorer</div>
      </div>

      {/* Image Container */}
      <div style={{
        position: "absolute",
        top: 140,
        left: 60,
        right: 60,
        bottom: 60,
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        opacity,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.8)",
      }}>
        <img
          src={step4}
          alt="Console Dashboard"
          style={{
            width: "110%",
            height: "110%",
            objectFit: "cover",
            transform: `translate(${posX}px, ${posY}px) scale(${scale})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// SCENE 5: OUTRO / RUN LOCALLY (28s - 32s, Frames 840 - 960)
// ══════════════════════════════════════════════════════════════
const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 11 } });
  const scriptSpring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const techSpring = spring({ frame: frame - 30, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
      {/* Radial background spot */}
      <div style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(217,70,239,0.07) 0%, transparent 70%)",
        filter: "blur(70px)",
      }} />

      {/* Headline */}
      <h2 style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 48,
        fontWeight: 900,
        color: THEME.text,
        margin: 0,
        transform: `scale(${titleSpring})`,
        opacity: titleSpring,
        letterSpacing: "-0.02em",
      }}>
        Ready to Run Locally
      </h2>

      {/* Code command */}
      <div style={{
        marginTop: 35,
        padding: "16px 28px",
        borderRadius: 12,
        background: "#0d1117",
        border: "1px solid #30363d",
        transform: `translateY(${interpolate(scriptSpring, [0, 1], [30, 0])}px)`,
        opacity: scriptSpring,
        display: "flex",
        alignItems: "center",
        gap: 12,
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
      }}>
        <span style={{ color: THEME.emerald, fontFamily: "'JetBrains Mono', monospace", fontSize: 18 }}>$</span>
        <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: "#e6edf3", letterSpacing: "0.02em" }}>
          bash start.sh
        </code>
      </div>

      {/* Hackathon logos / text */}
      <div style={{
        marginTop: 50,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 14,
        color: THEME.subtext,
        transform: `translateY(${interpolate(techSpring, [0, 1], [25, 0])}px)`,
        opacity: techSpring,
        display: "flex",
        gap: 20,
      }}>
        <span>Cerebras Cloud</span>
        <span style={{ color: "#30363d" }}>|</span>
        <span>Google DeepMind Gemma 4</span>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// MAIN COMPOSITION ROOT
// ══════════════════════════════════════════════════════════════
export const RepoGraphDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      {/* Intro Scene (0 - 120 frames / 4s) */}
      <Sequence from={0} durationInFrames={120}>
        <IntroScene />
      </Sequence>

      {/* Landing Scene (120 - 300 frames / 6s) */}
      <Sequence from={120} durationInFrames={180}>
        <LandingScene />
      </Sequence>

      {/* Swarm Scene (300 - 480 frames / 6s) */}
      <Sequence from={300} durationInFrames={180}>
        <SwarmScene />
      </Sequence>

      {/* Ingest/Analyze Scene (480 - 660 frames / 6s) */}
      <Sequence from={480} durationInFrames={180}>
        <AnalyzeScene />
      </Sequence>

      {/* Dashboard Console Scene (660 - 840 frames / 6s) */}
      <Sequence from={660} durationInFrames={180}>
        <ConsoleScene />
      </Sequence>

      {/* Outro/Terminal commands (840 - 960 frames / 4s) */}
      <Sequence from={840} durationInFrames={120}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
