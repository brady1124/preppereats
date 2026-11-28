// Glossy candy "orbs" used as decoration in the hero and product art.
const palette = [
  ["#ff3d7f", "#ffb3cf"],
  ["#ff8a3d", "#ffd2a8"],
  ["#b8f25b", "#ecffc4"],
  ["#6fd3ff", "#d6f4ff"],
  ["#9c7bff", "#dcd0ff"],
  ["#ffd23d", "#fff1b8"],
];

type Orb = { x: number; y: number; s: number; c: number; d: number };

export function Orbs({ items, className = "" }: { items: Orb[]; className?: string }) {
  return (
    <div className={`orbs ${className}`} aria-hidden>
      {items.map((o, i) => {
        const [a, b] = palette[o.c % palette.length];
        return (
          <span
            key={i}
            className="orb"
            style={{
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: `${o.s}px`,
              height: `${o.s}px`,
              background: `radial-gradient(circle at 32% 28%, #fff 0 6%, ${b} 18%, ${a} 62%, color-mix(in oklab, ${a} 70%, #000) 100%)`,
              animationDelay: `${o.d}s`,
            }}
          />
        );
      })}
    </div>
  );
}
