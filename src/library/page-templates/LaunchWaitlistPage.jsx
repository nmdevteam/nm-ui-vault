import React, { useState } from 'react';

const STYLES = `
.nmv-wait-card {
  width: 100%;
  max-width: 340px;
  padding: 1.4rem;
  border-radius: 16px;
  background: linear-gradient(160deg, #0f1b33, #070b14);
  border: 1px solid rgba(56, 189, 248, 0.26);
  color: #f8fafc;
  text-align: center;
}
.nmv-wait-card h3 {
  margin: 0 0 0.35rem;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  font-size: 1.2rem;
}
.nmv-wait-card p {
  margin: 0 0 1rem;
  font-size: 0.82rem;
  color: #94a3b8;
}
.nmv-wait-form {
  display: flex;
  gap: 0.45rem;
}
.nmv-wait-input {
  flex: 1;
  min-width: 0;
  padding: 0.56rem 0.75rem;
  border-radius: 9px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: rgba(15, 23, 42, 0.8);
  color: #f8fafc;
  font-size: 0.82rem;
}
.nmv-wait-btn {
  padding: 0.56rem 0.9rem;
  border-radius: 9px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  color: #fff;
  font-weight: 600;
  font-size: 0.82rem;
  cursor: pointer;
}
.nmv-wait-msg {
  margin-top: 0.65rem;
  font-size: 0.78rem;
  color: #22d3ee;
}
.nmv-wait-err {
  margin-top: 0.65rem;
  font-size: 0.78rem;
  color: #fca5a5;
}
`;

export default function LaunchWaitlistPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      return;
    }
    setStatus('done');
    setEmail('');
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="nmv-wait-card">
        <h3>Join Early Access</h3>
        <p>Get new MIT React components and AI prompt packs in your inbox.</p>
        <form className="nmv-wait-form" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            className="nmv-wait-input"
            placeholder="you@domain.com"
            aria-label="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />
          <button type="submit" className="nmv-wait-btn">Join</button>
        </form>
        {status === 'done' && (
          <div className="nmv-wait-msg" role="status">
            Saved locally — connect your email API to go live.
          </div>
        )}
        {status === 'error' && (
          <div className="nmv-wait-err" role="alert">
            Enter a valid email address.
          </div>
        )}
      </div>
    </>
  );
}
