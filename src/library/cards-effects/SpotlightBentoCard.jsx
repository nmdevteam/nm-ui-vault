import React, { useState } from 'react';

const STYLES = `
.nmv-spot-card {
  position: relative;
  width: 100%;
  max-width: 280px;
  padding: 1.35rem;
  border-radius: 16px;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.2);
  overflow: hidden;
  color: #f8fafc;
}
.nmv-spot-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.nmv-spot-body {
  position: relative;
  z-index: 1;
}
.nmv-spot-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  margin-bottom: 0.8rem;
}
.nmv-spot-body h3 {
  margin: 0 0 0.4rem;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 1.05rem;
}
.nmv-spot-body p {
  margin: 0;
  font-size: 0.84rem;
  color: #94a3b8;
  line-height: 1.5;
}
`;

export default function SpotlightBentoCard({
  badge = 'CURSOR LIGHT',
  title = 'Radial Spotlight',
  description = 'Subtle pointer-tracking illumination designed for dark bento grids.'
}) {
  const [pos, setPos] = useState({ x: 140, y: 80, active: false });

  return (
    <>
      <style>{STYLES}</style>
      <div
        className="nmv-spot-card"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
        }}
        onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      >
        <div
          className="nmv-spot-glow"
          style={{
            opacity: pos.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, rgba(59, 130, 246, 0.28), transparent 70%)`
          }}
        />
        <div className="nmv-spot-body">
          <span className="nmv-spot-badge">
            <i className="bx bx-sun" aria-hidden="true" />
            {badge}
          </span>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </>
  );
}
