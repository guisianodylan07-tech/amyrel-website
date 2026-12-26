"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState("black");
  const white = color === "white";

  const body = white ? "#e8e8e8" : "#171717";
  const bodyDark = white ? "#bdbdbd" : "#080808";
  const edge = white ? "#ffffff" : "#484848";
  const logo = "#ffffff";

  return (
    <section className="amyrel-simulator" id="boitier">
      <div className="simulator-heading">
        <span className="simulator-eyebrow">AMYREL / HARDWARE</span>
        <h2>La cellule <span>AMYREL.</span></h2>
        <p>Une intelligence personnelle. Un objet pensé dans les moindres détails.</p>
      </div>

      <div className="amyrel-final-layout">
        <div className="amyrel-final-stage">
          <div className="amyrel-final-light" />

          <svg
            className="amyrel-final-device"
            viewBox="0 0 900 650"
            role="img"
            aria-label={`Boîtier AMYREL finition ${white ? "blanche" : "noire"}`}
          >
            <defs>
              <linearGradient id="amyTop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={white ? "#ffffff" : "#454545"} />
                <stop offset="48%" stopColor={body} />
                <stop offset="100%" stopColor={bodyDark} />
              </linearGradient>

              <linearGradient id="amyFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={white ? "#dedede" : "#292929"} />
                <stop offset="100%" stopColor={white ? "#a9a9a9" : "#080808"} />
              </linearGradient>

              <linearGradient id="amySide" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={white ? "#d6d6d6" : "#292929"} />
                <stop offset="100%" stopColor={white ? "#999999" : "#050505"} />
              </linearGradient>

              <filter id="amyShadow" x="-40%" y="-50%" width="180%" height="200%">
                <feGaussianBlur stdDeviation="24" />
              </filter>

              <filter id="amyGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ombre au sol */}
            <ellipse cx="450" cy="530" rx="300" ry="48"
              fill="#000000" opacity=".45" filter="url(#amyShadow)" />

            {/* Corps inférieur et profondeur */}
            <path
              d="M170 245 Q170 210 205 194 L635 91 Q674 81 705 109 L790 187 Q816 211 816 244 L816 350 Q816 382 783 399 L477 506 Q444 518 410 505 L181 413 Q151 400 151 365 L151 276 Q151 256 170 245Z"
              fill="url(#amySide)"
              stroke={edge}
              strokeWidth="3"
            />

            {/* Face avant */}
            <path
              d="M151 300 L450 407 L816 277 L816 350 Q816 382 783 399 L477 506 Q444 518 410 505 L181 413 Q151 400 151 365Z"
              fill="url(#amyFront)"
              stroke={edge}
              strokeWidth="2"
            />

            {/* Dessus carré arrondi */}
            <path
              d="M177 206 Q177 178 207 165 L625 65 Q665 54 695 81 L787 164 Q814 188 814 218 Q814 247 783 261 L477 374 Q444 387 410 374 L184 286 Q151 274 151 244 Q151 219 177 206Z"
              fill="url(#amyTop)"
              stroke={edge}
              strokeWidth="3"
            />

            {/* Bord lumineux périphérique */}
            <path
              d="M177 206 Q177 178 207 165 L625 65 Q665 54 695 81 L787 164 Q814 188 814 218"
              fill="none"
              stroke="#ffffff"
              strokeWidth="5"
              opacity=".85"
              filter="url(#amyGlow)"
            />

            <path
              d="M151 244 Q151 274 184 286 L410 374 Q444 387 477 374 L783 261 Q814 247 814 218"
              fill="none"
              stroke="#ffffff"
              strokeWidth="5"
              opacity=".95"
              filter="url(#amyGlow)"
            />

            {/* Reflet de surface */}
            <path
              d="M210 197 L626 96 Q657 89 680 109"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              opacity=".18"
            />

            {/* Logo lumineux */}
            <path
              d="M420 251 L464 181 L510 222"
              fill="none"
              stroke={logo}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#amyGlow)"
            />

            {/* Petit détail central */}
            <circle cx="465" cy="254" r="4" fill="#ffffff" opacity=".8" />

            {/* Voyant frontal */}
            <rect x="530" y="426" width="49" height="8" rx="4"
              fill="#ffffff" filter="url(#amyGlow)" />

            {/* Port USB-C */}
            <rect x="523" y="458" width="64" height="21" rx="10"
              fill="#080808" stroke="#777777" strokeWidth="2" />
            <rect x="538" y="465" width="34" height="5" rx="2.5"
              fill="#777777" />

            {/* Aérations sur le côté */}
            {[0, 1, 2].map((n) => (
              <ellipse
                key={n}
                cx={205 + n * 24}
                cy={352 + n * 9}
                rx="4"
                ry="10"
                fill={white ? "#777777" : "#050505"}
                opacity=".85"
              />
            ))}
          </svg>

          <span className="amyrel-final-caption">AMYREL — PERSONAL INTELLIGENCE</span>
        </div>

        <div className="amyrel-final-controls">
          <span className="control-label">CHOISISSEZ VOTRE FINITION</span>

          <div className="amyrel-final-buttons">
            <button
              className={white ? "" : "active"}
              onClick={() => setColor("black")}
              aria-pressed={!white}
            >
              <span className="amyrel-swatch amyrel-black" />
              Noir
            </button>

            <button
              className={white ? "active" : ""}
              onClick={() => setColor("white")}
              aria-pressed={white}
            >
              <span className="amyrel-swatch amyrel-white" />
              Blanc
            </button>
          </div>

          <div className="amyrel-final-selected">
            <span>FINITION SÉLECTIONNÉE</span>
            <strong>{white ? "White Edition" : "Black Edition"}</strong>
          </div>

          <p>Un objet compact, minimaliste et conçu pour accompagner votre quotidien.</p>
          <small>CONCEPT EN DÉVELOPPEMENT</small>
        </div>
      </div>
    </section>
  );
}