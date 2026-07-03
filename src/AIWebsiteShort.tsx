import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Video,
  staticFile,
} from "remotion";

// ─── Shared constants ────────────────────────────────────────────────────────
const PURPLE = "#7C3AED";
const PINK = "#EC4899";
const AMBER = "#F59E0B";
const WHITE = "#fff";

const SPRING = { damping: 14, stiffness: 180 } as const;

// ─── Helpers ─────────────────────────────────────────────────────────────────

function useEntrance(startFrame = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - startFrame, fps, config: SPRING, clamp: true });
}

/** Gradient text style */
function gradientText(gradient: string): React.CSSProperties {
  return {
    background: gradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };
}

// ─── Persistent overlays ─────────────────────────────────────────────────────

function ProgressBar() {
  const frame = useCurrentFrame();
  const pct = (frame / 900) * 100;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: `${pct}%`,
        height: 4,
        background: `linear-gradient(90deg, ${PURPLE}, ${PINK}, ${AMBER})`,
        zIndex: 100,
      }}
    />
  );
}

function TopBadge() {
  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        right: 40,
        background: PURPLE,
        borderRadius: 999,
        padding: "10px 22px",
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: 22,
        color: WHITE,
        letterSpacing: 1.5,
        zIndex: 100,
      }}
    >
      AI WEBSITE
    </div>
  );
}

function Watermark() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 40,
        fontFamily: "'Syne', sans-serif",
        fontSize: 24,
        color: WHITE,
        opacity: 0.4,
        zIndex: 100,
        letterSpacing: 1,
      }}
    >
      @yourhandle
    </div>
  );
}

// ─── Background ───────────────────────────────────────────────────────────────

function Background() {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 900], [0, 40]);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${60 + shift}% ${70 + shift}% at ${50 + shift * 0.3}% ${50 - shift * 0.2}%, #2d0a6e 0%, #0a0010 70%)`,
      }}
    />
  );
}

// ─── Scene 1 — HOOK ──────────────────────────────────────────────────────────

function WordByWord({ text, startFrame }: { text: string; startFrame: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 18px", justifyContent: "center" }}>
      {words.map((word, i) => {
        const delay = i * 6;
        const progress = spring({
          frame: frame - startFrame - delay,
          fps,
          config: SPRING,
          clamp: true,
        });
        return (
          <span
            key={i}
            style={{
              opacity: progress,
              transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
              display: "inline-block",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 1.1,
              color: WHITE,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

function Scene1() {
  const s = useEntrance(0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 60px" }}>
      <div
        style={{
          transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
          opacity: s,
          textAlign: "center",
        }}
      >
        <WordByWord text="Still building websites manually?" startFrame={0} />
        <div
          style={{
            marginTop: 36,
            fontFamily: "'Syne', sans-serif",
            fontSize: 36,
            color: PINK,
            opacity: s,
            letterSpacing: 2,
          }}
        >
          There's a smarter way.
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── Scene 2 — PAIN ──────────────────────────────────────────────────────────

function StrikeItem({
  text,
  delay,
}: {
  text: string;
  delay: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: SPRING, clamp: true });
  const strikeWidth = interpolate(frame - delay - 10, [0, 20], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        opacity: progress,
        transform: `translateX(${interpolate(progress, [0, 1], [-80, 0])}px)`,
        position: "relative",
        display: "inline-block",
        fontFamily: "'Syne', sans-serif",
        fontWeight: 700,
        fontSize: 52,
        color: "#aaa",
        marginBottom: 28,
      }}
    >
      {text}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: 0,
          height: 4,
          width: `${strikeWidth}%`,
          background: PINK,
          borderRadius: 2,
        }}
      />
    </div>
  );
}

function Scene2() {
  const s = useEntrance(0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 70px" }}>
      <div style={{ opacity: s, width: "100%" }}>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 52,
            color: WHITE,
            marginBottom: 48,
            textAlign: "center",
            ...gradientText(`linear-gradient(90deg, ${PINK}, ${AMBER})`),
          }}
        >
          The old way is DEAD.
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <StrikeItem text="💸 Hiring devs ($$$)" delay={6} />
          <StrikeItem text="😵 Writing raw HTML" delay={18} />
          <StrikeItem text="😴 Boring templates" delay={30} />
          <StrikeItem text="⏰ Weeks of work" delay={42} />
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── Scene 3 — DEMO ──────────────────────────────────────────────────────────

const CLIPS = [
  "1.mp4",                  // top-left in demo grid (captions masked)
  "20260331_015153.mp4",    // top-right in demo grid
  "20260403_064200.mp4",    // bg in Scene 7
  "20260403_064344.mp4",    // bg in Scene 8
] as const;

const ME_CLIP = "2.mp4"; // recording of the creator — full-width bottom slot

function GlowVideo({
  src,
  delay,
  color,
  maskCaptions = false,
  style: extraStyle = {},
}: {
  src: string;
  delay: number;
  color: string;
  maskCaptions?: boolean;
  style?: React.CSSProperties;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: SPRING, clamp: true });
  const glow = interpolate(Math.sin(frame * 0.1 + delay), [-1, 1], [0.5, 1]);
  return (
    <div
      style={{
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        borderRadius: 16,
        overflow: "hidden",
        border: `2px solid ${color}99`,
        boxShadow: `0 0 ${30 * glow}px ${12 * glow}px ${color}55`,
        position: "relative",
        flex: 1,
        minWidth: 0,
        ...extraStyle,
      }}
    >
      <Video
        src={staticFile(src)}
        style={{ width: "100%", display: "block" }}
      />
      {/* Caption mask: dark gradient over bottom 22% where subtitles live */}
      {maskCaptions && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "22%",
            background: "linear-gradient(to bottom, transparent 0%, #000 60%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}

function Scene3() {
  const s = useEntrance(0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 40px" }}>
      <div
        style={{
          opacity: s,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 52,
            color: WHITE,
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          Watch AI build it{" "}
          <span style={gradientText(`linear-gradient(90deg, ${PURPLE}, ${PINK})`)}>live</span>
        </div>

        {/* Row 1: clip 1 (captions masked) + clip 2 */}
        <div style={{ display: "flex", gap: 16 }}>
          <GlowVideo src={CLIPS[0]} delay={0} color={PURPLE} maskCaptions />
          <GlowVideo src={CLIPS[1]} delay={8} color={PINK} />
        </div>
        {/* Row 2: creator recording — full width */}
        <GlowVideo
          src={ME_CLIP}
          delay={16}
          color={AMBER}
          style={{ flex: "none", width: "100%" }}
        />
      </div>
    </AbsoluteFill>
  );
}

// ─── Step scenes (4, 5, 6) ───────────────────────────────────────────────────

function StepScene({
  number,
  title,
  items,
  fromLeft = true,
  accentColor = PURPLE,
}: {
  number: string;
  title: string;
  items: string[];
  fromLeft?: boolean;
  accentColor?: string;
}) {
  const s = useEntrance(0);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dividerWidth = interpolate(frame, [8, 28], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideX = interpolate(s, [0, 1], [fromLeft ? -120 : 120, 0]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 60px" }}>
      {/* Ghost number */}
      <div
        style={{
          position: "absolute",
          fontSize: 400,
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          color: "transparent",
          WebkitTextStroke: `2px rgba(124,58,237,0.18)`,
          userSelect: "none",
          lineHeight: 1,
          bottom: -60,
          right: -20,
          opacity: interpolate(s, [0, 1], [0, 1]),
        }}
      >
        {number}
      </div>

      <div
        style={{
          opacity: s,
          transform: `translateX(${slideX}px)`,
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Step label */}
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 28,
            color: accentColor,
            letterSpacing: 3,
            marginBottom: 12,
          }}
        >
          STEP {number}
        </div>

        {/* Divider */}
        <div
          style={{
            width: dividerWidth,
            height: 4,
            background: `linear-gradient(90deg, ${accentColor}, ${PINK})`,
            borderRadius: 2,
            marginBottom: 28,
          }}
        />

        {/* Title */}
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 66,
            color: WHITE,
            lineHeight: 1.1,
            marginBottom: 36,
          }}
        >
          {title}
        </div>

        {/* Items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {items.map((item, i) => {
            const itemProgress = spring({
              frame: frame - 12 - i * 8,
              fps,
              config: SPRING,
              clamp: true,
            });
            return (
              <div
                key={i}
                style={{
                  opacity: itemProgress,
                  transform: `translateY(${interpolate(itemProgress, [0, 1], [20, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  padding: "18px 24px",
                  border: `1px solid rgba(255,255,255,0.08)`,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: accentColor,
                    flexShrink: 0,
                    boxShadow: `0 0 12px 4px ${accentColor}88`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: 38,
                    color: WHITE,
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── Scene 7 — RESULT ────────────────────────────────────────────────────────

function Scene7() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useEntrance(0);

  const orbScale = spring({ frame, fps, config: { damping: 10, stiffness: 120 }, clamp: true });
  const textScale = spring({ frame: frame - 6, fps, config: SPRING, clamp: true });
  const rocketBounce = interpolate(Math.sin(frame * 0.2), [-1, 1], [-8, 8]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 60px" }}>
      {/* Clip 3 dimmed background */}
      <AbsoluteFill style={{ opacity: 0.18 }}>
        <Video src={staticFile(CLIPS[2])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      {/* Dark overlay on top of video */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />

      {/* Glowing orb */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(124,58,237,0.4) 0%, rgba(236,72,153,0.15) 50%, transparent 70%)`,
          transform: `scale(${orbScale})`,
          zIndex: 0,
        }}
      />

      <div
        style={{
          opacity: s,
          transform: `scale(${textScale})`,
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: 120,
            marginBottom: 16,
            transform: `translateY(${rocketBounce}px)`,
            display: "block",
          }}
        >
          🚀
        </div>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 80,
            color: WHITE,
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Your site is{" "}
          <span style={gradientText(`linear-gradient(90deg, ${PURPLE}, ${PINK}, ${AMBER})`)}>
            LIVE
          </span>
        </div>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: 38,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 48,
          }}
        >
          In under 10 minutes. For free.
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          {["✅ No code", "✅ No designer", "✅ No wait"].map((tag, i) => {
            const tagP = spring({
              frame: frame - 20 - i * 8,
              fps,
              config: SPRING,
              clamp: true,
            });
            return (
              <div
                key={i}
                style={{
                  opacity: tagP,
                  transform: `scale(${tagP})`,
                  background: "rgba(124,58,237,0.25)",
                  border: `1px solid ${PURPLE}88`,
                  borderRadius: 999,
                  padding: "14px 28px",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 32,
                  color: WHITE,
                }}
              >
                {tag}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── Scene 8 — CTA ───────────────────────────────────────────────────────────

function Scene8() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useEntrance(0);

  // Pulsing ring
  const pulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.85, 1.08]);

  const followProgress = spring({ frame: frame - 10, fps, config: SPRING, clamp: true });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 60px" }}>
      {/* Clip 4 dimmed background */}
      <AbsoluteFill style={{ opacity: 0.15 }}>
        <Video src={staticFile(CLIPS[3])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.6)" }} />

      {/* Pulsing ring backdrop */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: `3px solid rgba(124,58,237,0.3)`,
          transform: `scale(${pulse})`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          border: `2px solid rgba(236,72,153,0.25)`,
          transform: `scale(${1.15 - (pulse - 0.85)})`,
          opacity: 0.5,
        }}
      />

      <div
        style={{
          opacity: s,
          transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 56,
            color: "rgba(255,255,255,0.7)",
            marginBottom: 20,
            letterSpacing: 1,
          }}
        >
          Want more AI tips?
        </div>

        <div
          style={{
            opacity: followProgress,
            transform: `scale(${followProgress})`,
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.05,
            marginBottom: 48,
            ...gradientText(`linear-gradient(135deg, ${PURPLE}, ${PINK}, ${AMBER})`),
          }}
        >
          Follow for
          <br />
          more AI tips
        </div>

        {/* CTA button */}
        <div
          style={{
            display: "inline-block",
            background: `linear-gradient(135deg, ${PURPLE}, ${PINK})`,
            borderRadius: 999,
            padding: "28px 72px",
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 46,
            color: WHITE,
            transform: `scale(${pulse})`,
            boxShadow: `0 0 60px 20px rgba(124,58,237,0.4)`,
          }}
        >
          👆 Follow Now
        </div>

        <div
          style={{
            marginTop: 36,
            fontFamily: "'Syne', sans-serif",
            fontSize: 30,
            color: "rgba(255,255,255,0.5)",
            letterSpacing: 2,
          }}
        >
          New AI tutorial every week
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ─── Main composition ─────────────────────────────────────────────────────────

export const AIWebsiteShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {/* Google Font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');`}</style>

      <Background />

      {/* Scene 1: HOOK */}
      <Sequence from={0} durationInFrames={90}>
        <Scene1 />
      </Sequence>

      {/* Scene 2: PAIN */}
      <Sequence from={90} durationInFrames={90}>
        <Scene2 />
      </Sequence>

      {/* Scene 3: DEMO */}
      <Sequence from={180} durationInFrames={150}>
        <Scene3 />
      </Sequence>

      {/* Scene 4: STEP 1 */}
      <Sequence from={330} durationInFrames={150}>
        <StepScene
          number="1"
          title="Choose your AI tool"
          items={["Framer AI", "Webflow AI", "Durable"]}
          fromLeft={true}
          accentColor={PURPLE}
        />
      </Sequence>

      {/* Scene 5: STEP 2 */}
      <Sequence from={480} durationInFrames={120}>
        <StepScene
          number="2"
          title="Describe your brand"
          items={["One sentence prompt", "Your style + niche", "Target audience"]}
          fromLeft={false}
          accentColor={PINK}
        />
      </Sequence>

      {/* Scene 6: STEP 3 */}
      <Sequence from={600} durationInFrames={120}>
        <StepScene
          number="3"
          title="Customize & publish"
          items={["Pick colors & fonts", "Add your content", "Hit publish 🎉"]}
          fromLeft={true}
          accentColor={AMBER}
        />
      </Sequence>

      {/* Scene 7: RESULT */}
      <Sequence from={720} durationInFrames={120}>
        <Scene7 />
      </Sequence>

      {/* Scene 8: CTA */}
      <Sequence from={840} durationInFrames={60}>
        <Scene8 />
      </Sequence>

      {/* Persistent overlays */}
      <ProgressBar />
      <TopBadge />
      <Watermark />
    </AbsoluteFill>
  );
};
