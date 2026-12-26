"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState("black");

  const dark = color === "black";

  return (
    <section className="amyrel-simulator" id="boitier">
      <div className="simulator-heading">
        <span className="simulator-eyebrow">AMYREL / HARDWARE</span>
        <h2>La cellule <span>AMYREL.</span></h2>
        <p>Un design minimaliste. Deux finitions. Une seule intelligence.</p>
      </div>

      <div className="amyrel-digital-layout">
        <div className="amyrel-digital-stage">
          <svg
            className="amyrel-digital-device"
            viewBox="0 0 900 620"
            role="img"
            aria-label={`Boîtier AMYREL ${dark ? "noir" : "blanc"}`}
          >
            <defs>
              <linearGradient id="topSurface" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={dark ? "#353535" : "#ffffff"} />
                <stop offset="55%" stopColor={dark ? "#111111" : "#e9e9e9"} />
                <stop offset="100%" stopColor={dark ? "#050505" : "#c9c9c9"} />
              </linearGradient>

              <linearGradient id="frontSurface" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={dark ? "#242424" : "#eeeeee"} />
                <stop offset="100%" stopColor={dark ? "#080808" : "#c5c5c5"} />
              </linearGradient>

              <linearGradient id="sideSurface" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={dark ? "#292929" : "#dddddd"} />
                <stop offset="100%" stopColor={dark ? "#090909" : "#bcbcbc"} />
              </linearGradient>

              <filter id="deviceShadow" x="-30%" y="-30%" width="160%" height="180%">
                <feGaussianBlur stdDeviation="22" />
              </filter>

              <filter id="ledGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <ellipse cx="450" cy="510" rx="300" ry="48"
              fill="#000" opacity=".35" filter="url(#deviceShadow)" />

            {/* Corps du boîtier */}
            <path
              d="M170 220 Q170 190 205 170 L630 90 Q670 82 700 110 L785 185 Q810 210 810 245 L810 390 Q810 425 775 440 L360 525 Q325 533 295 510 L175 420 Q150 400 150 365 L150 260 Q150 235 170 220Z"
              fill="url(#sideSurface)"
              stroke={dark ? "#555" : "#aaa"}
              strokeWidth="2"
            />

            {/* Face avant */}
            <path
              d="M150 300 L450 390 L810 300 L810 390 Q810 425 775 440 L360 525 Q325 533 295 510 L175 420 Q150 400 150 365Z"
              fill="url(#frontSurface)"
              stroke={dark ? "#444" : "#aaa"}
              strokeWidth="2"
            />

            {/* Dessus */}
            <path
              d="M170 220 Q170 190 205 170 L630 90 Q670 82 700 110 L785 185 Q810 210 810 245 Q810 275 780 290 L470 380 Q440 390 410 378 L180 295 Q150 280 150 250 Q150 232 170 220Z"
              fill="url(#topSurface)"
              stroke={dark ? "#666" : "#fff"}
              strokeWidth="3"
            />

            {/* Contour lumineux */}
            <path
              d="M151 258 Q150 280 180 295 L410 378 Q440 390 470 380 L780 290 Q810 278 810 250"
              fill="none"
              stroke="#fff"
              strokeWidth="7"
              strokeLinecap="round"
              filter="url(#ledGlow)"
            />

            {/* Logo */}
            <path
              d="M410 245 L450 185 L510 220"
              fill="none"
              stroke="#fff"
              strokeWidth="12"
              strokeLinecap="square"
              filter="url(#ledGlow)"
            />

            {/* Voyant avant */}
            <rect x="520" y="426" width="48" height="9" rx="5"
              fill="#fff" filter="url(#ledGlow)" />

            {/* Port USB-C */}
            <rect x="510" y="460" width="70" height="24" rx="11"
              fill="#080808" stroke="#888" strokeWidth="3" />
            <rect x="523" y="468" width="44" height="7" rx="3"
              fill="#333" />

            {/* Aérations latérales */}
            {[0, 1, 2].map((n) => (
              <ellipse key={n} cx={205 + n * 25} cy={350 + n * 8}
                rx="5" ry="12" fill="#080808" opacity=".85" />
            ))}
          </svg>

          <span className="amyrel-digital-caption">CONCEPT AMYREL</span>
        </div>

        <div className="amyrel-digital-controls">
          <span className="control-label">CHOISISSEZ VOTRE FINITION</span>

          <div className="amyrel-digital-buttons">
            <button
              className={dark ? "active" : ""}
              onClick={() => setColor("black")}
              aria-pressed={dark}
            >
              <span className="swatch black-swatch" />
              Noir
            </button>

            <button
              className={!dark ? "active" : ""}
              onClick={() => setColor("white")}
              aria-pressed={!dark}
            >
              <span className="swatch white-swatch" />
              Blanc
            </button>
          </div>

          <div className="amyrel-digital-selected">
            <span>FINITION SÉLECTIONNÉE</span>
            <strong>{dark ? "Noir profond" : "Blanc polaire"}</strong>
          </div>

          <p className="amyrel-digital-note">
            Une cellule compacte pensée pour prolonger votre intelligence
            personnelle au quotidien.
          </p>
        </div>
      </div>
    </section>
  );
}
