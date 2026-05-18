import { useEffect, useRef, useState } from 'react';
import Workspace from './components/Workspace';
import { defaultState, WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import type { PanelType } from './types';

const items: { type: PanelType; label: string }[] = [
  { type: 'chart', label: '📊 Chart' }, { type: 'watchlist', label: '📋 Watchlist' }, { type: 'fundamentals', label: '🏦 Fundamentals' }, { type: 'news', label: '📰 News' }, { type: 'deepdive', label: '🔬 AI Deep Dive' },
];

function Toolbar() {
  const { dispatch } = useWorkspace();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fn = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);
  return <div className="toolbar"><div className="tb-left"><span className="brand">TRADING TERMINAL</span><span className="sep">|</span><div ref={ref} className="dropdown-wrap"><button className="tb-btn" onClick={() => setOpen((v) => !v)}>ADD PANEL +</button>{open && <div className="dropdown">{items.map((it) => <button key={it.type} className="dropdown-item" onClick={() => { dispatch({ type: 'ADD_PANEL', panelType: it.type, id: `${it.type}-${crypto.randomUUID()}` }); setOpen(false); }}>{it.label}</button>)}</div>}</div></div><button className="tb-btn" onClick={() => dispatch({ type: 'RESET' })}>RESET LAYOUT</button></div>;
}

export default function App() {
  return <WorkspaceProvider><div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}><Toolbar /><div className="workspace"><Workspace /></div></div></WorkspaceProvider>;
}
