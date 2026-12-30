"use client";
import { useState } from "react";
import type { GuideWithVisual } from "./visuals/types";
import { VisualRenderer } from "./visuals/VisualRenderer";
import { trackEvent } from "@/lib/gtag";

export default function Diagram({ guide: g }: { guide: GuideWithVisual }) {
  const [n, set] = useState(g.defaultState ?? (g.topic === "Lunar phase" ? 1 : 0));
  const selectState = (index: number) => {
    set(index);
    trackEvent({ action: "diagram_state_changed", category: "engagement" });
  };
  const colors = [
    "#f66b45",
    "#ffaa39",
    "#ffda53",
    "#4aa88f",
    "#4086dc",
    "#6358bd",
  ];
  const sun = <circle cx="65" cy="102" r="36" fill="#ffae32" />;
  const earth = <circle cx="352" cy="102" r="32" fill="#438bd6" />;
  return (
    <figure className="diagram-card">
      {g.visual ? (
        <VisualRenderer
          spec={g.visual}
          active={n}
          ariaLabel={g.altText ? `${g.altText} ${g.notes[n] ?? ""}`.trim() : (g.notes[n] ?? g.title)}
          onSelect={g.controls.length > 1 ? selectState : undefined}
        />
      ) : (
        <svg
          viewBox="0 0 430 204"
          role="img"
          aria-label={g.notes[n]}
          style={{
            background:
              g.topic === "Sky"
                ? n
                  ? "#ffb47a"
                  : "#86cbff"
                : g.topic === "Rainbow" || g.topic === "Cloud"
                  ? "#dbeafa"
                  : "#142958",
          }}
        >
        {g.topic === "Sky" && (
          <>
            <circle cx={n ? 50 : 215} cy={n ? 141 : 46} r="27" fill="#fff4bf" />
            <path
              d={n ? "M50 141L365 177" : "M215 46L365 177"}
              stroke={n ? "#dd4826" : "white"}
              strokeWidth="6"
            />
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={
                  n
                    ? "M" + (100 + i * 47) + " " + (147 + i * 5) + "l28 -70"
                    : "M" + (240 + i * 24) + " " + (68 + i * 21) + "l-48 28"
                }
                stroke="#2361c0"
                strokeWidth="3"
                strokeDasharray="5 4"
              />
            ))}
            <path
              fill="#174967"
              d="M0 185L75 165L167 194L362 176L430 181V204H0Z"
            />
          </>
        )}
        {g.topic === "Lunar phase" && (
          <>
            <circle
              cx="215"
              cy="102"
              r="75"
              fill={n === 2 ? "#ffedbc" : "#304779"}
              stroke="#afbde6"
            />
            {(n === 1 || n === 3) && (
              <path
                d={"M215 27A75 75 0 0 " + (n === 1 ? 1 : 0) + " 215 177Z"}
                fill="#ffedbc"
              />
            )}
          </>
        )}
        {g.topic === "Tide" && (
          <>
            {[0, 1].map((i) => {
              const y = 102 + (i ? 1 : -1) * (n ? 20 : 57);
              return (
                <g key={i}>
                  <rect
                    x={i * 215}
                    width="215"
                    y={y}
                    height={204 - y}
                    fill="#268fbc"
                  />
                  <text
                    x={i * 215 + 107}
                    textAnchor="middle"
                    y="30"
                    fill="white"
                  >
                    {i ? "Low tide" : "High tide"}
                  </text>
                </g>
              );
            })}
            <path
              d="M0 102H430M215 0V204"
              stroke="white"
              strokeDasharray="4 5"
            />
          </>
        )}
        {g.topic === "Season" && (
          <>
            <circle cx="215" cy="102" r="43" fill="#ffae32" />
            <g transform={"translate(" + (n ? 345 : 85) + " 102) rotate(23.5)"}>
              <circle r="47" fill="#418fd9" />
              <path d="M0 -64V64M-47 0H47" stroke="white" strokeWidth="2" />
              <text fill="white" y="-70" textAnchor="middle">
                N
              </text>
            </g>
          </>
        )}
        {g.topic === "Solar eclipse" && (
          <>
            {sun}
            {earth}
            <path
              d={n ? "M209 87L388 102L209 117Z" : "M209 26L388 -13L209 56Z"}
              fill="#050f29"
            />
            <circle cx="209" cy={n ? 102 : 41} r="15" fill="#bcbac1" />
          </>
        )}
        {g.topic === "Lunar eclipse" && (
          <>
            {sun}
            <path
              d={n ? "M209 70L430 47V157L209 134Z" : "M209 87L430 49V155L209 117Z"}
              fill="#304779"
            />
            <path
              d={n ? "M209 70L430 84V120L209 134Z" : "M209 87L386 102L209 117Z"}
              fill="#050f29"
            />
            <circle cx="209" cy="102" r={n ? 32 : 15} fill={n ? "#438bd6" : "#bcbac1"} />
            <circle cx="352" cy="102" r={n ? 15 : 32} fill={n ? "#d87f5b" : "#438bd6"} />
            {!n && <ellipse cx="324" cy="102" rx="3.5" ry="6" fill="#050f29" />}
            <g fill="#ffffff" fontSize="18" textAnchor="middle">
              <text x="65" y="158">Sun</text>
              <text x="209" y="158">{n ? "Earth" : "Moon"}</text>
              <text x="352" y="158">{n ? "Moon" : "Earth"}</text>
              <text x="280" y="39" fontSize="17">{n ? "Earth’s shadow" : "Moon’s shadow"}</text>
            </g>
          </>
        )}
        {g.topic === "Cloud" && (
          <>
            <circle cx="215" cy="24" r="15" fill="#ffb440" />
            <text x="240" y="29" fill="#233b60" fontSize="12">Sunlight</text>
            {[170, 215, 260].map((x) => (
              <path key={x} d={`M${x} 46v23`} stroke="#bc7600" strokeWidth="3" strokeLinecap="round" />
            ))}
            <path
              d={n
                ? "M82 153Q42 146 61 111Q65 80 102 85Q116 49 161 73Q191 49 222 67Q266 48 286 80Q330 63 345 105Q388 110 370 147Q360 167 82 153Z"
                : "M82 120Q47 115 65 91Q80 71 114 82Q141 57 174 83Q201 65 236 83Q270 60 298 84Q350 73 365 101Q379 120 350 120Z"}
              fill={n ? "#7c8da6" : "#ffffff"}
              stroke="#526780"
              strokeWidth="1.5"
            />
            <path d="M129 81L103 57M300 86L330 60M84 109L48 109M350 109L386 109"
              stroke="#bc7600" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="5 4" />
            {(n ? [215] : [145, 215, 285]).map((x) => (
              <path key={x} d={`M${x} ${n ? 158 : 125}V178`} stroke={n ? "#8b9bb2" : "#bc7600"} strokeWidth="3" strokeLinecap="round" />
            ))}
            <text x="215" y="196" textAnchor="middle" fontSize="13" fill="#233b60">
              {n ? "Less light below" : "More light below"}
            </text>
          </>
        )}
        {g.topic === "Ocean" && (
          <>
            <rect x="28" y="18" width="374" height="168" rx="8" fill="#e7f4fb" />
            <text x="215" y="43" fill="#233b60" fontSize="14" textAnchor="middle">
              Light travelling through clear water
            </text>
            <rect x="126" y="57" width={n ? 238 : 110} height="90" rx="5" fill="#b3d9ee" />
            <g fill="#233b60" fontSize="13">
              <text x="43" y="85">Red</text>
              <text x="43" y="127">Blue</text>
            </g>
            <g strokeWidth="8" strokeLinecap="round">
              <path d="M90 80H126" stroke="#d44e45" />
              <path d={n ? "M126 80H205" : "M126 80H236"} stroke="#d44e45" opacity={n ? ".45" : ".87"} />
              <path d="M90 122H126" stroke="#2f71c7" />
              <path d={n ? "M126 122H364" : "M126 122H236"} stroke="#2f71c7" opacity={n ? ".75" : ".95"} />
            </g>
            <text x="215" y="170" fill="#233b60" fontSize="13" textAnchor="middle">
              {n ? "Red fades sooner than blue" : "Both colours remain visible"}
            </text>
          </>
        )}
        {g.topic === "Rainbow" && (
          <>
            {colors.map((c, i) => (
              <g key={c} fill="none" stroke={c} strokeWidth="7">
                <circle cx="215" cy="220" r={156 - i * 7} />
                {n === 1 && (
                  <circle opacity=".65" cx="215" cy="220" r={177 + i * 7} />
                )}
              </g>
            ))}
          </>
        )}
        </svg>
      )}
      <div className="switch" role="group" aria-label="Diagram state controls">
        {g.controls.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={n === i}
            onClick={() => set(i)}
          >
            {v}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite">
        {g.notes[n]} <small>Illustration · not to scale</small>
      </figcaption>
    </figure>
  );
}
