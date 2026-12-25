import React, { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import SpecimenCard from './components/SpecimenCard.jsx';
import InspectorModal from './components/InspectorModal.jsx';
import ShadcnExplorer from './components/ShadcnExplorer.jsx';
import ShadcnBlocksExplorer from './components/ShadcnBlocksExplorer.jsx';
import { CATEGORIES, COMPONENTS } from './data/catalog.js';

const HERO_DEMOS = [
  'split-reveal-text',
  'constellation-canvas-bg',
  'tilt-prism-card',
  'floating-dock-nav'
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('nmv-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeCat, setActiveCat] = useState('all');
  const [libraryMode, setLibraryMode] = useState('interactive');
  const [shadcnCount, setShadcnCount] = useState(61);
  const [blocksCount, setBlocksCount] = useState(97);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [heroDemoId, setHeroDemoId] = useState(HERO_DEMOS[0]);
  const [toast, setToast] = useState('');
  const searchRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('nmv-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsers
    }
  }, [theme]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  };

  const handleCopy = async (text, msg) => {
    if (text === null) {
      showToast(msg);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(msg);
      } catch {
        showToast('Copy failed — open Inspect to select text');
      }
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENTS.filter((item) => {
      const catMatch = activeCat === 'all' || item.category === activeCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCat, query]);

  const counts = useMemo(() => {
    const map = { all: COMPONENTS.length };
    for (const c of COMPONENTS) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, []);

  const heroItem = COMPONENTS.find((c) => c.id === heroDemoId) || COMPONENTS[0];
  const HeroPreview = heroItem.component;

  const shiftSelected = (delta) => {
    if (!selected) return;
    const pool = filtered.length > 0 ? filtered : COMPONENTS;
    const idx = pool.findIndex((i) => i.id === selected.id);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    setSelected(pool[nextIdx]);
  };

  return (
    <div id="top">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onFocusSearch={() => searchRef.current?.focus()}
        totalCount={COMPONENTS.length + shadcnCount + blocksCount}
      />

      <main id="main-content">
        <section className="hero" aria-label="Hero showcase">
          <div>
            <span className="hero-badge">
              <i className="bx bx-badge-check" aria-hidden="true" />
              100% ORIGINAL • PURE MIT LICENSE
            </span>
            <h1>
              React UI components with{' '}
              <span className="hero-gradient">live preview &amp; AI prompts.</span>
            </h1>
            <p className="hero-copy">
              Browse {COMPONENTS.length} live-animated original React components,{' '}
              {shadcnCount} official MIT <code>shadcn/ui</code> primitives, and{' '}
              {blocksCount} full page blocks (dashboards, sidebars, login/signup, charts) —{' '}
              <strong>{COMPONENTS.length + shadcnCount + blocksCount} total</strong> with exact
              source code, CLI install commands, and AI build prompts.
            </p>
            <div className="hero-cta-row">
              <a href="#vault" className="btn-primary">
                <i className="bx bx-grid-alt" aria-hidden="true" />
                Browse Library
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  handleCopy(
                    'git clone https://github.com/nmdevteam/nm-ui-vault.git',
                    'Clone command copied'
                  )
                }
              >
                <i className="bx bx-terminal" aria-hidden="true" />
                Copy git clone
              </button>
            </div>
          </div>

          <div className="hero-stage" aria-label="Interactive hero specimen preview">
            <div className="hero-stage-head">
              <span>{heroItem.folder}</span>
              <button
                type="button"
                className="mini-btn"
                onClick={() => setSelected(heroItem)}
              >
                <i className="bx bx-code-alt" aria-hidden="true" /> Open Workbench
              </button>
            </div>
            <div className="hero-stage-canvas">
              <HeroPreview key={heroItem.id} />
            </div>
            <div className="hero-stage-tabs" role="tablist" aria-label="Hero preview switcher">
              {HERO_DEMOS.map((id) => {
                const demo = COMPONENTS.find((c) => c.id === id);
                if (!demo) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={heroDemoId === id}
                    className={`stage-tab ${heroDemoId === id ? 'is-active' : ''}`}
                    onClick={() => setHeroDemoId(id)}
                  >
                    {demo.name.replace(/(Text|Bg|Card|Nav)$/, '')}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <div id="vault" className="mode-switch-bar" role="tablist" aria-label="Library collection">
          <div className="mode-tabs">
            <button
              type="button"
              role="tab"
              aria-selected={libraryMode === 'interactive'}
              className={`mode-tab ${libraryMode === 'interactive' ? 'is-active' : ''}`}
              onClick={() => setLibraryMode('interactive')}
            >
              <i className="bx bx-play-circle" aria-hidden="true" />
              Interactive Lab ({COMPONENTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={libraryMode === 'shadcn'}
              className={`mode-tab ${libraryMode === 'shadcn' ? 'is-active' : ''}`}
              onClick={() => setLibraryMode('shadcn')}
            >
              <i className="bx bx-cube" aria-hidden="true" />
              shadcn/ui UI ({shadcnCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={libraryMode === 'blocks'}
              className={`mode-tab ${libraryMode === 'blocks' ? 'is-active' : ''}`}
              onClick={() => setLibraryMode('blocks')}
            >
              <i className="bx bx-layout" aria-hidden="true" />
              shadcn Blocks ({blocksCount})
            </button>
          </div>
          <span className="result-meta">
            All {COMPONENTS.length + shadcnCount + blocksCount} items are pure MIT open source
          </span>
        </div>

        {libraryMode === 'interactive' ? (
        <section className="explorer" aria-label="Component vault explorer">
          <aside className="sidebar" aria-label="Component categories">
            <p className="sidebar-title">Repository Folders</p>
            <div className="cat-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-btn ${activeCat === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveCat(cat.id)}
                >
                  <span className="cat-btn-left">
                    <i className={`bx ${cat.icon}`} aria-hidden="true" />
                    <span>{cat.label}</span>
                  </span>
                  <span className="cat-count">{counts[cat.id] || 0}</span>
                </button>
              ))}
            </div>
          </aside>

          <div>
            <div className="toolbar">
              <div className="search-wrap">
                <i className="bx bx-search" aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  className="search-input"
                  placeholder="Search components, tags, or folders..."
                  aria-label="Search components, tags, or folders"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="result-meta" aria-live="polite">
                Showing {filtered.length} of {COMPONENTS.length} items
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="grid">
                {filtered.map((item) => (
                  <SpecimenCard
                    key={item.id}
                    item={item}
                    onInspect={setSelected}
                    onCopy={handleCopy}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="bx bx-folder-open" aria-hidden="true" />
                <h3>No matching components</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Try a broader keyword or reset your folder filter.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setQuery('');
                    setActiveCat('all');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>
        ) : libraryMode === 'shadcn' ? (
          <ShadcnExplorer onCopy={handleCopy} onLoadedCount={setShadcnCount} />
        ) : (
          <ShadcnBlocksExplorer onCopy={handleCopy} onLoadedCount={setBlocksCount} />
        )}

        <section className="info-section" aria-label="Folder structure and resources">
          <div className="info-card">
            <h2>
              <i className="bx bx-folder" aria-hidden="true" /> Clean Folder Structure
            </h2>
            <p>
              Every component is a self-contained single JSX file with scoped CSS — drop any file
              into your React, Vite, or Next.js project with zero extra dependencies.
            </p>
            <pre className="folder-pre">
{`src/library/
├── text-animations/    (4 files)
├── backgrounds/        (4 files)
├── cards-effects/      (4 files)
├── buttons-ui/         (4 files)
├── navigation-layout/  (3 files)
├── page-templates/     (3 files)
├── shadcn-ui/          (61 official MIT TSX + LICENSE.md)
├── shadcn-blocks/      (97 dashboards, sidebars, auth, charts)
└── index.js            (barrel export)`}
            </pre>
          </div>

          <div className="info-card">
            <h2>
              <i className="bx bx-link-external" aria-hidden="true" /> License &amp; External Resources
            </h2>
            <p>
              Original components in <strong>NM UI Vault</strong> are authored by{' '}
              <strong>nmdevteam</strong> (MIT), and the <code>src/library/shadcn-ui/</code>{' '}
              collection mirrors official MIT-licensed{' '}
              <a
                href="https://ui.shadcn.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-2)', fontWeight: 600 }}
              >
                shadcn/ui
              </a>{' '}
              components with its original <code>LICENSE.md</code> notice preserved.
            </p>
            <p>
              Looking for even more inspiration? Visit the official{' '}
              <a
                href="https://reactbits.dev/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-2)', fontWeight: 600 }}
              >
                React Bits (reactbits.dev)
              </a>{' '}
              directly (note: React Bits uses MIT + Commons Clause — no source files from React
              Bits are copied or redistributed inside this repository).
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        Built with care by{' '}
        <a href="https://github.com/nmdevteam" target="_blank" rel="noopener noreferrer">
          nmdevteam
        </a>{' '}
        • MIT Open Source • Hosted on GitHub Pages
      </footer>

      <InspectorModal
        item={selected}
        onClose={() => setSelected(null)}
        onCopy={handleCopy}
        onPrev={() => shiftSelected(-1)}
        onNext={() => shiftSelected(1)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <i className="bx bx-check-circle" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
