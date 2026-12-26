"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState<"black" | "white">("black");
  const white = color === "white";

  const body = white ? "#e5e4e1" : "#171819";
  const side = white ? "#bdbcb9" : "#080909";
  const top = white ? "#f5f4f1" : "#222425";
  const border = white ? "#ffffff" : "#515456";

  return (
    <div className="amyrel-final-layout">
      <div className="amyrel-final-stage">
        <svg
          viewBox="0 0 900 650"
          role="img"
          aria-label="Boîtier AMYREL"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="amyrelTop" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor={top} />
              <stop offset="1" stopColor={body} />
            </linearGradient>
            <linearGradient id="amyrelBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={body} />
              <stop offset="1" stopColor={side} />
            </linearGradient>
            <filter id="amyrelGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="amyrelShadow">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          <ellipse cx="450" cy="500" rx="245" ry="38"
            fill="#000" opacity=".35" filter="url(#amyrelShadow)" />

          {/* Corps compact et épais */}
          <path
            d="M225 250
               Q225 220 257 204
               L410 125
               Q450 105 490 125
               L643 204
               Q675 220 675 250
               L675 340
               Q675 370 643 386
               L490 465
               Q450 485 410 465
               L257 386
               Q225 370 225 340 Z"
            fill="url(#amyrelBody)"
            stroke={border}
            strokeWidth="2"
          />

          {/* Face avant */}
          <path
            d="M257 300 L410 379 Q450 400 490 379 L643 300
               L643 386 L490 465 Q450 485 410 465 L257 386 Z"
            fill={side}
            opacity=".8"
          />

          {/* Bande LED périphérique */}
          <path
            d="M225 250 Q225 220 257 204 L410 125
               Q450 105 490 125 L643 204 Q675 220 675 250
               L675 260 Q675 290 643 306 L490 385
               Q450 405 410 385 L257 306 Q225 290 225 260 Z"
            fill="none"
            stroke="#f4f7ff"
            strokeWidth="7"
            filter="url(#amyrelGlow)"
          />

          {/* Capot supérieur carré et arrondi */}
          <path
            d="M225 235
               Q225 205 257 189
               L410 110
               Q450 90 490 110
               L643 189
               Q675 205 675 235
               Q675 265 643 281
               L490 360
               Q450 380 410 360
               L257 281
               Q225 265 225 235 Z"
            fill="url(#amyrelTop)"
            stroke={border}
            strokeWidth="2.5"
          />

          {/* Reflet du capot */}
          <path
            d="M260 200 Q280 183 310 170 L410 119"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            opacity=".13"
            strokeLinecap="round"
          />

          {/* Logo lumineux Lambda */}
          <path
            d="M405 270 L450 190 L520 230"
            fill="none"
            stroke="#ffffff"
            strokeWidth="9"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            filter="url(#amyrelGlow)"
          />

          {/* Aérations latérales */}
          <g transform="rotate(-27 285 340)">
            <rect x="268" y="326" width="7" height="23" rx="3.5" fill="#050607" />
            <rect x="290" y="326" width="7" height="23" rx="3.5" fill="#050607" />
            <rect x="312" y="326" width="7" height="23" rx="3.5" fill="#050607" />
          </g>

          {/* Voyant avant */}
          <rect x="431" y="420" width="42" height="7" rx="3.5"
            fill="#ffffff" filter="url(#amyrelGlow)" />

          {/* Port USB-C */}
          <rect x="416" y="450" width="70" height="21" rx="10"
            fill="#050607" stroke="#777" strokeWidth="2" />
          <rect x="425" y="456" width="52" height="8" rx="4"
            fill="#191a1b" stroke="#555" />

        </svg>
      </div>

      <div className="amyrel-final-controls">
        <p>CHOISISSEZ VOTRE FINITION</p>
        <div className="amyrel-color-buttons">
          <button type="button" onClick={() => setColor("black")}
            aria-pressed={!white} className={!white ? "active" : ""}>
            <span className="color-dot black-dot" /> Noir
          </button>
          <button type="button" onClick={() => setColor("white")}
            aria-pressed={white} className={white ? "active" : ""}>
            <span className="color-dot white-dot" /> Blanc
          </button>
        </div>
        <div className="amyrel-final-selection">
          <small>FINITION SÉLECTIONNÉE</small>
          <strong>{white ? "White Edition" : "Black Edition"}</strong>
          <span>Un design minimaliste, compact et élégant.</span>
        </div>
        <small className="amyrel-concept-label">CONCEPT EN DÉVELOPPEMENT</small>
      </div>
    </div>
  );
}
