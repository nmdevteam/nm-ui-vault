import React, { useState } from 'react';

export default function ShadcnUiPreview({ item }) {
  const [checked, setChecked] = useState(true);
  const [openAcc, setOpenAcc] = useState(true);
  const [tab, setTab] = useState(0);
  const [val, setVal] = useState(64);
  const n = item?.name || '';

  if (n.includes('button')) {
    return (
      <div className="up-row">
        <span className="up-btn is-pri">Primary</span>
        <span className="up-btn is-out">Outline</span>
        <span className="up-btn is-ghost">Ghost</span>
      </div>
    );
  }
  if (n === 'badge' || n === 'kbd' || n === 'marker') {
    return (
      <div className="up-row">
        <span className="up-badge">MIT</span>
        <span className="up-badge is-alt">v4.0</span>
        <kbd className="up-kbd">Ctrl K</kbd>
      </div>
    );
  }
  if (n === 'switch' || n === 'checkbox' || n === 'toggle' || n === 'toggle-group' || n === 'radio-group') {
    return (
      <button type="button" className="up-toggle-row" onClick={() => setChecked((c) => !c)}>
        <span className={`up-switch ${checked ? 'is-on' : ''}`}><span /></span>
        <span>{checked ? 'Enabled' : 'Disabled'}</span>
      </button>
    );
  }
  if (n === 'progress' || n === 'slider') {
    return (
      <div className="up-col" style={{ width: '80%' }}>
        <div className="up-prog-track"><div className="up-prog-fill" style={{ width: `${val}%` }} /></div>
        <input
          type="range"
          min="10"
          max="100"
          value={val}
          aria-label="Preview value"
          onChange={(e) => setVal(Number(e.target.value))}
          className="up-range"
        />
      </div>
    );
  }
  if (n === 'tabs' || n === 'breadcrumb' || n === 'pagination' || n === 'navigation-menu' || n === 'menubar') {
    return (
      <div className="up-tabs">
        {['Overview', 'Code', 'API'].map((label, i) => (
          <button
            key={label}
            type="button"
            className={tab === i ? 'is-on' : ''}
            onClick={() => setTab(i)}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }
  if (n === 'accordion' || n === 'collapsible') {
    return (
      <div className="up-acc">
        <button type="button" className="up-acc-head" onClick={() => setOpenAcc((o) => !o)}>
          <span>Is it MIT licensed?</span>
          <i className={`bx ${openAcc ? 'bx-chevron-up' : 'bx-chevron-down'}`} />
        </button>
        {openAcc && <div className="up-acc-body">Yes — copy &amp; customize freely.</div>}
      </div>
    );
  }
  if (n === 'alert' || n === 'alert-dialog' || n === 'sonner') {
    return (
      <div className="up-alert">
        <i className="bx bx-info-circle" />
        <div><strong>Heads up</strong><span>Saved to your workspace.</span></div>
      </div>
    );
  }
  if (n === 'avatar') {
    return (
      <div className="up-row">
        <span className="up-ava">NM</span>
        <span className="up-ava is-c">UI</span>
        <span className="up-ava is-p">DX</span>
      </div>
    );
  }
  if (n.includes('input') || n === 'textarea' || n === 'select' || n === 'combobox' || n === 'field' || n === 'form' || n === 'label' || n === 'native-select') {
    return (
      <div className="up-col" style={{ width: '84%' }}>
        <span className="up-lbl">{item.title}</span>
        <div className="up-input">{n === 'input-otp' ? '4 • 8 • 2 • 9' : 'Enter value…'}</div>
      </div>
    );
  }
  if (n === 'table') {
    return (
      <div className="up-table">
        <div className="is-head"><span>Name</span><span>License</span></div>
        <div><span>Button</span><span>MIT</span></div>
        <div><span>Card</span><span>MIT</span></div>
      </div>
    );
  }
  if (n === 'skeleton' || n === 'spinner') {
    return (
      <div className="up-row" style={{ gap: '0.75rem' }}>
        {n === 'spinner' ? (
          <i className="bx bx-loader-alt bx-spin" style={{ fontSize: '1.6rem', color: '#38bdf8' }} />
        ) : (
          <div className="up-col" style={{ width: 170 }}>
            <div className="up-skel w80" />
            <div className="up-skel w55" />
          </div>
        )}
      </div>
    );
  }
  if (n === 'calendar') {
    return (
      <div className="up-cal">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={i === 9 ? 'is-on' : ''}>{i + 1}</span>
        ))}
      </div>
    );
  }
  if (n === 'card' || n === 'hover-card' || n === 'item' || n === 'empty') {
    return (
      <div className="up-card">
        <strong>{item.title}</strong>
        <span>Composable shadcn/ui surface.</span>
      </div>
    );
  }
  if (n === 'dialog' || n === 'drawer' || n === 'sheet' || n === 'popover' || n === 'tooltip' || n === 'command' || n === 'context-menu' || n === 'dropdown-menu') {
    return (
      <div className="up-pop">
        <strong>{item.title}</strong>
        <div className="up-pop-item"><i className="bx bx-copy" /> Copy code</div>
        <div className="up-pop-item"><i className="bx bx-terminal" /> CLI install</div>
      </div>
    );
  }
  if (n === 'chart') {
    return (
      <div className="bp-dash-chart" style={{ width: 170, height: 64 }}>
        <span style={{ height: '42%' }} />
        <span style={{ height: '74%' }} />
        <span style={{ height: '55%' }} />
        <span style={{ height: '88%' }} />
        <span style={{ height: '65%' }} />
      </div>
    );
  }
  if (n === 'bubble' || n.includes('message') || n === 'attachment') {
    return (
      <div className="up-col" style={{ width: '82%' }}>
        <div className="up-bubble">Ready to copy this MIT block?</div>
        <div className="up-bubble is-me">Yes! Ship it.</div>
      </div>
    );
  }

  return (
    <div className="up-card">
      <strong>{item.title}</strong>
      <span>Official MIT shadcn/ui primitive</span>
    </div>
  );
}
