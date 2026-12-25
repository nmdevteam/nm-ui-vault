import React, { useMemo } from 'react';

const STYLES = `
.nmv-split-wrap {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.28em;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: clamp(1.75rem, 3.6vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  text-align: center;
}
.nmv-split-word {
  display: inline-flex;
  overflow: hidden;
  padding-bottom: 0.08em;
}
.nmv-split-char {
  display: inline-block;
  transform: translateY(115%);
  opacity: 0;
  animation: nmv-split-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes nmv-split-up {
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-split-char {
    transform: none;
    opacity: 1;
    animation: none;
  }
}
`;

export default function SplitRevealText({
  text = 'Build interfaces that move',
  staggerMs = 28,
  color = 'inherit',
  accentWord = 'move',
  accentColor = '#38bdf8'
}) {
  const words = useMemo(() => String(text).split(' '), [text]);
  let charIndex = 0;

  return (
    <>
      <style>{STYLES}</style>
      <h2 className="nmv-split-wrap" style={{ color }} aria-label={text}>
        {words.map((word, wIdx) => {
          const isAccent = word.toLowerCase() === String(accentWord).toLowerCase();
          return (
            <span className="nmv-split-word" key={`${word}-${wIdx}`} aria-hidden="true">
              {word.split('').map((char, cIdx) => {
                const delay = charIndex * staggerMs;
                charIndex += 1;
                return (
                  <span
                    className="nmv-split-char"
                    key={`${cIdx}-${char}`}
                    style={{
                      animationDelay: `${delay}ms`,
                      color: isAccent ? accentColor : 'inherit'
                    }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          );
        })}
      </h2>
    </>
  );
}
