const cone = "M0 0l-6 17h3l-8 15h5l-9 16h12v7h6v-7h12L6 32h5L3 17h3Z";
export function Landscape() {
  return (
    <svg className="scene" viewBox="0 0 600 440" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#9dd4f4" />
          <stop offset="1" stopColor="#fff0c8" />
        </linearGradient>
        <clipPath id="dome">
          <path d="M18 395Q37 355 78 320C34 116 175 23 324 23C500 23 556 187 538 300L590 396Q340 441 18 395" />
        </clipPath>
        <filter id="paper">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".52"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <g clipPath="url(#dome)">
        <path fill="url(#sky)" d="M0 0H600V440H0Z" />
        <circle cx="390" cy="153" r="84" fill="#ff7035" />
        <path
          fill="#fff9e9"
          d="M0 170h114q27-30 55-21 45-55 90 0h34l27 11h-68l-9 10h-52l-22 10H0ZM374 186h57q13-16 29-10 33-45 72-9l72 19h-80l-21 9H364Z"
        />
        <path
          fill="#5899cb"
          d="M0 270L123 214L186 248L318 178L402 263L498 220L600 264V420H0Z"
        />
        <path
          fill="#255aba"
          d="M0 340L160 255L211 206L248 195L294 122L332 179L357 194L403 252L482 304L0 380"
        />
        <path
          fill="#fff9ed"
          d="M125 286L211 206L248 195L294 122L332 179L357 194L403 252L354 217L368 247L318 186L330 215L296 173L280 209L285 168L248 229L257 202L196 260L219 218Z"
        />
        <path
          fill="#163f8d"
          d="M292 154L302 210L281 265L316 228L342 279L330 232L375 278L373 248L451 302H186L250 245Z"
        />
        <path
          fill="#63b6ab"
          d="M0 277L52 251Q140 234 283 305L513 261L600 302V407H0Z"
        />
        <path fill="#ffce62" d="M0 317L228 296L457 301L587 360V410H0Z" />
        <path
          fill="#fffae9"
          d="M110 304H470L345 316L394 322L263 344L328 352L309 419H179L286 358L223 346L363 324L320 315Z"
        />
        {[0, 1].map((i) => (
          <g
            key={i}
            transform={i ? "translate(600 0) scale(-1 1)" : ""}
            fill={i ? "#096363" : "#147f78"}
          >
            <path d="M0 252Q127 266 275 349L0 430Z" />
            {Array.from({ length: 34 }, (_, j) => (
              <path
                key={j}
                d={cone}
                transform={
                  "translate(" +
                  j * 7 +
                  " " +
                  (225 + j * 3 + 8 * Math.sin(j * 5)) +
                  ") scale(" +
                  (1.55 - j * 0.032) +
                  ")"
                }
              />
            ))}
          </g>
        ))}
        <path
          fill="#0d3258"
          d="M0 308Q124 323 235 400L310 436H0ZM600 285Q532 310 416 335T268 439H600Z"
        />
        {[40, 73, 105, 151, 448, 493, 542, 568].map((x, i) => (
          <path
            key={x}
            fill="#0d3258"
            d={cone}
            transform={
              "translate(" +
              x +
              " " +
              (i === 5 ? 156 : i === 2 ? 177 : 227 + (i % 2) * 32) +
              ") scale(" +
              (i === 5 || i === 2 ? 4.3 : 3) +
              ")"
            }
          />
        ))}
        <path
          d="M0 0H600V440H0Z"
          filter="url(#paper)"
          opacity=".27"
          style={{ mixBlendMode: "multiply" }}
        />
      </g>
      <g fill="none" stroke="#142f50" strokeWidth="3" strokeLinecap="round">
        <path d="M133 111q13-5 21 6 2-14 16-16M179 81q9-2 16 5 4-10 13-10M171 129q7-1 11 3 3-6 11-6" />
      </g>
      <g transform="translate(512 79) rotate(12)" fill="#184bc0">
        <path d="M0-35L5-6L30 0L5 6L0 35L-5 6L-30 0L-5-6Z" />
        <circle cx="30" cy="-26" r="4" />
      </g>
    </svg>
  );
}
export function Print({ topic: t, category }: { topic: string; category?: string }) {
  const space =
    t === "Lunar phase" ||
    t === "Solar eclipse" ||
    t === "Lunar eclipse" ||
    category === "Space";
  return (
    <svg viewBox="0 0 320 164" aria-hidden="true">
      <rect
        width="320"
        height="164"
        fill={
          space
            ? "#243977"
            : t === "Season"
              ? "#fed893"
              : t === "Tide"
                ? "#b9e6da"
                : "#90ccff"
        }
      />
      {space ? (
        <>
          {[16, 68, 218, 295, 105, 248, 53, 275, 80].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={15 + ((i * 39) % 131)}
              r={(i % 3) + 1}
              fill="white"
            />
          ))}
          {t === "Lunar eclipse" ? (
            <>
              <circle cx="91" cy="82" r="48" fill="#ffab45" />
              <circle cx="91" cy="82" r="43" fill="#112451" />
              <circle cx="230" cy="82" r="48" fill="#d87f5b" />
              <circle cx="218" cy="62" r="13" fill="#ab5548" opacity=".55" />
              <circle cx="248" cy="99" r="9" fill="#ab5548" opacity=".55" />
              <circle cx="211" cy="105" r="5" fill="#ab5548" opacity=".55" />
            </>
          ) : (
            <>
              <circle
                cx="160"
                cy="82"
                r="62"
                fill={t === "Solar eclipse" ? "#ffab45" : "#fff3bf"}
              />
              <circle
                cx={t === "Solar eclipse" ? 152 : 130}
                cy={t === "Solar eclipse" ? 82 : 64}
                r="57"
                fill={t === "Solar eclipse" ? "#112451" : "#243977"}
              />
            </>
          )}
        </>
      ) : (
        <circle
          cx="205"
          cy="70"
          r="42"
          fill={t === "Sky" ? "#fff2ae" : "#ff6939"}
        />
      )}
      {t === "Sky" && (
        <path
          fill="white"
          d="M0 140v-39q18-26 49-18c12-47 92-50 99 9q34-19 59 25 52-17 68 23ZM219 54q7-17 28-12 19-28 41 2l32 10Z"
        />
      )}
      {t === "Cloud" && (
        <>
          <path fill="#f8fafc" d="M18 91Q3 69 29 54Q45 23 77 45Q103 14 138 44Q175 30 191 67Q214 83 187 101Z" />
          <path fill="#71849d" d="M130 126Q111 102 141 84Q157 49 192 66Q221 38 254 65Q296 53 304 87Q326 101 302 132Z" />
        </>
      )}
      {t === "Rainbow" &&
        ["#f35f41", "#feb54a", "#fff699", "#219370", "#2d5bd0"].map((c, i) => (
          <circle
            key={c}
            cx="148"
            cy="173"
            r={143 - i * 13}
            stroke={c}
            strokeWidth="14"
            fill="none"
          />
        ))}
      {t === "Season" && (
        <path fill="#cc502c" d="M0 155L104 48L212 140L278 73L330 149V166H0Z" />
      )}
      {t === "Season" && (
        <>
          <path fill="#fff9e5" d="M66 87L104 48L143 82L114 72L108 82L98 68Z" />
          <path fill="#ad4723" d="M0 138Q150 81 320 137V164H0Z" />
          <path fill="#783923" d="M0 127Q180 169 320 107V164H0Z" />
          {[22, 37, 61, 188, 200, 240, 271, 294].map((x, i) => (
            <path
              key={x}
              transform={"translate(" + x + " " + (79 + (i % 3) * 11) + ")"}
              d={cone}
              fill="#783923"
            />
          ))}
        </>
      )}
      {!space &&
        t !== "Season" &&
        ["#397f9f", "#1a577c", "#13385c"].map((c, i) => (
          <path
            key={c}
            fill={t === "Tide" ? ["#36b1ac", "#067f89", "#105876"][i] : c}
            transform={"translate(0 " + i * 21 + ")"}
            d={
              i % 2
                ? "M0 102Q80 138 151 101T320 108V180H0Z"
                : "M0 103Q80 60 151 101T320 90V180H0Z"
            }
          />
        ))}
    </svg>
  );
}
