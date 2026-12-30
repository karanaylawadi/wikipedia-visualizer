import type { DiagramShapeSpec, LabelledDiagramVisualSpec } from "./types";

function renderShape(s: DiagramShapeSpec, i: number) {
  if (s.type === "circle") {
    return (
      <circle
        key={i}
        cx={s.cx ?? 0}
        cy={s.cy ?? 0}
        r={s.r ?? 10}
        fill={s.fill ?? "#E2DFD7"}
        stroke={s.stroke}
        strokeWidth={s.strokeWidth}
      />
    );
  }
  if (s.type === "rect") {
    return (
      <rect
        key={i}
        x={s.x ?? 0}
        y={s.y ?? 0}
        width={s.width ?? 40}
        height={s.height ?? 20}
        rx={s.rx ?? 0}
        fill={s.fill ?? "#E2DFD7"}
        stroke={s.stroke}
        strokeWidth={s.strokeWidth}
      />
    );
  }
  return (
    <path
      key={i}
      d={s.d ?? ""}
      fill={s.fill ?? "none"}
      stroke={s.stroke}
      strokeWidth={s.strokeWidth}
    />
  );
}

export function LabelledDiagramVisual({
  spec,
  active,
  ariaLabel,
  onSelect,
}: {
  spec: LabelledDiagramVisualSpec;
  active: number;
  ariaLabel: string;
  onSelect?: (index: number) => void;
}) {
  const bg =
    spec.background === "dark"
      ? "#142958"
      : spec.background === "sky"
        ? "#DBEAFA"
        : "#FAF9F6";
  const labelInk = spec.background === "dark" ? "#FFFFFF" : "#17212B";
  const activeInk = spec.background === "dark" ? "#F4B860" : "#A8411B";
  const idleLine = spec.background === "dark" ? "#9BB4E8" : "#4A5562";

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: bg }}
    >
      {spec.shapes.map(renderShape)}

      {spec.callouts.map((c, i) => {
        const isActive = i === active;
        const pinFill = isActive ? activeInk : "#1C3D82";
        const lineEndY = c.y < c.labelY - 12 ? c.labelY - 16 : c.labelY;
        return (
          <g
            key={c.label + i}
            onClick={onSelect ? () => onSelect(i) : undefined}
            style={onSelect ? { cursor: "pointer" } : undefined}
          >
            <line
              x1={c.x}
              y1={c.y}
              x2={c.labelX}
              y2={lineEndY}
              stroke={isActive ? activeInk : idleLine}
              strokeWidth={isActive ? "2" : "1.2"}
              strokeDasharray={isActive ? undefined : "3 3"}
            />
            <circle
              cx={c.x}
              cy={c.y}
              r={isActive ? 7 : 5}
              fill={pinFill}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text
              x={c.labelX}
              y={c.labelY - 5}
              textAnchor={c.anchor ?? "middle"}
              fontSize="11.5"
              fontWeight={isActive ? "700" : "400"}
              fill={isActive ? activeInk : labelInk}
            >
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
