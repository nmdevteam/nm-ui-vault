import React, { useState } from 'react';

const BASE_SERIES = [36, 58, 44, 72, 61, 86, 79];
const ALT_SERIES = [24, 41, 32, 55, 48, 63, 71];

function ChartPreview({ name, compact }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const w = 260;
  const h = 112;
  const pad = 16;

  const isArea = name.startsWith('chart-area-');
  const isBar = name.startsWith('chart-bar-');
  const isLine = name.startsWith('chart-line-');
  const isPie = name.startsWith('chart-pie-');
  const isRadar = name.startsWith('chart-radar-');
  const isRadial = name.startsWith('chart-radial-');
  const isTooltip = name.startsWith('chart-tooltip-');

  const isGradient = name.includes('gradient');
  const isStacked = name.includes('stacked');
  const isStep = name.includes('step');
  const isDots = name.includes('dots');
  const isHorizontal = name.includes('horizontal');
  const isNegative = name.includes('negative');
  const isMultiple = name.includes('multiple') || name.includes('interactive');
  const isDonut = name.includes('donut');
  const isCenterText = name.includes('donut-text') || name.includes('radial-text');
  const isActive = name.includes('active');
  const isLegend = name.includes('legend');
  const isLabels = name.includes('label');

  const mapPoints = (vals) =>
    vals.map((v, i) => ({
      x: pad + (i * (w - pad * 2)) / (vals.length - 1),
      y: h - pad - ((v / 100) * (h - pad * 2))
    }));

  const buildPath = (pts) => {
    if (isStep) {
      return pts
        .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `H ${p.x} V ${p.y}`))
        .join(' ');
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  };

  if (isPie) {
    const cx = 130;
    const cy = 56;
    const r = 36;
    const c = 2 * Math.PI * r;
    const segs = [
      { frac: 0.36, color: '#3b82f6' },
      { frac: 0.28, color: '#06b6d4' },
      { frac: 0.22, color: '#6366f1' },
      { frac: 0.14, color: '#22d3ee' }
    ];
    let offset = 0;
    return (
      <div className={`bp-chart-wrap ${compact ? 'is-compact' : ''}`}>
        <svg viewBox={`0 0 ${w} ${h}`} className="bp-svg" aria-hidden="true">
          {segs.map((seg, i) => {
            const len = seg.frac * c;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={isActive && i === 0 ? r + 3 : r}
                fill="none"
                stroke={seg.color}
                strokeWidth={isDonut ? 14 : 36}
                strokeDasharray={`${len - (name.includes('separator-none') ? 0 : 2)} ${c}`}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
            );
          })}
          {isStacked && (
            <circle cx={cx} cy={cy} r={20} fill="none" stroke="#38bdf8" strokeWidth="8" strokeDasharray="78 130" transform={`rotate(-90 ${cx} ${cy})`} />
          )}
          {isCenterText && (
            <>
              <text x={cx} y={cy - 2} textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">1,284</text>
              <text x={cx} y={cy + 11} textAnchor="middle" fill="#94a3b8" fontSize="8">Visitors</text>
            </>
          )}
        </svg>
        {isLegend && (
          <div className="bp-legend">
            <span><i style={{ background: '#3b82f6' }} />Web</span>
            <span><i style={{ background: '#06b6d4' }} />Mobile</span>
            <span><i style={{ background: '#6366f1' }} />API</span>
          </div>
        )}
      </div>
    );
  }

  if (isRadar) {
    const cx = 130;
    const cy = 56;
    const maxR = 40;
    const vals1 = [0.85, 0.72, 0.9, 0.62, 0.78, 0.68];
    const vals2 = [0.58, 0.88, 0.6, 0.76, 0.54, 0.82];
    const poly = (vals) =>
      vals
        .map((v, i) => {
          const ang = (Math.PI * 2 * i) / vals.length - Math.PI / 2;
          return `${cx + Math.cos(ang) * maxR * v},${cy + Math.sin(ang) * maxR * v}`;
        })
        .join(' ');
    const gridR = [0.35, 0.68, 1];
    return (
      <div className={`bp-chart-wrap ${compact ? 'is-compact' : ''}`}>
        <svg viewBox={`0 0 ${w} ${h}`} className="bp-svg" aria-hidden="true">
          {!name.includes('grid-none') &&
            gridR.map((gr, idx) =>
              name.includes('circle') ? (
                <circle key={idx} cx={cx} cy={cy} r={maxR * gr} fill={name.includes('fill') ? 'rgba(59,130,246,0.06)' : 'none'} stroke="rgba(148,163,184,0.22)" />
              ) : (
                <polygon key={idx} points={poly(vals1.map(() => gr))} fill="none" stroke="rgba(148,163,184,0.22)" />
              )
            )}
          <polygon points={poly(vals1)} fill={name.includes('lines-only') ? 'none' : 'rgba(59,130,246,0.32)'} stroke="#3b82f6" strokeWidth="1.8" />
          {(isMultiple || name.includes('legend')) && (
            <polygon points={poly(vals2)} fill={name.includes('lines-only') ? 'none' : 'rgba(6,182,212,0.26)'} stroke="#06b6d4" strokeWidth="1.8" />
          )}
          {isDots &&
            vals1.map((v, i) => {
              const ang = (Math.PI * 2 * i) / vals1.length - Math.PI / 2;
              return <circle key={i} cx={cx + Math.cos(ang) * maxR * v} cy={cy + Math.sin(ang) * maxR * v} r="2.8" fill="#38bdf8" />;
            })}
        </svg>
      </div>
    );
  }

  if (isRadial) {
    const cx = 130;
    const cy = 58;
    const rings = isStacked ? [36, 26] : [36, 27, 18];
    const pcts = [0.78, 0.56, 0.42];
    const colors = ['#3b82f6', '#06b6d4', '#6366f1'];
    return (
      <div className={`bp-chart-wrap ${compact ? 'is-compact' : ''}`}>
        <svg viewBox={`0 0 ${w} ${h}`} className="bp-svg" aria-hidden="true">
          {rings.map((r, i) => {
            const c = 2 * Math.PI * r;
            return (
              <g key={r}>
                <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="7" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${c * pcts[i]} ${c}`}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              </g>
            );
          })}
          {isCenterText && (
            <text x={cx} y={cy + 4} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">78%</text>
          )}
        </svg>
      </div>
    );
  }

  if (isBar || isTooltip) {
    const vals = isNegative ? [42, -26, 68, -18, 54, 76, -12] : BASE_SERIES;
    const barGap = 8;
    const slotW = (w - pad * 2) / vals.length;
    return (
      <div className={`bp-chart-wrap ${compact ? 'is-compact' : ''}`}>
        <svg viewBox={`0 0 ${w} ${h}`} className="bp-svg" aria-hidden="true">
          {isHorizontal ? (
            vals.slice(0, 5).map((v, i) => {
              const bh = 12;
              const y = 14 + i * 18;
              const bw = ((Math.abs(v) / 100) * (w - pad * 2));
              return (
                <rect
                  key={i}
                  x={pad}
                  y={y}
                  width={bw}
                  height={bh}
                  rx="4"
                  fill={i % 2 === 0 ? '#3b82f6' : '#06b6d4'}
                />
              );
            })
          ) : (
            vals.map((v, i) => {
              const bw = slotW - barGap;
              const x = pad + i * slotW + barGap / 2;
              const midY = isNegative ? h / 2 : h - pad;
              const bh = isNegative
                ? (Math.abs(v) / 100) * (h - pad * 2) * 0.6
                : (v / 100) * (h - pad * 2);
              const y = v >= 0 ? midY - bh : midY;
              const isHot = hoverIdx === i || (isActive && i === 5) || (isTooltip && i === 4);
              return (
                <g key={i} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)}>
                  <rect
                    x={x}
                    y={y}
                    width={bw}
                    height={bh}
                    rx="4"
                    fill={isHot ? '#22d3ee' : v < 0 ? '#6366f1' : '#3b82f6'}
                  />
                  {isStacked && (
                    <rect
                      x={x}
                      y={y - 12}
                      width={bw}
                      height={10}
                      rx="3"
                      fill="#06b6d4"
                      opacity="0.8"
                    />
                  )}
                  {isLabels && (
                    <text x={x + bw / 2} y={y - 3} textAnchor="middle" fill="#cbd5e1" fontSize="7">
                      {v}
                    </text>
                  )}
                </g>
              );
            })
          )}
          {isNegative && <line x1={pad} x2={w - pad} y1={h / 2} y2={h / 2} stroke="rgba(148,163,184,0.35)" />}
        </svg>
        {(isTooltip || hoverIdx !== null) && (
          <div className="bp-tooltip">
            <span className="bp-tt-dot" />
            <span>{isTooltip ? 'Desktop 86 • Mobile 63' : `Value ${vals[hoverIdx]}`}</span>
          </div>
        )}
      </div>
    );
  }

  // Area & Line charts
  const pts1 = mapPoints(BASE_SERIES);
  const pts2 = mapPoints(ALT_SERIES);
  const d1 = buildPath(pts1);
  const d2 = buildPath(pts2);
  const areaD = `${d1} L ${pts1[pts1.length - 1].x} ${h - pad} L ${pts1[0].x} ${h - pad} Z`;

  return (
    <div className={`bp-chart-wrap ${compact ? 'is-compact' : ''}`}>
      <svg viewBox={`0 0 ${w} ${h}`} className="bp-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`bp-grad-${name}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity={isGradient ? '0.55' : '0.32'} />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <line x1={pad} x2={w - pad} y1={h - pad} y2={h - pad} stroke="rgba(148,163,184,0.22)" />
        <line x1={pad} x2={w - pad} y1={h / 2} y2={h / 2} stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
        {(isArea || !isLine) && <path d={areaD} fill={`url(#bp-grad-${name})`} />}
        <path d={d1} fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {(isStacked || isMultiple || isLegend) && (
          <path d={d2} fill="none" stroke="#6366f1" strokeWidth="1.9" strokeDasharray={isStacked ? '0' : '4 2'} />
        )}
        {(isDots || isLabels) &&
          pts1.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="2.8" fill={name.includes('colors') && i % 2 ? '#6366f1' : '#22d3ee'} />
          ))}
      </svg>
      {isLegend && (
        <div className="bp-legend">
          <span><i style={{ background: '#38bdf8' }} />Desktop</span>
          <span><i style={{ background: '#6366f1' }} />Mobile</span>
        </div>
      )}
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="bp-dash">
      <div className="bp-dash-side">
        <span className="bp-dot-brand" />
        <i className="bx bx-home-alt" />
        <i className="bx bx-bar-chart-square is-on" />
        <i className="bx bx-group" />
        <i className="bx bx-cog" />
      </div>
      <div className="bp-dash-main">
        <div className="bp-kpi-row">
          <div className="bp-kpi"><span>MRR</span><strong>$48k</strong></div>
          <div className="bp-kpi"><span>Users</span><strong>12.4k</strong></div>
          <div className="bp-kpi"><span>Conv</span><strong>4.8%</strong></div>
        </div>
        <div className="bp-dash-chart">
          <span style={{ height: '38%' }} />
          <span style={{ height: '62%' }} />
          <span style={{ height: '48%' }} />
          <span style={{ height: '78%' }} />
          <span style={{ height: '68%' }} />
          <span style={{ height: '94%' }} />
        </div>
        <div className="bp-dash-rows">
          <div /><div /><div />
        </div>
      </div>
    </div>
  );
}

function SidebarPreview({ name }) {
  const num = parseInt(name.replace('sidebar-', ''), 10) || 1;
  const isRight = num === 14;
  const isDual = num === 15;
  const isCollapsed = num === 7;
  const isFloating = num === 4;
  const isPopover = num === 10;
  const isDialog = num === 13;
  const isStickyHead = num === 16;
  const isTree = num === 11;
  const isCalendar = num === 12;

  if (isDialog) {
    return (
      <div className="bp-sb-dialog">
        <div className="bp-modal-mock">
          <div className="bp-mock-side"><span /><span /><span /></div>
          <div className="bp-mock-pane"><strong>Settings</strong><div /><div /></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bp-sb-shell ${isStickyHead ? 'has-header' : ''}`}>
      {isStickyHead && (
        <div className="bp-sb-topbar">
          <span className="bp-dot-brand" />
          <span className="bp-sb-pill" />
          <span className="bp-sb-pill short" />
        </div>
      )}
      <div className={`bp-sb-body ${isRight ? 'is-right' : ''}`}>
        <div className={`bp-sb-rail ${isCollapsed ? 'is-thin' : ''} ${isFloating ? 'is-float' : ''} ${isPopover ? 'is-pop' : ''}`}>
          {isCollapsed ? (
            <>
              <i className="bx bx-home-alt" />
              <i className="bx bx-folder" />
              <i className="bx bx-bar-chart-square" />
              <i className="bx bx-cog" />
            </>
          ) : isTree ? (
            <div className="bp-tree">
              <div><i className="bx bx-chevron-down" /> src/</div>
              <div className="indent"><i className="bx bx-file" /> App.tsx</div>
              <div className="indent"><i className="bx bx-file" /> main.tsx</div>
              <div><i className="bx bx-chevron-right" /> lib/</div>
            </div>
          ) : isCalendar ? (
            <div className="bp-mini-cal">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className={i === 5 ? 'is-on' : ''} />
              ))}
            </div>
          ) : (
            <>
              <div className="bp-rail-line w80" />
              <div className="bp-rail-line w60 active" />
              <div className="bp-rail-line w70" />
              <div className="bp-rail-line w50" />
            </>
          )}
        </div>
        <div className="bp-sb-content">
          <div className="bp-card-mini" />
          <div className="bp-card-mini tall" />
        </div>
        {isDual && (
          <div className="bp-sb-rail is-thin">
            <span className="bp-rail-dot" />
            <span className="bp-rail-dot" />
            <span className="bp-rail-dot" />
          </div>
        )}
      </div>
    </div>
  );
}

function AuthPreview({ name }) {
  const isSignup = name.startsWith('signup-');
  const num = parseInt(name.replace(/^(login|signup)-/, ''), 10) || 1;
  const hasSplitCover = num === 2 || num === 4;
  const isEmailOnly = num === 5 && !isSignup;
  const hasSocial = num === 5 && isSignup;

  return (
    <div className={`bp-auth ${hasSplitCover ? 'is-split' : ''} ${num === 3 ? 'is-muted' : ''}`}>
      <div className="bp-auth-form">
        <strong>{isSignup ? 'Create account' : 'Welcome back'}</strong>
        <div className="bp-input-mock">you@domain.com</div>
        {!isEmailOnly && <div className="bp-input-mock">••••••••</div>}
        {isSignup && !hasSocial && <div className="bp-input-mock">Confirm password</div>}
        <div className="bp-auth-btn">{isSignup ? 'Sign up' : 'Sign in'}</div>
        {hasSocial && (
          <div className="bp-social-row">
            <span><i className="bx bxl-github" /> GitHub</span>
            <span><i className="bx bxl-google" /> Google</span>
          </div>
        )}
      </div>
      {hasSplitCover && (
        <div className="bp-auth-cover" aria-hidden="true">
          <div className="bp-cover-orb" />
        </div>
      )}
    </div>
  );
}

export default function BlockPreview({ item, compact = true }) {
  if (!item) return null;
  if (item.group === 'dashboards') return <DashboardPreview />;
  if (item.group === 'sidebars') return <SidebarPreview name={item.name} />;
  if (item.group === 'auth') return <AuthPreview name={item.name} />;
  return <ChartPreview name={item.name} compact={compact} />;
}
