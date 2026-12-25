import React, { useState } from 'react';

const STYLES = `
.nmv-tilt-wrap {
  perspective: 900px;
  display: inline-block;
}
.nmv-tilt-card {
  width: 248px;
  padding: 1.35rem;
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(150deg, rgba(19, 29, 49, 0.96), rgba(11, 17, 30, 0.96));
  border: 1px solid rgba(56, 189, 248, 0.25);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  color: #f1f5f9;
  transition: transform 0.16s ease-out, box-shadow 0.2s ease;
  transform-style: preserve-3d;
}
.nmv-tilt-glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.nmv-tilt-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(59, 130, 246, 0.18);
  border: 1px solid rgba(59, 130, 246, 0.35);
  display: grid;
  place-items: center;
  color: #38bdf8;
  font-size: 1.25rem;
  margin-bottom: 0.9rem;
}
.nmv-tilt-card h3 {
  margin: 0 0 0.35rem;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 1.05rem;
}
.nmv-tilt-card p {
  margin: 0;
  font-size: 0.84rem;
  color: #94a3b8;
  line-height: 1.5;
}
`;

export default function TiltPrismCard({
  title = '3D Tilt Specimen',
  description = 'Move your pointer across this surface to inspect specular prism depth.'
}) {
  const [style, setStyle] = useState({ transform: 'rotateX(0deg) rotateY(0deg)' });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 16;
    const ry = (px - 0.5) * 16;
    setStyle({ transform: `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)` });
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setStyle({ transform: 'rotateX(0deg) rotateY(0deg)' });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-tilt-wrap">
        <div
          className="nmv-tilt-card"
          style={style}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          <div
            className="nmv-tilt-glare"
            style={{
              opacity: glare.opacity,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(56, 189, 248, 0.28), transparent 62%)`
            }}
          />
          <div className="nmv-tilt-icon" aria-hidden="true">
            <i className="bx bx-cube-alt" />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </>
  );
}
