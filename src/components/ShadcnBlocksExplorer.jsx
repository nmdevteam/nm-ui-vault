import React, { useEffect, useMemo, useState } from 'react';
import BlockPreview from './BlockPreview.jsx';

const GROUPS = [
  { id: 'all', label: 'All Blocks', icon: 'bx-grid-alt' },
  { id: 'dashboards', label: 'Dashboards', icon: 'bx-bar-chart-square' },
  { id: 'sidebars', label: 'Sidebars', icon: 'bx-dock-left' },
  { id: 'auth', label: 'Login & Signup', icon: 'bx-lock-alt' },
  { id: 'charts', label: 'Charts', icon: 'bx-line-chart' }
];

function BlockModal({ item, onClose, onCopy }) {
  const [tab, setTab] = useState('preview');
  const [fileIdx, setFileIdx] = useState(0);

  useEffect(() => {
    setTab('preview');
    setFileIdx(0);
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

  const activeFile = item.files[fileIdx] || item.files[0];

  const downloadFile = () => {
    try {
      const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = activeFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onCopy(null, `Downloaded ${activeFile.name}`);
    } catch {
      onCopy(activeFile.content, `Copied ${activeFile.name}`);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="block-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <h2 id="block-modal-title">{item.title}</h2>
            <div className="modal-folder">
              {item.folder} • {item.fileCount} file(s) • {item.totalLines} lines • MIT
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close inspector">
            <i className="bx bx-x" aria-hidden="true" />
          </button>
        </div>

        <div className="modal-toolbar">
          <div className="tab-group" role="tablist" aria-label="Block inspector tabs">
            {[
              { id: 'preview', label: 'Preview', icon: 'bx-play-circle' },
              { id: 'code', label: 'Source Files', icon: 'bx-code-alt' },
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

          <button
            type="button"
            className="mini-btn"
            onClick={() => onCopy(item.installCmd, `Copied: ${item.installCmd}`)}
          >
            <i className="bx bx-terminal" aria-hidden="true" /> Copy CLI
          </button>
        </div>

        <div className="modal-body">
          {tab === 'preview' && (
            <div className="workbench-stage bg-dark">
              <BlockPreview item={item} compact={false} />
            </div>
          )}

          {tab === 'code' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {item.files.length > 1 && (
                <div className="tab-group" role="tablist" aria-label="Block files">
                  {item.files.map((f, idx) => (
                    <button
                      key={f.path}
                      type="button"
                      role="tab"
                      aria-selected={fileIdx === idx}
                      className={`stage-tab ${fileIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setFileIdx(idx)}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              )}
              <pre className="code-box">
                <code>{activeFile.content}</code>
              </pre>
            </div>
          )}

          {tab === 'cli' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <p style={{ margin: '0 0 0.45rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  Install entire block with the official shadcn CLI:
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
                    Required shadcn/ui primitives:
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
                Copy this AI prompt to regenerate or customize {item.title}:
              </p>
              <p style={{ margin: 0 }}>{item.prompt}</p>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="mini-btn"
            onClick={() => onCopy(item.prompt, 'AI prompt copied')}
          >
            <i className="bx bxs-magic-wand" aria-hidden="true" /> Copy Prompt
          </button>

          <div className="tab-group">
            <button type="button" className="mini-btn" onClick={downloadFile}>
              <i className="bx bx-download" aria-hidden="true" /> Download {activeFile.name}
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => onCopy(activeFile.content, `${activeFile.name} copied`)}
            >
              <i className="bx bx-copy" aria-hidden="true" /> Copy File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShadcnBlocksExplorer({ onCopy, onLoadedCount }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setStatus('loading');
      try {
        const res = await fetch('./shadcn-blocks.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        setItems(list);
        onLoadedCount?.(list.length);
        setStatus('ready');
      } catch {
        if (active) setStatus('error');
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [onLoadedCount]);

  const counts = useMemo(() => {
    const map = { all: items.length };
    for (const item of items) {
      map[item.group] = (map[item.group] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (group !== 'all' && item.group !== group) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [items, group, query]);

  if (status === 'loading') {
    return (
      <div className="empty-state">
        <i className="bx bx-loader-alt bx-spin" aria-hidden="true" />
        <h3>Loading 97 official MIT shadcn/ui blocks…</h3>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="empty-state">
        <i className="bx bx-error-circle" aria-hidden="true" />
        <h3>Could not load shadcn/ui blocks catalog</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Browse directly inside <code>src/library/shadcn-blocks/</code> on GitHub.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="explorer" style={{ paddingTop: '0.5rem' }}>
        <aside className="sidebar" aria-label="shadcn/ui block categories">
          <p className="sidebar-title">Blocks (MIT)</p>
          <div className="cat-list">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`cat-btn ${group === g.id ? 'is-active' : ''}`}
                onClick={() => setGroup(g.id)}
              >
                <span className="cat-btn-left">
                  <i className={`bx ${g.icon}`} aria-hidden="true" />
                  <span>{g.label}</span>
                </span>
                <span className="cat-count">{counts[g.id] || 0}</span>
              </button>
            ))}
          </div>
        </aside>

        <div>
          <div className="toolbar">
            <div className="search-wrap">
              <i className="bx bx-search" aria-hidden="true" />
              <input
                type="search"
                className="search-input"
                placeholder="Search dashboards, sidebars, login, charts..."
                aria-label="Search shadcn/ui blocks"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="result-meta" aria-live="polite">
              Showing {filtered.length} of {items.length} official MIT blocks
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid">
              {filtered.map((item) => (
                <article className="specimen shadcn-card" key={item.id}>
                  <div className="specimen-head">
                    <span className="specimen-path" title={item.folder}>
                      <i className="bx bx-folder" aria-hidden="true" /> shadcn-blocks/{item.name}/
                    </span>
                    <span>{item.fileCount}F</span>
                  </div>

                  <div className="specimen-stage specimen-stage-sm">
                    <BlockPreview item={item} compact />
                  </div>

                  <div className="specimen-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <h3>{item.title}</h3>
                      <span className="brand-tag">MIT</span>
                    </div>

                    <p>{item.description}</p>

                    <div className="shadcn-cli-line">
                      <code>{item.installCmd}</code>
                      <button
                        type="button"
                        className="cli-copy-btn"
                        aria-label={`Copy install command for ${item.title}`}
                        onClick={() => onCopy(item.installCmd, `Copied: ${item.installCmd}`)}
                      >
                        <i className="bx bx-copy" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="specimen-actions">
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => onCopy(item.files[0].content, `${item.files[0].name} copied`)}
                      >
                        <i className="bx bx-code-alt" aria-hidden="true" />
                        Code
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => onCopy(item.prompt, `${item.title} prompt copied`)}
                      >
                        <i className="bx bxs-magic-wand" aria-hidden="true" />
                        Prompt
                      </button>
                      <button
                        type="button"
                        className="mini-btn is-primary"
                        onClick={() => setSelected(item)}
                      >
                        <i className="bx bx-expand-alt" aria-hidden="true" />
                        Inspect ({item.fileCount})
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="bx bx-folder-open" aria-hidden="true" />
              <h3>No matching blocks</h3>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setQuery('');
                  setGroup('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <BlockModal item={selected} onClose={() => setSelected(null)} onCopy={onCopy} />
    </>
  );
}
