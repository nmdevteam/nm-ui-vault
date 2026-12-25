import React from 'react';

const STYLES = `
.nmv-orb-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 210px;
  border-radius: 14px;
  overflow: hidden;
  background: radial-gradient(circle at center, #0e1d36 0%, #070b14 78%);
  display: grid;
  place-items: center;
}
.nmv-orb-ring {
  position: absolute;
  border-radius: 999px;
  border: 1px solid rgba(56, 189, 248, 0.28);
  animation: nmv-orb-spin linear infinite;
}
.nmv-orb-ring::after {
  content: '';
  position: absolute;
  top: -3.5px;
  left: 50%;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #22d3ee;
  box-shadow: 0 0 12px #22d3ee;
  transform: translateX(-50%);
}
.nmv-orb-r1 { width: 105px; height: 105px; animation-duration: 7s; }
.nmv-orb-r2 { width: 162px; height: 162px; border-color: rgba(96, 165, 250, 0.22); animation-duration: 12s; animation-direction: reverse; }
.nmv-orb-r3 { width: 224px; height: 224px; border-color: rgba(99, 102, 241, 0.2); animation-duration: 18s; }
.nmv-orb-core {
  position: relative;
  z-index: 2;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  box-shadow: 0 0 28px rgba(6, 182, 212, 0.5);
  display: grid;
  place-items: center;
  color: #fff;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
}
@keyframes nmv-orb-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-orb-ring { animation: none; }
}
`;

export default function OrbitalRingsBg({ centerText = 'NM' }) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-orb-stage">
        <div className="nmv-orb-ring nmv-orb-r1" />
        <div className="nmv-orb-ring nmv-orb-r2" />
        <div className="nmv-orb-ring nmv-orb-r3" />
        <div className="nmv-orb-core">{centerText}</div>
      </div>
    </>
  );
}
