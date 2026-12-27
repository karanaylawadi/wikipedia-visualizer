import { ACCENT_COLORS, type ChartVisualSpec } from "./types";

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
  if (!s || s.data.length === 0) return null;

  const data = s.data.slice(0, 6);
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const baselineY = 166;
  const topY = 44;
  const plotH = baselineY - topY;
  const plotLeft = 36;
  const plotRight = 394;
  const plotW = plotRight - plotLeft;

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
        y1={baselineY}
        x2={plotRight}
        y2={baselineY}
        stroke="#C9C5BA"
        strokeWidth="1.5"
      />

      {spec.chartType === "bar" &&
        data.map((d, i) => {
          const slotW = plotW / data.length;
          const barW = Math.min(46, slotW * 0.58);
          const x = plotLeft + i * slotW + (slotW - barW) / 2;
          const barH = Math.max(4, (d.value / maxVal) * plotH);
          const y = baselineY - barH;
          const tone = ACCENT_COLORS[d.accent ?? "cobalt"].fill;
          const valLabel = d.display ?? (spec.unit ? `${d.value}${spec.unit}` : String(d.value));

          return (
            <g key={d.label + i}>
              <rect x={x} y={y} width={barW} height={barH} rx="6" fill={tone} />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#17212B"
              >
                {valLabel}
              </text>
              <text
                x={x + barW / 2}
                y={baselineY + 18}
                textAnchor="middle"
                fontSize="11"
                fill="#4A5562"
              >
                {d.label}
              </text>
            </g>
          );
        })}

      {spec.chartType === "line" && (
        <>
          <polyline
            fill="none"
            stroke="#1C3D82"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={data
              .map((d, i) => {
                const x =
                  data.length > 1
                    ? plotLeft + 24 + (i * (plotW - 48)) / (data.length - 1)
                    : 215;
                const y = baselineY - (d.value / maxVal) * plotH;
                return `${x},${y}`;
              })
              .join(" ")}
          />
          {data.map((d, i) => {
            const x =
              data.length > 1
                ? plotLeft + 24 + (i * (plotW - 48)) / (data.length - 1)
                : 215;
            const y = baselineY - (d.value / maxVal) * plotH;
            const valLabel = d.display ?? (spec.unit ? `${d.value}${spec.unit}` : String(d.value));
            return (
              <g key={d.label + i}>
                <circle
                  cx={x}
                  cy={y}
                  r="5.5"
                  fill="#FFFFFF"
                  stroke="#1C3D82"
                  strokeWidth="2.5"
                />
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#17212B"
                >
                  {valLabel}
                </text>
                <text
                  x={x}
                  y={baselineY + 18}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#4A5562"
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}
