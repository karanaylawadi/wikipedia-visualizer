"use client";
import { useState } from "react";
import type { Guide } from "./guides";
export default function Diagram({ guide: g }: { guide: Guide }) {
  const [n, set] = useState(g.topic === "Lunar phase" ? 1 : 0);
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
              : g.topic === "Rainbow"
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
