import { ACCENT_COLORS, type TimelineVisualSpec } from "./types";
import { wrapLines } from "./svgText";

export function TimelineVisual({
  spec,
  active,
  ariaLabel,
  onSelect,
}: {
  spec: TimelineVisualSpec;
  active: number;
  ariaLabel: string;
  onSelect?: (index: number) => void;
}) {
  const events = spec.events.slice(0, 6);
  const count = Math.max(events.length, 1);
  const startX = 48;
  const endX = 382;
  const stepX = count > 1 ? (endX - startX) / (count - 1) : 0;
  const trackY = 104;
  const bg = spec.background === "surface" ? "#F4F3EE" : "#FAF9F6";

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: bg }}
    >
      <line
        x1={startX}
        y1={trackY}
        x2={endX}
        y2={trackY}
        stroke="#C9C5BA"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {events.map((ev, i) => {
        const cx = count > 1 ? startX + i * stepX : 215;
        const isActive = i === active;
        const tone = ACCENT_COLORS[ev.accent ?? "cobalt"];
        const above = i % 2 === 0;
        const titleLines = wrapLines(ev.title, 15, 2);
        const dateY = above ? trackY - 22 : trackY + 28;
        const titleBaseY = above ? trackY - 52 : trackY + 46;

        return (
          <g
            key={ev.date + ev.title}
            onClick={onSelect ? () => onSelect(i) : undefined}
            style={onSelect ? { cursor: "pointer" } : undefined}
          >
            <line
              x1={cx}
              y1={trackY}
              x2={cx}
              y2={above ? trackY - 14 : trackY + 14}
              stroke={isActive ? tone.fill : "#C9C5BA"}
              strokeWidth="2"
            />
            <circle
              cx={cx}
              cy={trackY}
              r={isActive ? 9 : 6}
              fill={isActive ? tone.fill : "#FFFFFF"}
              stroke={tone.fill}
              strokeWidth="2.5"
            />
            <text
              x={cx}
              y={dateY}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isActive ? tone.fill : "#4A5562"}
            >
              {ev.date}
            </text>
            {titleLines.map((line, li) => (
              <text
                key={li}
                x={cx}
                y={titleBaseY + li * 12}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight={isActive ? "700" : "400"}
                fill="#17212B"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
