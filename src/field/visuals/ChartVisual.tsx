import type { ChartVisualSpec } from "./types";
import { computeChartGeometry } from "./chartGeometry";

export function ChartVisual({
  spec,
  active,
  ariaLabel,
}: {
  spec: ChartVisualSpec;
  active: number;
  ariaLabel: string;
}) {
  const s = spec.states[active] ?? spec.states[0];
  const geo = computeChartGeometry(spec, active);
  if (!s || !geo) return null;

  const plotLeft = 36;
  const plotRight = 394;

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: "#FAF9F6" }}
    >
      {s.subtitle && (
        <text x={plotLeft} y="24" fontSize="11.5" fontWeight="700" fill="#4A5562">
          {s.subtitle}
        </text>
      )}
      <line
        x1={plotLeft}
        y1={geo.yZero}
        x2={plotRight}
        y2={geo.yZero}
        stroke="#C9C5BA"
        strokeWidth="1.5"
      />

      {spec.chartType === "bar" &&
        geo.bars.map((b, i) => (
          <g key={b.label + i}>
            <rect
              x={b.x}
              y={b.y}
              width={b.width}
              height={b.height}
              rx={b.height >= 4 ? 5 : 0}
              fill={b.fill}
            />
            <text
              x={b.x + b.width / 2}
              y={b.labelY}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#17212B"
            >
              {b.display}
            </text>
            <text
              x={b.x + b.width / 2}
              y={geo.baselineY + 22}
              textAnchor="middle"
              fontSize="11"
              fill="#4A5562"
            >
              {b.label}
            </text>
          </g>
        ))}

      {spec.chartType === "line" && (
        <>
          <polyline
            fill="none"
            stroke="#1C3D82"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={geo.points.map((p) => `${p.x},${p.y}`).join(" ")}
          />
          {geo.points.map((p, i) => (
            <g key={p.label + i}>
              <circle
                cx={p.x}
                cy={p.y}
                r="5.5"
                fill="#FFFFFF"
                stroke="#1C3D82"
                strokeWidth="2.5"
              />
              <text
                x={p.x}
                y={p.labelY}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#17212B"
              >
                {p.display}
              </text>
              <text
                x={p.x}
                y={geo.baselineY + 22}
                textAnchor="middle"
                fontSize="11"
                fill="#4A5562"
              >
                {p.label}
              </text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
