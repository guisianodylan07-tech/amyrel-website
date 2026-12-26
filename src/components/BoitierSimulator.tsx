"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState("black");

  return (
    <section className="amyrel-simulator" id="boitier">
      <div className="simulator-heading">
        <span className="simulator-eyebrow">AMYREL / HARDWARE</span>
        <h2>Une intelligence.<br /><span>Deux expressions.</span></h2>
        <p>Découvrez la cellule AMYREL et choisissez votre finition.</p>
      </div>

      <div className="amyrel-product">
        <div className="amyrel-product-image">
          <img
            src={color === "black"
              ? "/amyrel-website/images/amyrel-boitier-noir.webp"
              : "/amyrel-website/images/amyrel-boitier-blanc.webp"}
            alt={`Boîtier AMYREL finition ${color === "black" ? "noire" : "blanche"}`}
          />
        </div>

        <div className="amyrel-product-controls">
          <span className="control-label">CHOISISSEZ VOTRE FINITION</span>

          <div className="amyrel-color-buttons">
            <button
              className={color === "black" ? "active" : ""}
              onClick={() => setColor("black")}
              aria-pressed={color === "black"}
            >
              <span className="amyrel-swatch black-swatch" />
              Noir
            </button>

            <button
              className={color === "white" ? "active" : ""}
              onClick={() => setColor("white")}
              aria-pressed={color === "white"}
            >
              <span className="amyrel-swatch white-swatch" />
              Blanc
            </button>
          </div>

          <p className="amyrel-finish-name">
            {color === "black" ? "Black Edition" : "White Edition"}
          </p>
          <small>AMYREL — CONCEPT EN DÉVELOPPEMENT</small>
        </div>
      </div>
    </section>
  );
}
