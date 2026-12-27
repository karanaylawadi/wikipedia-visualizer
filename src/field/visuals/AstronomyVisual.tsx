import type { AstronomyVisualSpec, CelestialBodySpec } from "./types";

function renderBody(b: CelestialBodySpec, i: number) {
  const fills: Record<CelestialBodySpec["kind"], string> = {
    sun: "#FFAE32",
    earth: "#438BD6",
    moon: "#BCBAC1",
    mars: "#D87F5B",
    ringed: "#E8C57B",
    star: "#FFF4BF",
  };
  return (
    <g key={i}>
      {b.kind === "ringed" && (
        <ellipse
          cx={b.x}
          cy={b.y}
          rx={b.r * 1.9}
          ry={b.r * 0.45}
          fill="none"
          stroke="#D7B46A"
          strokeWidth="4"
        />
      )}
      <circle cx={b.x} cy={b.y} r={b.r} fill={fills[b.kind]} />
      {b.label && (
        <text
          x={b.x}
          y={b.y + b.r + 16}
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#FFFFFF"
        >
          {b.label}
        </text>
      )}
    </g>
  );
}

export function AstronomyVisual({
  spec,
  active,
  ariaLabel,
}: {
  spec: AstronomyVisualSpec;
  active: number;
  ariaLabel: string;
}) {
  const s = spec.states[active] ?? spec.states[0];
  if (!s) return null;

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: "#142958" }}
    >
      {[24, 92, 165, 250, 318, 392].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={18 + ((idx * 37) % 140)}
          r={(idx % 2) + 1}
          fill="#FFFFFF"
          opacity="0.55"
        />
      ))}
      {s.orbits?.map((o, i) => (
        <ellipse
          key={i}
          cx={o.cx}
          cy={o.cy}
          rx={o.rx}
          ry={o.ry}
          fill="none"
          stroke="#5B78B8"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      ))}
      {s.shadow && (
        <path
          d={s.shadow.d}
          fill="#050F29"
          opacity={s.shadow.opacity ?? 0.85}
        />
      )}
      {s.rays?.map((r, i) => (
        <line
          key={i}
          x1={r.x1}
          y1={r.y1}
          x2={r.x2}
          y2={r.y2}
          stroke={r.color ?? "#FFF4BF"}
          strokeWidth="2.5"
          strokeDasharray={r.dashed ? "5 4" : undefined}
        />
      ))}
      {s.bodies.map(renderBody)}
    </svg>
  );
}
