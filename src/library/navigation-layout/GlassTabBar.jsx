import React, { useState } from 'react';

const STYLES = `
.nmv-gtab-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.nmv-gtab-bar {
  display: inline-flex;
  padding: 4px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.22);
}
.nmv-gtab-btn {
  padding: 0.48rem 0.95rem;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: #94a3b8;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.nmv-gtab-btn.is-active {
  background: linear-gradient(135deg, #2563eb, #0891b2);
  color: #ffffff;
}
.nmv-gtab-panel {
  font-size: 0.82rem;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(56, 189, 248, 0.2);
  padding: 0.65rem 1rem;
  border-radius: 10px;
}
`;

export default function GlassTabBar({
  tabs = [
    { id: 'preview', label: 'Preview', note: 'Live interactive component canvas.' },
    { id: 'code', label: 'Code', note: 'Single-file MIT JSX source.' },
    { id: 'prompt', label: 'Prompt', note: 'Structured AI generation prompt.' }
  ]
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) || tabs[0];

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-gtab-wrap">
        <div className="nmv-gtab-bar" role="tablist" aria-label="View switcher">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              className={`nmv-gtab-btn ${active === tab.id ? 'is-active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="nmv-gtab-panel" role="tabpanel">
          {current.note}
        </div>
      </div>
    </>
  );
}
