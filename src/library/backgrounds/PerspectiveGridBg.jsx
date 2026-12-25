import React from 'react';

const STYLES = `
.nmv-pgrid-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 210px;
  border-radius: 14px;
  overflow: hidden;
  background: linear-gradient(180deg, #070b14 0%, #0d162a 100%);
  perspective: 340px;
  display: grid;
  place-items: center;
}
.nmv-pgrid-plane {
  position: absolute;
  inset: -40% -50% -20% -50%;
  background-image:
    linear-gradient(to right, rgba(59, 130, 246, 0.25) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(6, 182, 212, 0.25) 1px, transparent 1px);
  background-size: 38px 38px;
  transform: rotateX(58deg);
  transform-origin: center 65%;
  animation: nmv-grid-scroll 5s linear infinite;
}
.nmv-pgrid-fade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #070b14 14%, rgba(7, 11, 20, 0) 58%, rgba(7, 11, 20, 0.85) 100%);
  pointer-events: none;
}
.nmv-pgrid-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #f1f5f9;
  font-family: 'Space Grotesk', system-ui, sans-serif;
}
.nmv-pgrid-content strong {
  font-size: 1.2rem;
  display: block;
}
.nmv-pgrid-content span {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: #38bdf8;
}
@keyframes nmv-grid-scroll {
  from { background-position: 0 0; }
  to { background-position: 0 38px; }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-pgrid-plane { animation: none; }
}
`;

export default function PerspectiveGridBg({
  title = 'Perspective Horizon',
  tag = 'CSS 3D TRANSFORM'
}) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-pgrid-stage">
        <div className="nmv-pgrid-plane" />
        <div className="nmv-pgrid-fade" />
        <div className="nmv-pgrid-content">
          <span>{tag}</span>
          <strong>{title}</strong>
        </div>
      </div>
    </>
  );
}
