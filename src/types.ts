export type PanelType = 'chart' | 'watchlist' | 'fundamentals' | 'news' | 'deepdive';
export type LinkGroup = 'unlinked' | 'g1' | 'g2' | 'g3';
export type ChartType = 'candlestick' | 'line';
export type Timeframe = '1D' | '5D' | '1M' | '3M' | '1Y';

export interface Panel { id: string; type: PanelType; }

export interface PanelMeta {
  group: LinkGroup;
  ticker: string;
  timeframe: Timeframe;
  chartType: ChartType;
}

export interface WorkspaceState {
  panels: Panel[];
  layout: import('react-grid-layout').Layout[];
  panelMeta: Record<string, PanelMeta>;
  groupTickers: Record<string, string>;
}
