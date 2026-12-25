import React from 'react';

export default function Navbar({ theme, onToggleTheme, onFocusSearch, totalCount }) {
  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a href="#top" className="brand" aria-label="NM UI Vault home">
          <span className="brand-mark" aria-hidden="true">NM</span>
          <span>NM UI Vault</span>
          <span className="brand-tag">{totalCount} MIT</span>
        </a>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onFocusSearch}
            aria-label="Search components"
          >
            <i className="bx bx-search" aria-hidden="true" />
            <span className="hide-mobile">Search</span>
            <kbd className="hide-mobile">Ctrl K</kbd>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <i className={`bx ${theme === 'dark' ? 'bx-sun' : 'bx-moon'}`} aria-hidden="true" />
            <span className="hide-mobile">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href="https://github.com/nmdevteam/nm-ui-vault"
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="View repository on GitHub"
          >
            <i className="bx bxl-github" aria-hidden="true" />
            <span className="hide-mobile">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
