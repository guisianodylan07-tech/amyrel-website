"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState<"black" | "white">("black");
  const white = color === "white";

  const shell = white ? "#dededb" : "#151617";
  const shellDark = white ? "#b9b9b6" : "#08090a";
  const cap = white ? "#f1f1ef" : "#202122";
  const edge = white ? "#ffffff" : "#55585b";
  const led = "#f4f8ff";

  return (
    <div className="amyrel-final-layout">
      <div className="amyrel-final-stage">
        <svg
          viewBox="0 0 900 650"
          role="img"
          aria-label={`Boîtier AMYREL ${white ? "blanc" : "noir"}`}
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="amyrelCap" x1="0" y1="0" x2=".8" y2="1">
              <stop offset="0%" stopColor={white ? "#fafaf8" : "#292a2b"} />
              <stop offset="100%" stopColor={cap} />
            </linearGradient>

            <linearGradient id="amyrelSide" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={shell} />
              <stop offset="100%" stopColor={shellDark} />
            </linearGradient>

            <filter id="amyrelLedGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="amyrelGroundShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          {/* Ombre */}
          <ellipse
            cx="450"
            cy="510"
            rx="245"
            ry="35"
            fill="#000"
            opacity=".4"
            filter="url(#amyrelGroundShadow)"
          />

          {/* Corps épais : face avant et côtés */}
          <path
            d="
              M225 270
              Q225 238 259 220
              L407 143
              Q450 120 493 143
              L641 220
              Q675 238 675 270
              L675 355
              Q675 384 645 400
              L493 480
              Q450 502 407 480
              L255 400
              Q225 384 225 355 Z
            "
            fill="url(#amyrelSide)"
            stroke={edge}
            strokeWidth="2"
          />

          {/* Face avant principale */}
          <path
            d="
              M255 330
              L407 410
              Q450 432 493 410
              L645 330
              L645 400
              Q645 420 615 436
              L493 500
              Q450 520 407 500
              L285 436
              Q255 420 255 400 Z
            "
            fill="url(#amyrelSide)"
            opacity=".96"
          />

          {/* Tranche gauche */}
          <path
            d="
              M225 270
              Q225 238 259 220
              L407 143
              L407 410
              L255 330
              Q225 314 225 285 Z
            "
            fill={shellDark}
            opacity=".34"
          />

          {/* Bande LED : sous le capot, sur le pourtour */}
          <path
            d="
              M225 270
              Q225 238 259 220
              L407 143
              Q450 120 493 143
              L641 220
              Q675 238 675 270
              Q675 300 645 316
              L493 396
              Q450 418 407 396
              L255 316
              Q225 300 225 270
            "
            fill="none"
            stroke={led}
            strokeWidth="9"
            strokeLinejoin="round"
            filter="url(#amyrelLedGlow)"
            opacity=".8"
          />

          {/* Capot supérieur presque carré */}
          <path
            d="
              M225 250
              Q225 218 259 200
              L407 123
              Q450 100 493 123
              L641 200
              Q675 218 675 250
              Q675 282 641 300
              L493 377
              Q450 400 407 377
              L259 300
              Q225 282 225 250 Z
            "
            fill="url(#amyrelCap)"
            stroke={edge}
            strokeWidth="2.5"
          />

          {/* Bord inférieur lumineux du capot */}
          <path
            d="
              M225 250
              Q225 282 259 300
              L407 377
              Q450 400 493 377
              L641 300
              Q675 282 675 250
            "
            fill="none"
            stroke={led}
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#amyrelLedGlow)"
          />

          {/* Logo Λ lumineux */}
          <path
            d="M405 270 L449 190 L516 226"
            fill="none"
            stroke={led}
            strokeWidth="11"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            filter="url(#amyrelLedGlow)"
          />
          <path
            d="M405 270 L449 190 L516 226"
            fill="none"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />

          {/* Aérations latérales */}
          <g transform="rotate(-27 285 355)">
            <rect x="270" y="337" width="6" height="22" rx="3" fill="#050607" />
            <rect x="290" y="337" width="6" height="22" rx="3" fill="#050607" />
            <rect x="310" y="337" width="6" height="22" rx="3" fill="#050607" />
          </g>

          {/* Voyant frontal */}
          <rect
            x="430"
            y="445"
            width="43"
            height="8"
            rx="4"
            fill="#ffffff"
            filter="url(#amyrelLedGlow)"
          />

          {/* Port USB-C */}
          <rect
            x="418"
            y="475"
            width="68"
            height="21"
            rx="10"
            fill="#050607"
            stroke="#777b80"
            strokeWidth="2"
          />
          <rect
            x="427"
            y="481"
            width="50"
            height="8"
            rx="4"
            fill="#161819"
            stroke="#55595d"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="amyrel-final-controls">
        <p>CHOISISSEZ VOTRE FINITION</p>

        <div className="amyrel-color-buttons">
          <button
            type="button"
            onClick={() => setColor("black")}
            aria-pressed={!white}
            className={!white ? "active" : ""}
          >
            <span className="color-dot black-dot" />
            Noir
          </button>

          <button
            type="button"
            onClick={() => setColor("white")}
            aria-pressed={white}
            className={white ? "active" : ""}
          >
            <span className="color-dot white-dot" />
            Blanc
          </button>
        </div>

        <div className="amyrel-final-selection">
          <small>FINITION SÉLECTIONNÉE</small>
          <strong>{white ? "White Edition" : "Black Edition"}</strong>
          <span>
            Un objet compact, minimaliste et conçu pour accompagner votre quotidien.
          </span>
        </div>

        <small className="amyrel-concept-label">CONCEPT EN DÉVELOPPEMENT</small>
      </div>
    </div>
  );
}
