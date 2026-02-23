"use client";

// file-conventions.md: in _components/ (non-routable private folder)
// rsc-boundaries.md: 'use client' only for components that truly need hooks/events
// hydration-error.md: All random/browser-dependent values are deferred to client-side effects

import { useState, useRef, useCallback, useMemo } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const NO_MESSAGES = [
  "ไม่ได้นะ! 🙅‍♀️",
  "หนีแล้วนะ~ 🏃‍♂️💨",
  "อย่ากด! 😤",
  "เจ็บมากเลย 💔",
  "กดไม่ได้หรอก 😈",
  "ทำเป็นแกล้งทำ 🙊",
  "ไม่มีทาง! 🚫",
  "อย่าลองดี! 😡",
  "โกงอยู่นะเนี่ย 😏",
  "Nope! Nope! Nope! ✋",
  "คิดใหม่ซิ~ 💭",
  "ปุ่มนี้ใช้ไม่ได้ 🔒",
  "หนีหมดแล้ว~ 🌸",
] as const;

// Yes button grows bigger with each failed No attempt (up to index 5)
const YES_STYLES: React.CSSProperties[] = [
  { fontSize: "1rem", padding: "0.75rem 2rem" },
  { fontSize: "1.2rem", padding: "0.85rem 2.4rem" },
  { fontSize: "1.5rem", padding: "1rem 2.8rem" },
  { fontSize: "1.8rem", padding: "1.1rem 3.2rem" },
  { fontSize: "2.2rem", padding: "1.2rem 3.6rem" },
  { fontSize: "2.8rem", padding: "1.4rem 4rem" },
];

const HEART_EMOJIS = [
  "💕",
  "💖",
  "💗",
  "💓",
  "💝",
  "🌹",
  "💘",
  "💞",
  "🌸",
] as const;

// ─── Celebration Screen ───────────────────────────────────────────────────────
// hydration-error.md: Confetti positions use index-based math (deterministic) instead
// of Math.random() — avoids any potential server/client mismatch.
// CelebrationScreen only renders when answered=true (client state), so it
// never SSRs; but deterministic positions are still the correct approach.

function CelebrationScreen() {
  // useMemo: positions computed once per mount, no re-render drift
  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        // Spread positions deterministically by index
        x: (i * 17 + 5) % 100,
        y: (i * 13 + 8) % 100,
        emoji: HEART_EMOJIS[i % HEART_EMOJIS.length],
        // Stagger animation delay by index
        delay: `${(i * 0.065).toFixed(2)}s`,
      })),
    [],
  );

  return (
    <>
      {/* Confetti — uses CSS animation (confetti-pop keyframe in globals.css) */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        {confetti.map((c) => (
          <span
            key={c.id}
            style={{
              position: "absolute",
              left: `${c.x}%`,
              top: `${c.y}%`,
              fontSize: "2rem",
              animation: `confetti-pop 1s ease-out ${c.delay} both`,
            }}
          >
            {c.emoji}
          </span>
        ))}
      </div>

      <div className="valentine-card celebration-screen">
        <div className="heart-big">💖</div>
        <h1 className="celebration-title">Yayyy!! 🎉</h1>
        <p style={{ fontSize: "1.4rem", marginTop: "0.8rem" }}>💌 ยินดีด้วย!</p>
        <p
          style={{
            marginTop: "1.2rem",
            fontSize: "1.1rem",
            color: "#e91e63",
            fontWeight: 700,
          }}
        >
          เราจะเป็น Valentine กัน นะ 💕
        </p>
        <div
          style={{ marginTop: "1.5rem", fontSize: "2.5rem", lineHeight: "1.6" }}
          aria-label="hearts"
        >
          💗 💝 💘 💓 💞
        </div>
      </div>
    </>
  );
}

// ─── Valentine Card (interactive part only) ───────────────────────────────────
// rsc-boundaries.md: Keep the client boundary as small as possible.

export default function ValentineCardClient() {
  const [noAttempts, setNoAttempts] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [noLabel, setNoLabel] = useState<string>("No 😢");
  // noEscaped: false = button renders inline next to Yes (looks safe)
  //            true  = button is position:fixed and teleports away
  const [noEscaped, setNoEscaped] = useState(false);
  // noPos only defined after first escape
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const labelIndexRef = useRef(0);

  /** Shared zone-picker — biased toward screen edges so it feels like fleeing */
  const pickZonePos = useCallback((btnW = 120, btnH = 48) => {
    const margin = 64;
    const maxX = window.innerWidth - btnW - margin;
    const maxY = window.innerHeight - btnH - margin;
    const zones: [number, number][][] = [
      [
        [margin, maxX * 0.3],
        [margin, maxY * 0.4],
      ],
      [
        [maxX * 0.7, maxX],
        [margin, maxY * 0.4],
      ],
      [
        [margin, maxX * 0.3],
        [maxY * 0.6, maxY],
      ],
      [
        [maxX * 0.7, maxX],
        [maxY * 0.6, maxY],
      ],
      [
        [maxX * 0.3, maxX * 0.7],
        [margin, margin + 80],
      ],
      [
        [maxX * 0.3, maxX * 0.7],
        [maxY - 80, maxY],
      ],
    ];
    const [xRange, yRange] = zones[Math.floor(Math.random() * zones.length)];
    return {
      x: xRange[0] + Math.random() * (xRange[1] - xRange[0]),
      y: yRange[0] + Math.random() * (yRange[1] - yRange[0]),
    };
  }, []);

  /** First-time escape: switch from inline → fixed and flee */
  const escapeNo = useCallback(() => {
    setNoEscaped(true);
    setNoPos(pickZonePos());
    labelIndexRef.current = (labelIndexRef.current + 1) % NO_MESSAGES.length;
    setNoLabel(NO_MESSAGES[labelIndexRef.current]);
    setNoAttempts((v) => Math.min(v + 1, YES_STYLES.length - 1));
  }, [pickZonePos]);

  /** Subsequent teleports (already escaped) */
  const teleportNo = useCallback(() => {
    const btn = noBtnRef.current;
    const bw = btn ? btn.offsetWidth + 20 : 140;
    const bh = btn ? btn.offsetHeight + 20 : 68;
    setNoPos(pickZonePos(bw, bh));
    labelIndexRef.current = (labelIndexRef.current + 1) % NO_MESSAGES.length;
    setNoLabel(NO_MESSAGES[labelIndexRef.current]);
    setNoAttempts((v) => Math.min(v + 1, YES_STYLES.length - 1));
  }, [pickZonePos]);

  if (answered) return <CelebrationScreen />;

  return (
    <>
      <div className="valentine-card animate-bounce-in">
        <div className="heart-big" aria-hidden="true">
          💌
        </div>
        <h1 className="title-text">Happy Valentine&apos;s Day!</h1>
        <p className="subtitle">มีเรื่องสำคัญอยากถาม... 🙈</p>
        <p className="question-text">
          Will you be
          <br />
          my Valentine? 💕
        </p>

        {/* Button row — No starts inline here, escapes on first interaction */}
        {/* guidelines: flex/grid over JS; nowrap keeps both buttons on same row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "nowrap" /* keep Yes + No on the same row always */,
          }}
        >
          {/* Yes — grows bigger each time No is attempted */}
          <button
            id="btn-yes"
            className="btn-yes animate-slide-up"
            style={{ ...YES_STYLES[noAttempts], flex: "0 0 auto" }}
            onClick={() => setAnswered(true)}
            aria-label="Yes, I will be your Valentine"
          >
            Yes! 💖
          </button>

          {/* No — inline until first hover/touch; then becomes fixed */}
          {!noEscaped && (
            <button
              id="btn-no"
              className="btn-no"
              style={{ flex: "0 0 auto" }}
              onMouseEnter={escapeNo}
              onTouchStart={escapeNo}
              onClick={escapeNo}
              aria-label="No button"
            >
              No 😢
            </button>
          )}
        </div>
      </div>

      {/* After first escape: fixed-positioned, teleports on each interaction */}
      {noEscaped && noPos !== null && (
        <button
          id="btn-no"
          ref={noBtnRef}
          className="btn-no"
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
            zIndex: 10,
          }}
          onMouseEnter={teleportNo}
          onTouchStart={teleportNo}
          onClick={teleportNo}
          aria-label="No button (good luck clicking this!)"
        >
          {noLabel}
        </button>
      )}
    </>
  );
}
