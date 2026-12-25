import React, { useEffect, useState } from 'react';

const STYLES = `
.nmv-tw-wrap {
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: clamp(1.45rem, 3vw, 2.3rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  text-align: center;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.35em;
}
.nmv-tw-dynamic {
  color: #22d3ee;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  display: inline-flex;
  align-items: center;
  border-right: 2px solid #22d3ee;
  padding-right: 4px;
  min-height: 1.2em;
  animation: nmv-tw-blink 0.9s step-end infinite;
}
@keyframes nmv-tw-blink {
  50% {
    border-color: transparent;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-tw-dynamic {
    animation: none;
  }
}
`;

export default function TypewriterLoopText({
  prefix = 'Ship faster with',
  phrases = ['clean React', 'live previews', 'AI prompts', 'MIT license']
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx % phrases.length];
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTyped(current);
      return undefined;
    }

    let timeout;
    if (!deleting && typed.length < current.length) {
      timeout = window.setTimeout(() => {
        setTyped(current.slice(0, typed.length + 1));
      }, 65);
    } else if (!deleting && typed.length === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 1300);
    } else if (deleting && typed.length > 0) {
      timeout = window.setTimeout(() => {
        setTyped(current.slice(0, typed.length - 1));
      }, 36);
    } else {
      setDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => window.clearTimeout(timeout);
  }, [typed, deleting, phraseIdx, phrases]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-tw-wrap">
        <span>{prefix}</span>
        <span className="nmv-tw-dynamic" aria-live="polite">
          {typed || '\u00A0'}
        </span>
      </div>
    </>
  );
}
