import React, { useEffect, useMemo, useState } from 'react';
import ShadcnModal from './ShadcnModal.jsx';
import ShadcnUiPreview from './ShadcnUiPreview.jsx';

const GROUPS = [
  { id: 'all', label: 'All Components', icon: 'bx-grid-alt' },
  { id: 'inputs-controls', label: 'Inputs & Controls', icon: 'bx-slider-alt' },
  { id: 'overlays-feedback', label: 'Overlays & Feedback', icon: 'bx-message-square-detail' },
  { id: 'navigation', label: 'Navigation', icon: 'bx-compass' },
  { id: 'data-display', label: 'Data Display', icon: 'bx-table' },
  { id: 'primitives', label: 'Primitives', icon: 'bx-cube' }
];

export default function ShadcnExplorer({ onCopy, onLoadedCount }) {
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
        const res = await fetch('./shadcn-catalog.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!active) return;
        setItems(Array.isArray(data) ? data : []);
        onLoadedCount?.(Array.isArray(data) ? data.length : 0);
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
        item.dependencies.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [items, group, query]);

  if (status === 'loading') {
    return (
      <div className="empty-state">
        <i className="bx bx-loader-alt bx-spin" aria-hidden="true" />
        <h3>Loading official MIT shadcn/ui catalog…</h3>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="empty-state">
        <i className="bx bx-error-circle" aria-hidden="true" />
        <h3>Could not load shadcn/ui catalog</h3>
        <p style={{ color: 'var(--text-muted)' }}>
          Check your connection or browse directly inside <code>src/library/shadcn-ui/</code> on GitHub.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="explorer" style={{ paddingTop: '0.5rem' }}>
        <aside className="sidebar" aria-label="shadcn/ui component groups">
          <p className="sidebar-title">shadcn/ui (MIT)</p>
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
                placeholder="Search shadcn/ui components or deps..."
                aria-label="Search shadcn/ui components"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="result-meta" aria-live="polite">
              Showing {filtered.length} of {items.length} official MIT components
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid">
              {filtered.map((item) => (
                <article className="specimen shadcn-card" key={item.id}>
                  <div className="specimen-head">
                    <span className="specimen-path" title={item.folder}>
                      <i className="bx bx-file" aria-hidden="true" /> shadcn-ui/{item.file}
                    </span>
                    <span>{item.lines}L</span>
                  </div>

                  <div className="specimen-stage specimen-stage-xs">
                    <ShadcnUiPreview item={item} />
                  </div>

                  <div className="specimen-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <h3>{item.title}</h3>
                      <span className="brand-tag">MIT</span>
                    </div>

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

                    {item.dependencies.length > 0 && (
                      <div className="dep-row">
                        {item.dependencies.slice(0, 3).map((d) => (
                          <span className="dep-pill" key={d}>{d}</span>
                        ))}
                        {item.dependencies.length > 3 && (
                          <span className="dep-pill">+{item.dependencies.length - 3}</span>
                        )}
                      </div>
                    )}

                    <div className="specimen-actions">
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => onCopy(item.code, `${item.file} source copied`)}
                      >
                        <i className="bx bx-code-alt" aria-hidden="true" />
                        TSX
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
                        View Code
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="bx bx-folder-open" aria-hidden="true" />
              <h3>No matching shadcn/ui components</h3>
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

      <ShadcnModal
        item={selected}
        onClose={() => setSelected(null)}
        onCopy={onCopy}
      />
    </>
  );
}
