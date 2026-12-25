import React from 'react';

const STYLES = `
.nmv-shim-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.72rem 1.4rem;
  border-radius: 999px;
  border: 1px solid rgba(56, 189, 248, 0.35);
  background: #0f172a;
  color: #f8fafc;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
}
.nmv-shim-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -80%;
  width: 55%;
  height: 100%;
  background: linear-gradient(
    110deg,
    transparent,
    rgba(56, 189, 248, 0.38),
    transparent
  );
  transform: skewX(-20deg);
  animation: nmv-shim-run 3.2s infinite;
}
@keyframes nmv-shim-run {
  0% { left: -80%; }
  45%, 100% { left: 135%; }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-shim-btn::before { animation: none; opacity: 0; }
}
`;

export default function ShimmerPillButton({
  label = 'Explore Components',
  onClick
}) {
  return (
    <>
      <style>{STYLES}</style>
      <button type="button" className="nmv-shim-btn" onClick={onClick}>
        <span>{label}</span>
        <i className="bx bx-right-arrow-alt" aria-hidden="true" />
      </button>
    </>
  );
}
