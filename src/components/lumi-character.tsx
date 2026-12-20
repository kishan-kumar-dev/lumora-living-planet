"use client";

import { useEffect, useRef, useState } from "react";

type LumiCharacterProps = {
  happy?: boolean;
  restored?: boolean;
  crystalCount?: number;
  className?: string;
};

export default function LumiCharacter({
  happy = false,
  restored = false,
  crystalCount = 0,
  className = "",
}: LumiCharacterProps) {
  const [blink, setBlink] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const previousCrystalCount = useRef(crystalCount);

  // Natural random blinking
  useEffect(() => {
    let blinkTimeout: number;
    let openTimeout: number;
    let cancelled = false;

    function scheduleNextBlink() {
      const randomDelay = 2300 + Math.random() * 3200;

      blinkTimeout = window.setTimeout(() => {
        if (cancelled) return;

        setBlink(true);

        openTimeout = window.setTimeout(() => {
          if (cancelled) return;

          setBlink(false);
          scheduleNextBlink();
        }, 140);
      }, randomDelay);
    }

    scheduleNextBlink();

    return () => {
      cancelled = true;
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(openTimeout);
    };
  }, []);

  // React to every newly collected crystal
  useEffect(() => {
    if (crystalCount > previousCrystalCount.current) {
      setCelebrating(true);

      const timeout = window.setTimeout(() => {
        setCelebrating(false);
      }, 1100);

      previousCrystalCount.current = crystalCount;

      return () => window.clearTimeout(timeout);
    }

    previousCrystalCount.current = crystalCount;
  }, [crystalCount]);

  return (
    <div
      className={`lumi-character ${happy ? "is-happy" : ""} ${
        restored ? "is-restored" : ""
      } ${celebrating ? "is-collecting" : ""} ${className}`}
      role="img"
      aria-label="Lumi, the magical guardian of Lumora"
    >
      <div className="lumi-glow" />

      <svg
        className="lumi-svg"
        viewBox="0 0 400 460"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lumi-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d7ffe9" />
            <stop offset="55%" stopColor="#80dcb5" />
            <stop offset="100%" stopColor="#319b83" />
          </linearGradient>

          <linearGradient id="lumi-cape" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#247d66" />
            <stop offset="100%" stopColor="#103f3a" />
          </linearGradient>

          <linearGradient id="lumi-crystal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff9bd" />
            <stop offset="50%" stopColor="#f6ca65" />
            <stop offset="100%" stopColor="#dc8b37" />
          </linearGradient>

          <radialGradient id="lumi-face">
            <stop offset="0%" stopColor="#effff4" />
            <stop offset="100%" stopColor="#b6efd2" />
          </radialGradient>

          <filter id="lumi-shadow">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="200"
          cy="410"
          rx="92"
          ry="15"
          fill="#51e8ba"
          opacity=".18"
          filter="url(#lumi-shadow)"
        />

        {/* Cape */}
        <path
          d="M112 237 Q64 275 82 362 Q106 390 143 353 L200 326 L257 353 Q294 389 318 362 Q337 275 288 237 Z"
          fill="url(#lumi-cape)"
          stroke="#5ac99f"
          strokeWidth="5"
        />

        <path
          d="M116 274 Q102 326 132 353 M284 274 Q298 326 268 353"
          fill="none"
          stroke="#d9b968"
          strokeWidth="4"
          strokeLinecap="round"
          opacity=".8"
        />

        {/* Body */}
        <path
          d="M129 235 Q105 255 112 330 Q120 385 200 388 Q280 385 288 330 Q295 255 271 235 Z"
          fill="url(#lumi-body)"
          stroke="#e3fff0"
          strokeWidth="5"
        />

        {/* Belly */}
        <ellipse
          cx="200"
          cy="322"
          rx="53"
          ry="43"
          fill="#e6fff1"
          opacity=".82"
        />

        {/* Feet */}
        <ellipse cx="160" cy="385" rx="29" ry="14" fill="#319b83" />
        <ellipse cx="240" cy="385" rx="29" ry="14" fill="#319b83" />

        {/* Head */}
        <g className="lumi-head">
          {/* Left ear */}
          <g className="lumi-ear lumi-ear-left">
            <path
              d="M112 125 Q52 47 76 151 Q86 179 133 175 Z"
              fill="#73d4a8"
              stroke="#d7ffe9"
              strokeWidth="5"
            />

            <path
              d="M91 137 Q78 95 115 155"
              fill="none"
              stroke="#e9ffe9"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>

          {/* Right ear */}
          <g className="lumi-ear lumi-ear-right">
            <path
              d="M288 125 Q348 47 324 151 Q314 179 267 175 Z"
              fill="#73d4a8"
              stroke="#d7ffe9"
              strokeWidth="5"
            />

            <path
              d="M309 137 Q322 95 285 155"
              fill="none"
              stroke="#e9ffe9"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>

          {/* Face */}
          <ellipse
            cx="200"
            cy="188"
            rx="105"
            ry="108"
            fill="url(#lumi-face)"
            stroke="#f0fff4"
            strokeWidth="6"
          />

          {/* Forehead crystal */}
          <path
            d="M200 62 L222 94 L200 126 L178 94 Z"
            fill="url(#lumi-crystal)"
            stroke="#fff3b6"
            strokeWidth="4"
          />

          <path
            d="M200 72 L200 116"
            stroke="#fff8d9"
            strokeWidth="3"
            opacity=".8"
          />

          {/* Eyes */}
          <g className={blink ? "lumi-eyes is-blinking" : "lumi-eyes"}>
            <ellipse cx="160" cy="190" rx="12" ry="19" fill="#164e43" />
            <ellipse cx="240" cy="190" rx="12" ry="19" fill="#164e43" />

            <circle cx="164" cy="183" r="5" fill="white" />
            <circle cx="244" cy="183" r="5" fill="white" />
          </g>

          {/* Cheeks */}
          <ellipse
            cx="132"
            cy="222"
            rx="17"
            ry="9"
            fill="#f59a9a"
            opacity=".5"
          />

          <ellipse
            cx="268"
            cy="222"
            rx="17"
            ry="9"
            fill="#f59a9a"
            opacity=".5"
          />

          {/* Smile */}
          <path
            d="M181 235 Q200 255 219 235"
            fill="none"
            stroke="#276b57"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Pendant */}
        <path
          d="M200 277 L216 300 L200 323 L184 300 Z"
          fill="url(#lumi-crystal)"
          stroke="#fff3b6"
          strokeWidth="3"
        />

        <circle cx="200" cy="300" r="6" fill="#fff9d4" />

        {/* Magical stars */}
        <g className="lumi-stars" fill="#f8dc87">
          <path d="M55 193 L61 209 L77 215 L61 221 L55 237 L49 221 L33 215 L49 209 Z" />
          <path d="M344 251 L349 263 L361 268 L349 273 L344 285 L339 273 L327 268 L339 263 Z" />
          <path d="M290 80 L295 93 L308 98 L295 103 L290 116 L285 103 L272 98 L285 93 Z" />
        </g>
      </svg>

      {/* Restoration celebration */}
      {restored && (
        <div className="lumi-celebration" aria-hidden="true">
          ✦ ✧ ✦
        </div>
      )}
    </div>
  );
}
