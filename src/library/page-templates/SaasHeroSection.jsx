import React from 'react';

const STYLES = `
.nmv-hero-tpl {
  width: 100%;
  padding: 1.8rem 1.4rem;
  border-radius: 16px;
  background: radial-gradient(circle at 85% 15%, rgba(6, 182, 212, 0.2), transparent 50%),
              linear-gradient(155deg, #0b1220 0%, #070b14 100%);
  border: 1px solid rgba(56, 189, 248, 0.22);
  color: #f8fafc;
  text-align: left;
}
.nmv-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: #38bdf8;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  margin-bottom: 0.9rem;
}
.nmv-hero-tpl h3 {
  margin: 0 0 0.55rem;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: clamp(1.3rem, 2.6vw, 1.9rem);
  line-height: 1.12;
  letter-spacing: -0.03em;
}
.nmv-hero-tpl p {
  margin: 0 0 1.1rem;
  font-size: 0.86rem;
  color: #94a3b8;
  max-width: 48ch;
  line-height: 1.55;
}
.nmv-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
.nmv-hero-primary {
  padding: 0.58rem 1rem;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #0891b2);
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}
.nmv-hero-ghost {
  padding: 0.58rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: transparent;
  color: #e2e8f0;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}
`;

export default function SaasHeroSection({
  badge = 'V2.0 RELEASE',
  headline = 'Launch modern web apps in hours, not sprints.',
  copy = 'A responsive, high-contrast SaaS hero template with semantic markup, clear CTA hierarchy, and zero bloated runtime dependencies.'
}) {
  return (
    <>
      <style>{STYLES}</style>
      <section className="nmv-hero-tpl" aria-label="Sample SaaS hero section">
        <span className="nmv-hero-kicker">
          <i className="bx bx-bolt-circle" aria-hidden="true" />
          {badge}
        </span>
        <h3>{headline}</h3>
        <p>{copy}</p>
        <div className="nmv-hero-actions">
          <button type="button" className="nmv-hero-primary">Start Free</button>
          <button type="button" className="nmv-hero-ghost">View Live Demo</button>
        </div>
      </section>
    </>
  );
}
