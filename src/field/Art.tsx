import { guideCovers } from "./guideCovers";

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
export function Print({
  slug,
  cover: override,
}: {
  slug: string;
  cover?: { bg: string; body: string };
}) {
  const cover = override ?? guideCovers[slug];
  // Fail closed during static generation: every new guide needs original art.
  if (!cover) throw new Error(`Missing cover illustration for ${slug}`);
  return (
    <svg viewBox="0 0 320 164" aria-hidden="true" data-guide-cover={slug}>
      <rect width="320" height="164" fill={cover.bg} />
      {/* Content is committed, original SVG markup only, never user input. */}
      <g dangerouslySetInnerHTML={{ __html: cover.body }} />
    </svg>
  );
}
