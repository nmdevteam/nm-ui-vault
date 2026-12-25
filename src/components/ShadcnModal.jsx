import React, { useEffect, useState } from 'react';
import ShadcnUiPreview from './ShadcnUiPreview.jsx';

export default function ShadcnModal({ item, onClose, onCopy }) {
  const [tab, setTab] = useState('preview');

  useEffect(() => {
    setTab('preview');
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

  const downloadFile = () => {
    try {
      const blob = new Blob([item.code], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.file;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onCopy(null, `Downloaded ${item.file}`);
    } catch {
      onCopy(item.code, 'Copied TSX code instead of download');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shadcn-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <h2 id="shadcn-modal-title">{item.title}</h2>
            <div className="modal-folder">
              {item.folder} • {item.lines} lines • MIT (shadcn/ui)
            </div>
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
          <div className="tab-group" role="tablist" aria-label="shadcn inspector tabs">
            {[
              { id: 'preview', label: 'Preview', icon: 'bx-play-circle' },
              { id: 'code', label: 'TSX Source', icon: 'bx-code-alt' },
              { id: 'cli', label: 'Install & Deps', icon: 'bx-terminal' },
              { id: 'prompt', label: 'AI Prompt', icon: 'bxs-magic-wand' }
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

          <a
            href={item.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mini-btn"
          >
            <i className="bx bx-link-external" aria-hidden="true" /> Official Docs
          </a>
        </div>

        <div className="modal-body">
          {tab === 'preview' && (
            <div className="workbench-stage bg-dark">
              <ShadcnUiPreview item={item} />
            </div>
          )}

          {tab === 'code' && (
            <pre className="code-box">
              <code>{item.code}</code>
            </pre>
          )}

          {tab === 'cli' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <p style={{ margin: '0 0 0.45rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  Install with official shadcn CLI:
                </p>
                <pre className="code-box">
                  <code>{item.installCmd}</code>
                </pre>
              </div>
              {item.dependencies.length > 0 && (
                <div>
                  <p style={{ margin: '0 0 0.4rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    NPM dependencies:
                  </p>
                  <div className="dep-row">
                    {item.dependencies.map((d) => (
                      <span className="dep-pill" key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              )}
              {item.registryDependencies.length > 0 && (
                <div>
                  <p style={{ margin: '0 0 0.4rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Registry dependencies:
                  </p>
                  <div className="dep-row">
                    {item.registryDependencies.map((d) => (
                      <span className="dep-pill" key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'prompt' && (
            <div className="prompt-box">
              <p style={{ margin: '0 0 0.7rem', fontWeight: 600 }}>
                Copy this prompt into your AI assistant to build or customize {item.title}:
              </p>
              <p style={{ margin: 0 }}>{item.prompt}</p>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="mini-btn"
            onClick={() => onCopy(item.installCmd, 'CLI install command copied')}
          >
            <i className="bx bx-terminal" aria-hidden="true" /> Copy CLI
          </button>

          <div className="tab-group">
            <button
              type="button"
              className="mini-btn"
              onClick={() => onCopy(item.prompt, 'AI prompt copied')}
            >
              <i className="bx bxs-magic-wand" aria-hidden="true" /> Copy Prompt
            </button>
            <button type="button" className="mini-btn" onClick={downloadFile}>
              <i className="bx bx-download" aria-hidden="true" /> Download .tsx
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => onCopy(item.code, `${item.file} copied`)}
            >
              <i className="bx bx-copy" aria-hidden="true" /> Copy TSX
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
