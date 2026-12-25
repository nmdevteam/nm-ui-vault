import React, { useState } from 'react';

const STYLES = `
.nmv-kt-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 0.88rem;
  font-weight: 500;
}
.nmv-kt-track {
  width: 54px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: #1e293b;
  padding: 3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.nmv-kt-track[aria-checked='true'] {
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  border-color: rgba(56, 189, 248, 0.55);
}
.nmv-kt-thumb {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.nmv-kt-track[aria-checked='true'] .nmv-kt-thumb {
  transform: translateX(24px);
}
`;

export default function KineticToggleSwitch({
  label = 'Reduced motion override',
  defaultChecked = true
}) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-kt-wrap">
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={label}
          className="nmv-kt-track"
          onClick={() => setChecked((c) => !c)}
        >
          <span className="nmv-kt-thumb" />
        </button>
        <span>{checked ? 'Active' : 'Paused'}</span>
      </div>
    </>
  );
}
