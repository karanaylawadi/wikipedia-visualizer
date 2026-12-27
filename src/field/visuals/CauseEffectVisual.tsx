import { ACCENT_COLORS, type CauseEffectVisualSpec } from "./types";
import { wrapLines } from "./svgText";

export function CauseEffectVisual({
  spec,
  active,
  ariaLabel,
}: {
  spec: CauseEffectVisualSpec;
  active: number;
  ariaLabel: string;
}) {
  const s = spec.states[active] ?? spec.states[0];
  if (!s) return null;
  const tone = ACCENT_COLORS[s.tone ?? "terracotta"];
  const causeLines = wrapLines(s.cause, 18, 2);
  const causeDetail = s.causeDetail ? wrapLines(s.causeDetail, 20, 2) : [];
  const bridgeLines = wrapLines(s.bridge, 14, 2);
  const effectLines = wrapLines(s.effect, 18, 2);
  const effectDetail = s.effectDetail ? wrapLines(s.effectDetail, 20, 2) : [];

  return (
    <svg
      viewBox="0 0 430 204"
      role="img"
      aria-label={ariaLabel}
      style={{ background: "#FAF9F6" }}
    >
      <defs>
        <marker
          id="ce-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1L8 5L0 9Z" fill={tone.fill} />
        </marker>
      </defs>

      {/* Cause box */}
      <rect x="16" y="34" width="144" height="136" rx="12" fill="#FFFFFF" stroke="#C9C5BA" strokeWidth="1.5" />
      <text x="30" y="56" fontSize="10" fontWeight="700" fill="#4A5562" letterSpacing="1">
        CAUSE
      </text>
      {causeLines.map((line, i) => (
        <text key={i} x="30" y={80 + i * 16} fontSize="13" fontWeight="700" fill="#17212B">
          {line}
        </text>
      ))}
      {causeDetail.map((line, i) => (
        <text key={i} x="30" y={122 + i * 14} fontSize="11" fill="#4A5562">
          {line}
        </text>
      ))}

      {/* Bridge / Mechanism */}
      <line x1="164" y1="102" x2="262" y2="102" stroke={tone.fill} strokeWidth="2.5" markerEnd="url(#ce-arrow)" />
      {bridgeLines.map((line, i) => (
        <text key={i} x="213" y={76 + i * 13} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={tone.fill}>
          {line}
        </text>
      ))}

      {/* Effect box */}
      <rect x="270" y="34" width="144" height="136" rx="12" fill={tone.tint} stroke={tone.fill} strokeWidth="2" />
      <text x="284" y="56" fontSize="10" fontWeight="700" fill={tone.fill} letterSpacing="1">
        EFFECT
      </text>
      {effectLines.map((line, i) => (
        <text key={i} x="284" y={80 + i * 16} fontSize="13" fontWeight="700" fill="#17212B">
          {line}
        </text>
      ))}
      {effectDetail.map((line, i) => (
        <text key={i} x="284" y={122 + i * 14} fontSize="11" fill="#17212B">
          {line}
        </text>
      ))}
    </svg>
  );
}
