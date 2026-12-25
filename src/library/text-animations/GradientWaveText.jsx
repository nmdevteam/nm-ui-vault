import React from 'react';

const STYLES = `
.nmv-grad-wave {
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: clamp(1.85rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.1;
  text-align: center;
  margin: 0;
  background-image: linear-gradient(
    110deg,
    #3b82f6 0%,
    #06b6d4 25%,
    #a5f3fc 48%,
    #6366f1 72%,
    #3b82f6 100%
  );
  background-size: 240% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: nmv-wave-shift 6s linear infinite;
}
@keyframes nmv-wave-shift {
  from {
    background-position: 0% center;
  }
  to {
    background-position: 240% center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nmv-grad-wave {
    animation: none;
  }
}
`;

export default function GradientWaveText({
  text = 'Luminous Motion Craft'
}) {
  return (
    <>
      <style>{STYLES}</style>
      <h2 className="nmv-grad-wave">{text}</h2>
    </>
  );
}
