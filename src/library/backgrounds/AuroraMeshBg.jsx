import React from 'react';

const STYLES = `
.nmv-aurora-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 210px;
  border-radius: 14px;
  overflow: hidden;
  background: #070b14;
  display: grid;
  place-items: center;
}
.nmv-aurora-blob {
  position: absolute;
  border-radius: 999px;
  filter: blur(46px);
  opacity: 0.65;
  will-change: transform;
}
.nmv-aurora-a {
  width: 58%;
  height: 68%;
  top: -18%;
  left: -10%;
  background: #2563eb;
  animation: nmv-drift-a 11s ease-in-out infinite alternate;
}
.nmv-aurora-b {
  width: 52%;
  height: 64%;
  bottom: -22%;
  right: -8%;
  background: #06b6d4;
  animation: nmv-drift-b 13s ease-in-out infinite alternate;
}
.nmv-aurora-c {
  width: 42%;
  height: 54%;
  top: 22%;
  left: 34%;
  background: #6366f1;
  opacity: 0.45;
  animation: nmv-drift-c 15s ease-in-out infinite alternate;
}
.nmv-aurora-overlay {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #f8fafc;
  padding: 1rem;
}
.nmv-aurora-overlay strong {
  display: block;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}
.nmv-aurora-overlay span {
  font-size: 0.85rem;
  color: rgba(226, 232, 240, 0.8);
}
@keyframes nmv-drift-a {
  to { transform: translate(18%, 22%) scale(1.12); }
}
@keyframes nmv-drift-b {
  to { transform: translate(-20%, -18%) scale(1.08); }
}
@keyframes nmv-drift-c {
  to { transform: translate(-14%, 14%) scale(0.9); }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-aurora-blob { animation: none; }
}
`;

export default function AuroraMeshBg({
  title = 'Aurora Mesh Canvas',
  subtitle = 'Pure CSS GPU-accelerated atmospheric gradients'
}) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-aurora-stage">
        <div className="nmv-aurora-blob nmv-aurora-a" />
        <div className="nmv-aurora-blob nmv-aurora-b" />
        <div className="nmv-aurora-blob nmv-aurora-c" />
        <div className="nmv-aurora-overlay">
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
      </div>
    </>
  );
}
