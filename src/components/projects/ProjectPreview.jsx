import { useId } from 'react';

export function ShotBar({ url }) {
  return (
    <div className="shot-bar">
      <i /><i /><i />
      <span>{url}</span>
    </div>
  );
}

export function LedgerPreview({ url = 'project / preview' }) {
  const gid = useId().replace(/:/g, '');
  return (
    <div className="pv pv-ledger">
      <ShotBar url={url} />
      <div className="pv-side">
        <div className="pv-logo"><i />{url.split(' / ')[0]}</div>
        <div className="pv-navitem on" />
        <div className="pv-navitem" />
        <div className="pv-navitem" />
        <div className="pv-navitem" />
        <div className="pv-navitem" style={{ width: '58%' }} />
      </div>
      <div className="pv-main">
        <div className="pv-top">
          <div className="pv-title">Overview</div>
          <div className="pv-chip">Preview</div>
        </div>
        <div className="pv-stats">
          <div className="pv-stat"><small>Interface</small><strong>—</strong><em /></div>
          <div className="pv-stat"><small>API</small><strong>—</strong><em /></div>
          <div className="pv-stat"><small>Data</small><strong>—</strong><em /></div>
        </div>
        <div className="pv-chart">
          <div className="gridline" style={{ top: '32%' }} />
          <div className="gridline" style={{ top: '58%' }} />
          <div className="gridline" style={{ top: '84%' }} />
          <div className="pv-legend"><b><i />Revenue</b><b><i />Expenses</b></div>
          <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`ledgerFill${gid}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#7B8CFF" stopOpacity=".38" />
                <stop offset="1" stopColor="#7B8CFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 150 C60 132 90 146 140 118 C190 90 220 110 270 84 C320 58 350 76 400 52 C450 30 500 46 600 18 L600 200 L0 200 Z" fill={`url(#ledgerFill${gid})`} />
            <path d="M0 150 C60 132 90 146 140 118 C190 90 220 110 270 84 C320 58 350 76 400 52 C450 30 500 46 600 18" fill="none" stroke="#9AA8FF" strokeWidth="2.5" />
            <path d="M0 172 C80 168 120 160 180 152 C240 146 290 138 350 128 C420 116 480 112 600 96" fill="none" stroke="#FF8E6E" strokeWidth="2" strokeDasharray="5 6" opacity=".8" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function AtlasPreview({ url = 'project / preview' }) {
  return (
    <div className="pv pv-atlas">
      <ShotBar url={url} />
      <div className="pv-atlas-hero">
        <div className="pv-atlas-copy"><small>{url.split(' / ')[0]}</small><b>Interface<br />preview.</b></div>
      </div>
      <div className="pv-atlas-side">
        <small>Project views</small>
        <div className="pv-dest"><i /><div><b>Overview</b><span>Interface</span></div></div>
        <div className="pv-dest"><i /><div><b>Details</b><span>Data view</span></div></div>
        <div className="pv-dest"><i /><div><b>Account</b><span>Auth flow</span></div></div>
      </div>
    </div>
  );
}

export function PrismPreview({ url = 'project / preview' }) {
  return (
    <div className="pv pv-prism">
      <ShotBar url={url} />
      <div className="gring" /><div className="gring two" /><div className="glowball" />
      <div className="pv-prism-text">Responsive interface, built with React.js.</div>
      <div className="pv-prism-copy"><small>Frontend</small><b>{url.split(' / ')[0]}</b></div>
    </div>
  );
}

export function OrbitPreview({ url = 'project / preview' }) {
  return (
    <div className="pv pv-orbit">
      <ShotBar url={url} />
      <div className="pv-orbit-copy">
        <small>{url.split(' / ')[0]}</small>
        <b>Full-stack product preview.</b>
        <p>React.js and Django, end to end.</p>
        <span className="pv-chip">Preview</span>
      </div>
      <div className="pv-orbit-ui">
        <i className="row on" /><i className="row" />
        <div className="tilebox"><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

export function PolarPreview({ url = 'project / preview' }) {
  return (
    <div className="pv pv-polar">
      <ShotBar url={url} />
      <div className="pv-polar-side">
        <b><i />{url.split(' / ')[0]}</b><span className="on" /><span /><span /><span style={{ width: '54%' }} /><span />
      </div>
      <div className="pv-polar-main">
        <small>Preview</small><b>Interface preview.</b>
        <span className="line m" style={{ display: 'block' }} />
        <span className="line s" style={{ display: 'block' }} />
        <span className="line m" style={{ display: 'block' }} />
        <span className="line s" style={{ display: 'block' }} />
      </div>
    </div>
  );
}

const previews = {
  ledger: LedgerPreview,
  atlas: AtlasPreview,
  prism: PrismPreview,
  orbit: OrbitPreview,
  polar: PolarPreview,
};

export function ProjectPreview({ type, url, image, alt, bar = true }) {
  if (image) {
    return (
      <>
        <img className="shot-img" src={image} alt={alt || url || 'Project screenshot'} loading="lazy" decoding="async" />
        {bar && <ShotBar url={url} />}
      </>
    );
  }
  const Component = previews[type] || LedgerPreview;
  return <Component url={url} />;
}
