import type { GeographyVisualSpec } from "./types";

export function GeographyVisual({
  spec,
  active,
  ariaLabel,
}: {
  spec: GeographyVisualSpec;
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
      style={{ background: s.sky ?? "#DBEAFA" }}
    >
      <defs>
        <marker
          id="geo-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1L8 5L0 9Z" fill="#17212B" />
        </marker>
      </defs>

      {s.layers.map((layer, i) => (
        <g key={i}>
          <rect
            x="0"
            y={layer.y}
            width="430"
            height={layer.height}
            fill={layer.color}
          />
          <text
            x="16"
            y={layer.y + Math.min(20, layer.height / 2 + 4)}
            fontSize="12"
            fontWeight="700"
            fill={layer.textColor ?? "#FFFFFF"}
          >
            {layer.label}
          </text>
        </g>
      ))}

      {s.arrows?.map((a, i) => (
        <g key={i}>
          <path
            d={a.d}
            fill="none"
            stroke={a.color ?? "#17212B"}
            strokeWidth="2.5"
            strokeLinecap="round"
            markerEnd="url(#geo-arrow)"
          />
        </g>
      ))}

      {s.markers?.map((m, i) => {
        const pillW = Math.max(64, m.label.length * 6.8 + 14);
        return (
          <g key={i}>
            <circle
              cx={m.x}
              cy={m.y}
              r="5"
              fill="#A8411B"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <rect
              x={m.x - pillW / 2}
              y={m.y - 26}
              width={pillW}
              height="18"
              rx="9"
              fill="#FFFFFF"
              opacity="0.94"
            />
            <text
              x={m.x}
              y={m.y - 13}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#17212B"
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
