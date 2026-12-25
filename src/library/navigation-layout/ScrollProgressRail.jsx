import React, { useState } from 'react';

const STYLES = `
.nmv-rail-box {
  width: 100%;
  max-width: 280px;
  border-radius: 14px;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.22);
  overflow: hidden;
  color: #e2e8f0;
}
.nmv-rail-track {
  width: 100%;
  height: 4px;
  background: rgba(148, 163, 184, 0.16);
}
.nmv-rail-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #22d3ee);
  transition: width 0.12s linear;
}
.nmv-rail-scroll {
  max-height: 118px;
  overflow-y: auto;
  padding: 0.85rem 1rem;
  font-size: 0.8rem;
  line-height: 1.55;
  color: #94a3b8;
}
.nmv-rail-scroll p {
  margin: 0 0 0.7rem;
}
.nmv-rail-foot {
  padding: 0.45rem 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  display: flex;
  justify-content: space-between;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  color: #38bdf8;
}
`;

export default function ScrollProgressRail() {
  const [pct, setPct] = useState(0);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setPct(max > 0 ? Math.round((el.scrollTop / max) * 100) : 0);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-rail-box">
        <div className="nmv-rail-track">
          <div className="nmv-rail-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="nmv-rail-scroll" onScroll={onScroll}>
          <p>Scroll inside this panel to watch the reading progress rail respond smoothly.</p>
          <p>Built with pure React state and zero heavy scroll-jacking libraries.</p>
          <p>Works nicely on documentation pages, blog posts, and long landing pages.</p>
          <p>You reached the bottom of the sample article container.</p>
        </div>
        <div className="nmv-rail-foot">
          <span>Reading progress</span>
          <span>{pct}%</span>
        </div>
      </div>
    </>
  );
}
