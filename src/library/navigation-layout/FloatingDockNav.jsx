import React, { useState } from 'react';

const STYLES = `
.nmv-dock {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.22);
  backdrop-filter: blur(14px);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
}
.nmv-dock-item {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: #cbd5e1;
  font-size: 1.25rem;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease, color 0.2s ease;
}
.nmv-dock-item:hover {
  transform: translateY(-5px) scale(1.1);
  background: rgba(56, 189, 248, 0.14);
  color: #38bdf8;
}
.nmv-dock-item.is-active {
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #ffffff;
}
`;

const DEFAULT_ITEMS = [
  { id: 'home', icon: 'bx-home-alt', label: 'Home' },
  { id: 'components', icon: 'bx-grid-alt', label: 'Components' },
  { id: 'prompts', icon: 'bxs-magic-wand', label: 'AI Prompts' },
  { id: 'code', icon: 'bx-code-alt', label: 'Source Code' },
  { id: 'settings', icon: 'bx-slider-alt', label: 'Settings' }
];

export default function FloatingDockNav({ items = DEFAULT_ITEMS }) {
  const [active, setActive] = useState(items[0]?.id);

  return (
    <>
      <style>{STYLES}</style>
      <nav className="nmv-dock" aria-label="Floating dock navigation">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nmv-dock-item ${active === item.id ? 'is-active' : ''}`}
            onClick={() => setActive(item.id)}
            aria-label={item.label}
            title={item.label}
          >
            <i className={`bx ${item.icon}`} aria-hidden="true" />
          </button>
        ))}
      </nav>
    </>
  );
}
