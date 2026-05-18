import React, { createContext, useContext, useEffect, useReducer } from 'react';
import type { Layout } from 'react-grid-layout';
import type { ChartType, LinkGroup, PanelType, Timeframe, WorkspaceState } from '../types';

const STORAGE_KEY = 'ws-state';
export const defaultState: WorkspaceState = {
  panels: [
    { id: 'chart-1', type: 'chart' },
    { id: 'watchlist-1', type: 'watchlist' },
  ],
  layout: [
    { i: 'chart-1', x: 0, y: 0, w: 17, h: 16, minW: 5, minH: 7 },
    { i: 'watchlist-1', x: 17, y: 0, w: 7, h: 16, minW: 3, minH: 5 },
  ],
  panelMeta: {
    'chart-1': { group: 'g1', ticker: 'NVDA', timeframe: '3M', chartType: 'candlestick' },
    'watchlist-1': { group: 'g1', ticker: 'NVDA', timeframe: '3M', chartType: 'candlestick' },
  },
  groupTickers: { g1: 'NVDA', g2: '', g3: '' },
};

type Action =
  | { type: 'ADD_PANEL'; panelType: PanelType; id: string }
  | { type: 'REMOVE_PANEL'; id: string }
  | { type: 'UPDATE_LAYOUT'; layout: Layout[] }
  | { type: 'SET_GROUP'; panelId: string; group: LinkGroup }
  | { type: 'WATCHLIST_SELECT'; group: LinkGroup; ticker: string }
  | { type: 'SET_TICKER'; panelId: string; ticker: string }
  | { type: 'SET_TIMEFRAME'; panelId: string; timeframe: Timeframe }
  | { type: 'SET_CHART_TYPE'; panelId: string; chartType: ChartType }
  | { type: 'RESET' };

const reducer = (state: WorkspaceState, action: Action): WorkspaceState => {
  switch (action.type) {
    case 'ADD_PANEL':
      return {
        ...state,
        panels: [...state.panels, { id: action.id, type: action.panelType }],
        layout: [...state.layout, { i: action.id, x: 0, y: Infinity, w: 10, h: 12 }],
        panelMeta: {
          ...state.panelMeta,
          [action.id]: { group: 'unlinked', ticker: 'NVDA', timeframe: '3M', chartType: 'candlestick' },
        },
      };
    case 'REMOVE_PANEL': {
      const nextMeta = { ...state.panelMeta };
      delete nextMeta[action.id];
      return {
        ...state,
        panels: state.panels.filter((p) => p.id !== action.id),
        layout: state.layout.filter((l) => l.i !== action.id),
        panelMeta: nextMeta,
      };
    }
    case 'UPDATE_LAYOUT': return { ...state, layout: action.layout };
    case 'SET_GROUP': {
      const panel = state.panelMeta[action.panelId];
      if (!panel) return state;
      const ticker = action.group !== 'unlinked' && state.groupTickers[action.group] !== undefined
        ? state.groupTickers[action.group] || panel.ticker
        : panel.ticker;
      return { ...state, panelMeta: { ...state.panelMeta, [action.panelId]: { ...panel, group: action.group, ticker } } };
    }
    case 'WATCHLIST_SELECT': {
      if (action.group === 'unlinked') return state;
      const panelMeta = { ...state.panelMeta };
      state.panels.forEach((panel) => {
        if (panelMeta[panel.id]?.group === action.group) panelMeta[panel.id] = { ...panelMeta[panel.id], ticker: action.ticker };
      });
      return { ...state, groupTickers: { ...state.groupTickers, [action.group]: action.ticker }, panelMeta };
    }
    case 'SET_TICKER': return { ...state, panelMeta: { ...state.panelMeta, [action.panelId]: { ...state.panelMeta[action.panelId], ticker: action.ticker } } };
    case 'SET_TIMEFRAME': return { ...state, panelMeta: { ...state.panelMeta, [action.panelId]: { ...state.panelMeta[action.panelId], timeframe: action.timeframe } } };
    case 'SET_CHART_TYPE': return { ...state, panelMeta: { ...state.panelMeta, [action.panelId]: { ...state.panelMeta[action.panelId], chartType: action.chartType } } };
    case 'RESET': return defaultState;
    default: return state;
  }
};

const getInitialState = (): WorkspaceState => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try { return JSON.parse(raw) as WorkspaceState; } catch { return defaultState; }
};

export const WorkspaceContext = createContext<{state: WorkspaceState; dispatch: React.Dispatch<Action>} | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }, [state]);
  return <WorkspaceContext.Provider value={{ state, dispatch }}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
}
