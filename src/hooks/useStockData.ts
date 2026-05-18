import useSWR from 'swr';
import type { Timeframe } from '../types';

const fetcher = (url: string) => fetch(url).then((r) => { if (!r.ok) throw new Error('Request failed'); return r.json(); });

const TF_MAP: Record<Timeframe, { period: string; interval: string; intraday: boolean }> = {
  '1D': { period: '1d', interval: '1m', intraday: true },
  '5D': { period: '5d', interval: '5m', intraday: true },
  '1M': { period: '1mo', interval: '60m', intraday: true },
  '3M': { period: '3mo', interval: '1d', intraday: false },
  '1Y': { period: '1y', interval: '1d', intraday: false },
};

export const tfMeta = (tf: Timeframe) => TF_MAP[tf];
export const useOhlcv = (ticker: string, tf: Timeframe) => useSWR(`/api/ohlcv/${ticker}?period=${TF_MAP[tf].period}&interval=${TF_MAP[tf].interval}`, fetcher, { refreshInterval: 60000, dedupingInterval: 30000 });
export const useQuote = (ticker: string) => useSWR(`/api/quote/${ticker}`, fetcher, { refreshInterval: 30000, dedupingInterval: 30000 });
export const useWatchlist = () => useSWR('/api/watchlist', fetcher, { refreshInterval: 30000, dedupingInterval: 30000 });
export const useFundamentals = (ticker: string) => useSWR(`/api/fundamentals/${ticker}`, fetcher, { refreshInterval: 300000, dedupingInterval: 30000 });
export const useTechnicals = (ticker: string) => useSWR(`/api/technicals/${ticker}`, fetcher, { refreshInterval: 120000, dedupingInterval: 30000 });
export const useNews = (ticker: string) => useSWR(`/api/news/${ticker}`, fetcher, { refreshInterval: 300000, dedupingInterval: 30000 });
