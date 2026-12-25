import React from 'react';

const STYLES = `
.nmv-kbd-group {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  justify-content: center;
}
.nmv-kbd-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.52rem 0.85rem;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: #e2e8f0;
  font-size: 0.82rem;
}
.nmv-kbd-key {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  padding: 0.12rem 0.4rem;
  border-radius: 5px;
  background: rgba(56, 189, 248, 0.14);
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.3);
}
`;

export default function CommandBadgeGroup({
  items = [
    { label: 'Search', key: 'Ctrl K' },
    { label: 'Copy Code', key: 'C' },
    { label: 'Theme', key: 'T' }
  ]
}) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-kbd-group">
        {items.map((item) => (
          <span className="nmv-kbd-pill" key={item.label}>
            <span>{item.label}</span>
            <kbd className="nmv-kbd-key">{item.key}</kbd>
          </span>
        ))}
      </div>
    </>
  );
}
