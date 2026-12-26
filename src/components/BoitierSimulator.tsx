"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState<"black" | "white">("black");

  const white = color === "white";
  const body = white ? "#e9e9e7" : "#171819";
  const bodySide = white ? "#c9c9c7" : "#090a0b";
  const top = white ? "#f5f5f3" : "#202122";
  const edge = white ? "#ffffff" : "#55585b";
  const led = white ? "#ffffff" : "#eaf3ff";
  const logo = white ? "#ffffff" : "#f8fbff";
  const shadow = white ? "#777777" : "#000000";

  return (
    <div className="amyrel-final-layout">
      <div className="amyrel-final-stage">
        <svg
          viewBox="0 0 900 650"
          role="img"
          aria-label={`Boîtier AMYREL finition ${white ? "blanche" : "noire"}`}
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="amyrelBody" x1="0" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor={body} />
              <stop offset="0.55" stopColor={bodySide} />
              <stop offset="1" stopColor={shadow} />
            </linearGradient>

            <linearGradient id="amyrelTop" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor={top} />
              <stop offset="1" stopColor={body} />
            </linearGradient>

            <linearGradient id="amyrelFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={body} />
              <stop offset="1" stopColor={bodySide} />
            </linearGradient>

            <filter id="amyrelGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="amyrelShadow" x="-40%" y="-40%" width="180%" height="200%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          {/* Ombre au sol */}
          <ellipse
            cx="455"
            cy="490"
            rx="280"
            ry="48"
            fill="#000"
            opacity=".48"
            filter="url(#amyrelShadow)"
          />

          {/* Corps inférieur : épaisseur du boîtier */}
          <path
            d="M190 240
               Q172 211 205 193
               L505 113
               Q546 102 571 132
               L704 282
               Q728 311 694 335
               L389 433
               Q350 446 321 417
               Z"
            fill="url(#amyrelBody)"
            stroke={edge}
            strokeWidth="2"
          />

          {/* Face avant */}
          <path
            d="M321 417
               Q350 446 389 433
               L694 335
               L694 405
               Q693 431 666 441
               L390 530
               Q352 541 321 512
               Z"
            fill="url(#amyrelFront)"
            stroke={edge}
            strokeWidth="1.5"
          />

          {/* Face latérale gauche */}
          <path
            d="M190 240
               L321 417
               L321 512
               Q292 487 277 466
               L177 327
               Q160 300 171 270
               Z"
            fill={bodySide}
            stroke={edge}
            strokeWidth="1.5"
          />

          {/* Ligne lumineuse périphérique */}
          <path
            d="M190 240
               Q172 211 205 193
               L505 113
               Q546 102 571 132
               L704 282
               Q728 311 694 335
               L389 433
               Q350 446 321 417
               L190 240"
            fill="none"
            stroke={led}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity=".95"
            filter="url(#amyrelGlow)"
          />

          <path
            d="M190 240
               Q172 211 205 193
               L505 113
               Q546 102 571 132
               L704 282
               Q728 311 694 335
               L389 433
               Q350 446 321 417
               L190 240"
            fill="none"
            stroke={led}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dessus arrondi */}
          <path
            d="M190 240
               Q172 211 205 193
               L505 113
               Q546 102 571 132
               L704 282
               Q728 311 694 335
               L389 433
               Q350 446 321 417
               Z"
            fill="url(#amyrelTop)"
            stroke={edge}
            strokeWidth="2"
          />

          {/* Reflet doux sur le dessus */}
          <path
            d="M215 205 Q225 190 255 183 L503 119"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            opacity=".13"
            strokeLinecap="round"
          />

          {/* Logo AMYREL lumineux */}
          <path
            d="M430 290 L465 226 L530 264"
            fill="none"
            stroke={logo}
            strokeWidth="11"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            filter="url(#amyrelGlow)"
          />
          <path
            d="M430 290 L465 226 L530 264"
            fill="none"
            stroke={logo}
            strokeWidth="8"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />

          {/* Aérations sur le côté gauche */}
          <g transform="rotate(-29 245 340)" opacity=".85">
            <rect x="225" y="315" width="7" height="23" rx="3.5" fill="#030405" />
            <rect x="247" y="315" width="7" height="23" rx="3.5" fill="#030405" />
            <rect x="269" y="315" width="7" height="23" rx="3.5" fill="#030405" />
          </g>

          {/* Voyant frontal */}
          <rect
            x="505"
            y="443"
            width="44"
            height="9"
            rx="4.5"
            fill={led}
            filter="url(#amyrelGlow)"
          />
          <rect
            x="505"
            y="443"
            width="44"
            height="7"
            rx="3.5"
            fill={led}
          />

          {/* Port USB-C */}
          <rect
            x="493"
            y="476"
            width="69"
            height="19"
            rx="9.5"
            fill="#030405"
            stroke={white ? "#777" : "#777b80"}
            strokeWidth="2"
          />
          <rect
            x="501"
            y="481"
            width="53"
            height="9"
            rx="4.5"
            fill="#111315"
            stroke="#55595d"
            strokeWidth="1"
          />

          {/* Petit reflet sur la tranche */}
          <path
            d="M393 526 Q420 529 448 518"
            fill="none"
            stroke="#ffffff"
            opacity=".12"
            strokeWidth="2"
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
