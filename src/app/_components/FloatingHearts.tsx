// file-conventions.md: prefix with _ to mark as non-routable private folder
// No 'use client' — this is a Server Component.
// Renders static HTML. CSS animations are purely CSS — zero client JS from this component.

/** Deterministic heart config derived from index (no Math.random = SSR-safe) */
const HEARTS = [
  { left: "3%", size: "1.4rem", delay: "0.0s", duration: "6.0s", emoji: "💕" },
  { left: "10%", size: "1.0rem", delay: "1.1s", duration: "7.3s", emoji: "💖" },
  { left: "18%", size: "1.9rem", delay: "0.5s", duration: "8.6s", emoji: "💗" },
  { left: "25%", size: "1.2rem", delay: "2.2s", duration: "6.9s", emoji: "💓" },
  { left: "33%", size: "1.6rem", delay: "3.3s", duration: "7.2s", emoji: "💝" },
  { left: "41%", size: "1.0rem", delay: "0.8s", duration: "9.1s", emoji: "🌹" },
  { left: "49%", size: "1.8rem", delay: "1.9s", duration: "6.5s", emoji: "💘" },
  { left: "57%", size: "1.1rem", delay: "4.4s", duration: "8.0s", emoji: "💞" },
  { left: "65%", size: "1.5rem", delay: "2.7s", duration: "7.7s", emoji: "🌸" },
  { left: "72%", size: "1.3rem", delay: "0.3s", duration: "6.2s", emoji: "💕" },
  { left: "80%", size: "1.7rem", delay: "5.5s", duration: "9.4s", emoji: "💖" },
  { left: "88%", size: "1.0rem", delay: "1.6s", duration: "7.0s", emoji: "💗" },
  { left: "94%", size: "2.0rem", delay: "3.8s", duration: "8.3s", emoji: "💓" },
  { left: "58%", size: "1.2rem", delay: "6.1s", duration: "6.8s", emoji: "💝" },
] as const;

export default function FloatingHearts() {
  return (
    <div className="hearts-layer" aria-hidden="true">
      {HEARTS.map((h, i) => (
        <span
          key={i}
          className="floating-heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
