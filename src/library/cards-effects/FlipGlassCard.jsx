import React, { useState } from 'react';

const STYLES = `
.nmv-flip-scene {
  width: 248px;
  height: 158px;
  perspective: 900px;
}
.nmv-flip-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  cursor: pointer;
}
.nmv-flip-inner.is-flipped {
  transform: rotateY(180deg);
}
.nmv-flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1px solid rgba(56, 189, 248, 0.25);
}
.nmv-flip-front {
  background: linear-gradient(145deg, #13223b, #0c1425);
  color: #f1f5f9;
}
.nmv-flip-back {
  background: linear-gradient(145deg, #0b3a5c, #0f172a);
  color: #e0f2fe;
  transform: rotateY(180deg);
}
.nmv-flip-face h3 {
  margin: 0;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 1.05rem;
}
.nmv-flip-face p {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: #cbd5e1;
}
.nmv-flip-meta {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #38bdf8;
}
`;

export default function FlipGlassCard({
  frontTitle = 'MIT Spec Card',
  frontDesc = 'Click or press Enter to reveal installation notes.',
  backTitle = 'Zero Dependencies',
  backDesc = 'Copy this single JSX file directly into Vite, CRA, or Next.js.'
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-flip-scene">
        <div
          className={`nmv-flip-inner ${flipped ? 'is-flipped' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          <div className="nmv-flip-face nmv-flip-front">
            <div>
              <h3>{frontTitle}</h3>
              <p>{frontDesc}</p>
            </div>
            <span className="nmv-flip-meta">CLICK TO FLIP ↻</span>
          </div>
          <div className="nmv-flip-face nmv-flip-back">
            <div>
              <h3>{backTitle}</h3>
              <p>{backDesc}</p>
            </div>
            <span className="nmv-flip-meta">← RETURN</span>
          </div>
        </div>
      </div>
    </>
  );
}
