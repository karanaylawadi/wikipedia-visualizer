import type { AccentTone, ChartVisualSpec } from "./types";

const ACCENT_FILLS: Record<AccentTone, string> = {
  cobalt: "#1C3D82",
  sage: "#26604D",
  terracotta: "#A8411B",
};

export interface ChartGeometry {
  minVal: number;
  maxVal: number;
  yZero: number;
  topY: number;
  baselineY: number;
  bars: Array<{
    label: string;
    value: number;
    display: string;
    x: number;
    y: number;
    width: number;
    height: number;
    labelY: number;
    fill: string;
  }>;
  points: Array<{
    label: string;
    value: number;
    display: string;
    x: number;
    y: number;
    labelY: number;
  }>;
}

export function computeChartGeometry(
  spec: ChartVisualSpec,
  active: number,
): ChartGeometry | null {
  const s = spec.states[active] ?? spec.states[0];
  if (!s || s.data.length === 0) return null;

  const data = s.data.slice(0, 6);
  const topY = 48;
  const baselineY = 166;
  const plotH = baselineY - topY;
  const plotLeft = 36;
  const plotRight = 394;
  const plotW = plotRight - plotLeft;

  const scalePool =
    spec.scaleMode === "per-state"
      ? data
      : spec.states.flatMap((st) => st.data.slice(0, 6));

  const finiteValues = scalePool
    .map((d) => d.value)
    .filter((v) => Number.isFinite(v));

  const minVal = Math.min(0, ...finiteValues);
  let maxVal = Math.max(0, ...finiteValues);
  if (minVal === maxVal) {
    maxVal = minVal + 1;
  }
  const span = maxVal - minVal;
  const yZero = baselineY - ((0 - minVal) / span) * plotH;

  const slotW = plotW / data.length;
  const barW = Math.min(46, slotW * 0.58);

  const bars = data.map((d, i) => {
    const val = Number.isFinite(d.value) ? d.value : 0;
    const x = plotLeft + i * slotW + (slotW - barW) / 2;
    const rawHeight = (Math.abs(val) / span) * plotH;
    const height = val === 0 ? 0 : rawHeight;
    const y = val >= 0 ? yZero - height : yZero;
    const labelY = val >= 0 ? y - 6 : Math.min(baselineY + 11, y + height + 12);
    const display =
      d.display ?? (spec.unit ? `${val}${spec.unit}` : String(val));
    const fill = ACCENT_FILLS[d.accent ?? "cobalt"];
    return { label: d.label, value: val, display, x, y, width: barW, height, labelY, fill };
  });

  const points = data.map((d, i) => {
    const val = Number.isFinite(d.value) ? d.value : 0;
    const x =
      data.length > 1
        ? plotLeft + 24 + (i * (plotW - 48)) / (data.length - 1)
        : 215;
    const y = yZero - (val / span) * plotH;
    const labelY = val >= 0 ? Math.max(topY - 6, y - 10) : Math.min(baselineY + 12, y + 14);
    const display =
      d.display ?? (spec.unit ? `${val}${spec.unit}` : String(val));
    return { label: d.label, value: val, display, x, y, labelY };
  });

  return { minVal, maxVal, yZero, topY, baselineY, bars, points };
}
