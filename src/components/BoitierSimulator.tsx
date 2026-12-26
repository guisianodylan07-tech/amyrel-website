"use client";

import { useState } from "react";

export default function BoitierSimulator() {
  const [color, setColor] = useState("black");
  const [rotation, setRotation] = useState({ x: -18, y: -25 });
  const [dragging, setDragging] = useState(false);
  const [last, setLast] = useState({ x: 0, y: 0 });

  function startDrag(e: React.PointerEvent<HTMLDivElement>) {
    setDragging(true);
    setLast({ x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moveDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;

    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;

    setRotation((r) => ({
      x: Math.max(-65, Math.min(65, r.x - dy * 0.5)),
      y: r.y + dx * 0.5,
    }));

    setLast({ x: e.clientX, y: e.clientY });
  }

  function stopDrag() {
    setDragging(false);
  }

  return (
    <section className="amyrel-simulator" id="boitier">
      <div className="simulator-heading">
        <span className="simulator-eyebrow">AMYREL / HARDWARE</span>
        <h2>Une intelligence.<br /><span>Deux expressions.</span></h2>
        <p>
          Découvrez la cellule AMYREL. Choisissez votre finition et
          explorez son design sous tous les angles.
        </p>
      </div>

      <div className="simulator-layout">
        <div
          className={`simulator-stage ${color}`}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onLostPointerCapture={stopDrag}
          style={{ cursor: dragging ? "grabbing" : "grab" }}
        >
          <div className="simulator-glow" />

          <div
            className="device-scene"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
            }}
          >
            <div className="device-shadow" />
            <div className="device-body">
              <div className="device-top">
                <div className="device-logo">Λ</div>
              </div>
              <div className="device-front">
                <div className="device-light" />
                <div className="device-port" />
              </div>
              <div className="device-side">
                <span className="device-dot" />
                <span className="device-dot" />
                <span className="device-dot" />
              </div>
            </div>
          </div>

          <span className="drag-hint">FAITES GLISSER POUR EXPLORER</span>
        </div>

        <div className="simulator-controls">
          <span className="control-label">CHOISISSEZ VOTRE FINITION</span>

          <div className="color-options">
            <button
              className={`color-option ${color === "black" ? "selected" : ""}`}
              onClick={() => setColor("black")}
              aria-pressed={color === "black"}
            >
              <span className="color-swatch black-swatch" />
              <span>Noir</span>
              <small>Black edition</small>
            </button>

            <button
              className={`color-option ${color === "white" ? "selected" : ""}`}
              onClick={() => setColor("white")}
              aria-pressed={color === "white"}
            >
              <span className="color-swatch white-swatch" />
              <span>Blanc</span>
              <small>White edition</small>
            </button>
          </div>

          <div className="selected-finish">
            <span className="finish-indicator" />
            <span>FINITION SÉLECTIONNÉE</span>
            <strong>{color === "black" ? "Noir profond" : "Blanc polaire"}</strong>
          </div>

          <button
            className="reset-view"
            onClick={() => setRotation({ x: -18, y: -25 })}
          >
            ↺ Réinitialiser la vue
          </button>

          <div className="simulator-description">
            <span>LA CELLULE AMYREL</span>
            <p>
              Un dispositif compact imaginé pour prolonger votre
              intelligence personnelle dans votre environnement quotidien.
            </p>
            <small>CONCEPT EN DÉVELOPPEMENT</small>
          </div>
        </div>
      </div>
    </section>
  );
}
