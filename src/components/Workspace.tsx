import { useEffect, useState } from 'react';
import GridLayout from 'react-grid-layout';
import { useWorkspace } from '../context/WorkspaceContext';
import ChartPanel from './panels/ChartPanel';
import WatchlistPanel from './panels/WatchlistPanel';
import FundamentalsPanel from './panels/FundamentalsPanel';
import NewsPanel from './panels/NewsPanel';
import DeepDivePanel from './panels/DeepDivePanel';

const map = { chart: ChartPanel, watchlist: WatchlistPanel, fundamentals: FundamentalsPanel, news: NewsPanel, deepdive: DeepDivePanel };

export default function Workspace() {
  const { state, dispatch } = useWorkspace();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return <GridLayout cols={24} rowHeight={30} width={windowWidth - 12} layout={state.layout} draggableHandle=".panel-header" margin={[4, 4]} containerPadding={[0, 0]} resizeHandles={['se']} onLayoutChange={(layout) => dispatch({ type: 'UPDATE_LAYOUT', layout })}>{state.panels.map((panel) => { const Comp = map[panel.type]; return <div key={panel.id} style={{ width: '100%', height: '100%' }}><Comp panelId={panel.id} /></div>; })}</GridLayout>;
}
