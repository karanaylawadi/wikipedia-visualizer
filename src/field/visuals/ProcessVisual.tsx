import { ACCENT_COLORS, type ProcessVisualSpec } from "./types";
import { wrapLines } from "./svgText";

export function ProcessVisual({
  spec,
  active,
  ariaLabel,
  onSelect,
}: {
  spec: ProcessVisualSpec;
  active: number;
  ariaLabel: string;
  onSelect?: (index: number) => void;
}) {
  const steps = spec.steps.slice(0, 5);
  const count = Math.max(steps.length, 1);
  const gap = 14;
  const padX = 18;
  const boxW = Math.min(104, (430 - padX * 2 - gap * (count - 1)) / count);
  const totalW = count * boxW + (count - 1) * gap;
  const startX = (430 - totalW) / 2;
  const boxY = 58;
  const boxH = 84;

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: "#FAF9F6" }}
    >
      <defs>
        <marker
          id="proc-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 1L8 5L0 9Z" fill="#4A5562" />
        </marker>
      </defs>

      {spec.layout === "cycle" && count >= 2 && (
        <path
          d={`M${startX + totalW - boxW / 2} ${boxY + boxH + 8} Q215 186 ${startX + boxW / 2} ${boxY + boxH + 8}`}
          fill="none"
          stroke="#4A5562"
          strokeWidth="2"
          strokeDasharray="4 3"
          markerEnd="url(#proc-arrow)"
        />
      )}

      {steps.map((step, i) => {
        const x = startX + i * (boxW + gap);
        const isActive = i === active;
        const tone = ACCENT_COLORS[step.accent ?? "cobalt"];
        const lines = wrapLines(step.label, 12, 2);
        const subLines = step.sublabel ? wrapLines(step.sublabel, 14, 2) : [];

        return (
          <g
            key={step.label + i}
            onClick={onSelect ? () => onSelect(i) : undefined}
            style={onSelect ? { cursor: "pointer" } : undefined}
          >
            <rect
              x={x}
              y={boxY}
              width={boxW}
              height={boxH}
              rx="10"
              fill={isActive ? tone.tint : "#FFFFFF"}
              stroke={isActive ? tone.fill : "#C9C5BA"}
              strokeWidth={isActive ? "2.2" : "1.2"}
            />
            <circle
              cx={x + boxW / 2}
              cy={boxY}
              r="11"
              fill={isActive ? tone.fill : "#F4F3EE"}
              stroke={tone.fill}
              strokeWidth="1.5"
            />
            <text
              x={x + boxW / 2}
              y={boxY + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isActive ? "#FFFFFF" : tone.fill}
            >
              {i + 1}
            </text>
            {lines.map((line, li) => (
              <text
                key={li}
                x={x + boxW / 2}
                y={boxY + 32 + li * 13}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#17212B"
              >
                {line}
              </text>
            ))}
            {subLines.map((line, li) => (
              <text
                key={li}
                x={x + boxW / 2}
                y={boxY + 62 + li * 11}
                textAnchor="middle"
                fontSize="9.5"
                fill="#4A5562"
              >
                {line}
              </text>
            ))}
            {i < count - 1 && (
              <line
                x1={x + boxW + 2}
                y1={boxY + boxH / 2}
                x2={x + boxW + gap - 3}
                y2={boxY + boxH / 2}
                stroke="#4A5562"
                strokeWidth="2"
                markerEnd="url(#proc-arrow)"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
