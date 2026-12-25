import React, { useEffect, useState } from 'react';

export default function InspectorModal({ item, onClose, onCopy, onPrev, onNext }) {
  const [tab, setTab] = useState('preview');
  const [canvasTheme, setCanvasTheme] = useState('dark');
  const [viewport, setViewport] = useState('desktop');
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    setTab('preview');
    setReplayKey((k) => k + 1);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const Preview = item.component;

  const downloadFile = () => {
    try {
      const blob = new Blob([item.code], { type: 'text/javascript;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${item.name}.jsx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onCopy(null, `Downloaded ${item.name}.jsx`);
    } catch {
      onCopy(item.code, 'Copied code instead of download');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <h2 id="inspector-title">{item.title}</h2>
            <div className="modal-folder">{item.folder}</div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close inspector"
          >
            <i className="bx bx-x" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-toolbar">
          <div className="tab-group" role="tablist" aria-label="Inspector view">
            {[
              { id: 'preview', label: 'Preview', icon: 'bx-play-circle' },
              { id: 'code', label: 'Source Code', icon: 'bx-code-alt' },
              { id: 'prompt', label: 'AI Prompt', icon: 'bxs-magic-wand' },
              { id: 'usage', label: 'Usage', icon: 'bx-terminal' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`stage-tab ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                <i className={`bx ${t.icon}`} aria-hidden="true" /> {t.label}
              </button>
            ))}
          </div>

          {tab === 'preview' && (
            <div className="tab-group">
              <button
                type="button"
                className="mini-btn"
                onClick={() => setReplayKey((k) => k + 1)}
              >
                <i className="bx bx-refresh" aria-hidden="true" /> Replay
              </button>
              <button
                type="button"
                className="mini-btn"
                onClick={() => setCanvasTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              >
                <i className={`bx ${canvasTheme === 'dark' ? 'bx-sun' : 'bx-moon'}`} aria-hidden="true" />
                {canvasTheme === 'dark' ? 'Light bg' : 'Dark bg'}
              </button>
              <button
                type="button"
                className="mini-btn"
                onClick={() => setViewport((v) => (v === 'desktop' ? 'mobile' : 'desktop'))}
              >
                <i className={`bx ${viewport === 'desktop' ? 'bx-mobile' : 'bx-desktop'}`} aria-hidden="true" />
                {viewport === 'desktop' ? 'Mobile' : 'Desktop'}
              </button>
            </div>
          )}
        </div>

        <div className="modal-body">
          {tab === 'preview' && (
            <div
              className={`workbench-stage bg-${canvasTheme} ${
                viewport === 'mobile' ? 'vp-mobile' : ''
              }`}
            >
              <Preview key={replayKey} />
            </div>
          )}

          {tab === 'code' && (
            <pre className="code-box">
              <code>{item.code}</code>
            </pre>
          )}

          {tab === 'prompt' && (
            <div className="prompt-box">
              <p style={{ margin: '0 0 0.75rem', fontWeight: 600 }}>
                Copy &amp; paste this prompt into your AI coding assistant to regenerate or customize {item.name}:
              </p>
              <p style={{ margin: 0 }}>{item.prompt}</p>
            </div>
          )}

          {tab === 'usage' && (
            <div>
              <p style={{ marginTop: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Drop <code>{item.name}.jsx</code> into your React, Vite, or Next.js project and import it directly — zero extra packages needed:
              </p>
              <pre className="code-box">
                <code>{item.usage}</code>
              </pre>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <div className="tab-group">
            <button type="button" className="mini-btn" onClick={onPrev}>
              <i className="bx bx-chevron-left" aria-hidden="true" /> Prev
            </button>
            <button type="button" className="mini-btn" onClick={onNext}>
              Next <i className="bx bx-chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div className="tab-group">
            <button
              type="button"
              className="mini-btn"
              onClick={() => onCopy(item.prompt, 'AI prompt copied')}
            >
              <i className="bx bxs-magic-wand" aria-hidden="true" /> Copy Prompt
            </button>
            <button type="button" className="mini-btn" onClick={downloadFile}>
              <i className="bx bx-download" aria-hidden="true" /> Download .jsx
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => onCopy(item.code, `${item.name}.jsx copied`)}
            >
              <i className="bx bx-copy" aria-hidden="true" /> Copy Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
