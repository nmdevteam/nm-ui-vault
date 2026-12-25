import React, { useEffect, useState, useCallback } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';

const STYLES = `
.nmv-cipher-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.nmv-cipher-text {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: clamp(1.35rem, 2.8vw, 2.2rem);
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #e2e8f0;
  background: linear-gradient(90deg, #60a5fa, #22d3ee);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  user-select: none;
  margin: 0;
  text-align: center;
}
.nmv-cipher-hint {
  font-size: 0.78rem;
  color: #94a3b8;
  letter-spacing: 0.02em;
}
`;

export default function ScrambleCipherText({
  text = 'OPEN SOURCE LAB',
  speedMs = 30
}) {
  const [display, setDisplay] = useState(text);

  const runScramble = useCallback(() => {
    let frame = 0;
    const total = text.length;
    const timer = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < frame) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(next);
      frame += 0.4;
      if (frame >= total + 1) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [text, speedMs]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return undefined;
    }
    return runScramble();
  }, [runScramble, text]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-cipher-box">
        <p
          className="nmv-cipher-text"
          onMouseEnter={runScramble}
          onClick={runScramble}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && runScramble()}
          aria-label={`Scramble effect text: ${text}`}
        >
          {display}
        </p>
        <span className="nmv-cipher-hint">Hover or click text to re-decode</span>
      </div>
    </>
  );
}
