import type { ComparisonVisualSpec } from "./types";
import { wrapLines } from "./svgText";

export function ComparisonVisual({
  spec,
  active,
  ariaLabel,
}: {
  spec: ComparisonVisualSpec;
  active: number;
  ariaLabel: string;
}) {
  const s = spec.states[active] ?? spec.states[0];
  if (!s) return null;

  const leftActive = s.highlight === "left" || s.highlight === "both";
  const rightActive = s.highlight === "right" || s.highlight === "both";

  const renderPanel = (
    x: number,
    title: string,
    value: string | undefined,
    points: string[],
    isHighlighted: boolean,
    accent: string,
    tint: string,
  ) => (
    <g>
      <rect
        x={x}
        y={16}
        width={186}
        height={172}
        rx="12"
        fill={isHighlighted ? tint : "#FFFFFF"}
        stroke={isHighlighted ? accent : "#C9C5BA"}
        strokeWidth={isHighlighted ? "2" : "1.2"}
      />
      <text
        x={x + 14}
        y={40}
        fontSize="13"
        fontWeight="700"
        fill={accent}
      >
        {title}
      </text>
      {value && (
        <text
          x={x + 14}
          y={64}
          fontSize="18"
          fontWeight="700"
          fill="#17212B"
        >
          {value}
        </text>
      )}
      <line
        x1={x + 14}
        y1={value ? 76 : 52}
        x2={x + 172}
        y2={value ? 76 : 52}
        stroke="#E2DFD7"
        strokeWidth="1"
      />
      {points.slice(0, 3).map((pt, idx) => {
        const lines = wrapLines(pt, 24, 2);
        const baseY = (value ? 96 : 74) + idx * 30;
        return (
          <g key={idx}>
            <circle cx={x + 18} cy={baseY - 4} r="2.5" fill={accent} />
            {lines.map((line, li) => (
              <text
                key={li}
                x={x + 27}
                y={baseY + li * 13}
                fontSize="11"
                fill="#17212B"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </g>
  );

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: "#FAF9F6" }}
    >
      {renderPanel(18, s.leftTitle, s.leftValue, s.leftPoints, leftActive, "#1C3D82", "#EEF2FA")}
      <text x="215" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4A5562">
        VS
      </text>
      {renderPanel(226, s.rightTitle, s.rightValue, s.rightPoints, rightActive, "#26604D", "#EAF2EE")}
    </svg>
  );
}
