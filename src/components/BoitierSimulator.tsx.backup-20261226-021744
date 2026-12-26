"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState<"black" | "white">("black");

  const isBlack = color === "black";

  const shell = isBlack ? "#17191c" : "#f0f0ed";
  const shellLight = isBlack ? "#292d32" : "#ffffff";
  const shellDark = isBlack ? "#090a0c" : "#d5d7d6";
  const logoColor = isBlack ? "#ffffff" : "#24272a";
  const ledColor = isBlack ? "#b9e8ff" : "#83cfff";

  return (
    <section
      className="amyrel-simulator"
      style={{
        width: "100%",
        maxWidth: "620px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div className="simulator-heading">
        <span>AMYREL DEVICE</span>
        <h2>Votre boîtier</h2>
        <p>Vue supérieure du produit</p>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "540px",
          margin: "24px auto",
          aspectRatio: "1 / 1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox="0 0 640 640"
          role="img"
          aria-label={`Boîtier AMYREL vu strictement de dessus, finition ${isBlack ? "noire" : "blanche"}`}
          style={{
            width: "100%",
            height: "100%",
            overflow: "visible",
            display: "block",
          }}
        >
          <defs>
            <linearGradient id="amyrel-shell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={shellLight} />
              <stop offset="48%" stopColor={shell} />
              <stop offset="100%" stopColor={shellDark} />
            </linearGradient>

            <linearGradient id="amyrel-surface" x1="0" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor={shellLight} />
              <stop offset="100%" stopColor={shell} />
            </linearGradient>

            <filter id="amyrel-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="17" />
            </filter>

            <filter id="amyrel-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Ombre au sol */}
          <rect
            x="82"
            y="92"
            width="476"
            height="476"
            rx="112"
            fill="#000000"
            opacity="0.22"
            filter="url(#amyrel-shadow)"
          />

          {/* Contour extérieur du boîtier */}
          <rect
            x="68"
            y="68"
            width="504"
            height="504"
            rx="116"
            fill="url(#amyrel-shell)"
            stroke={isBlack ? "#353a40" : "#c8ccca"}
            strokeWidth="3"
          />

          {/* Anneau lumineux périphérique */}
          <rect
            x="83"
            y="83"
            width="474"
            height="474"
            rx="103"
            fill="none"
            stroke={ledColor}
            strokeWidth="5"
            opacity="0.95"
            filter="url(#amyrel-glow)"
          />

          {/* Surface supérieure */}
          <rect
            x="96"
            y="96"
            width="448"
            height="448"
            rx="91"
            fill="url(#amyrel-surface)"
            stroke={isBlack ? "#41464c" : "#d9dcda"}
            strokeWidth="2"
          />

          {/* Reflet discret sur la surface */}
          <path
            d="M145 125 Q320 75 495 125"
            fill="none"
            stroke={isBlack ? "#ffffff" : "#ffffff"}
            strokeWidth="3"
            opacity={isBlack ? "0.10" : "0.65"}
            strokeLinecap="round"
          />

          {/* Logo lumineux central */}
          <g
            transform="translate(0 3)"
            filter={isBlack ? "url(#amyrel-glow)" : undefined}
          >
            <path
              d="M251 373 L320 226 L389 373"
              fill="none"
              stroke={logoColor}
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M277 320 L363 320"
              fill="none"
              stroke={logoColor}
              strokeWidth="13"
              strokeLinecap="round"
              opacity="0.95"
            />
          </g>

          {/* Marquage discret */}
          <text
            x="320"
            y="438"
            textAnchor="middle"
            fontSize="17"
            letterSpacing="7"
            fontWeight="600"
            fill={logoColor}
            opacity="0.55"
          >
            AMYREL
          </text>
        </svg>
      </div>

      <div
        className="amyrel-final-controls"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginTop: "18px",
        }}
      >
        <button
          type="button"
          onClick={() => setColor("black")}
          aria-pressed={isBlack}
          style={{
            padding: "12px 25px",
            borderRadius: "30px",
            border: isBlack ? "2px solid currentColor" : "1px solid #888",
            background: "#17191c",
            color: "#ffffff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Noir
        </button>

        <button
          type="button"
          onClick={() => setColor("white")}
          aria-pressed={!isBlack}
          style={{
            padding: "12px 25px",
            borderRadius: "30px",
            border: !isBlack ? "2px solid currentColor" : "1px solid #888",
            background: "#f0f0ed",
            color: "#17191c",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Blanc
        </button>
      </div>

      <p
        style={{
          marginTop: "16px",
          fontSize: "13px",
          opacity: 0.65,
        }}
      >
        Finition {isBlack ? "noire mate" : "blanche"}
      </p>
    </section>
  );
}
