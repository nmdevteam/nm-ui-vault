import React, { useState } from 'react';

const STYLES = `
.nmv-mag-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.82rem 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(56, 189, 248, 0.4);
  background: linear-gradient(135deg, #2563eb, #0891b2);
  color: #ffffff;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(37, 99, 235, 0.35);
  transition: transform 0.16s ease-out, box-shadow 0.2s ease;
}
.nmv-mag-btn:hover {
  box-shadow: 0 14px 32px rgba(6, 182, 212, 0.42);
}
`;

export default function MagneticActionButton({
  label = 'Launch Project',
  strength = 10,
  onClick
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * strength * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * strength * 2;
    setOffset({ x, y });
  };

  return (
    <>
      <style>{STYLES}</style>
      <button
        type="button"
        className="nmv-mag-btn"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        onClick={onClick}
      >
        <i className="bx bx-rocket" aria-hidden="true" />
        <span>{label}</span>
      </button>
    </>
  );
}
