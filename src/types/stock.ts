export interface StockData {
  symbol: string;
  currentPrice: number;
  priceChange: number;
  percentChange: number;
  volume: number;
  avgVolume: number;
  marketCap: number;
  peRatio: number;
  eps: number;
  high52Week: number;
  low52Week: number;
  rsi: number;
  macd: number;
  macdSignal: number;
  sma20: number;
  sma50: number;
  sma200: number;
  beta: number;
}

export interface PredictionResult {
  direction: 'up' | 'down' | 'neutral';
  confidence: number;
  recommendation: 'buy' | 'sell' | 'hold';
  targetPrice: number;
  reasoning: string[];
  technicalAnalysis: {
    trend: string;
    momentum: string;
    volatility: string;
    support: number;
    resistance: number;
  };
  riskLevel: 'low' | 'medium' | 'high';
}

export type PredictionPeriod = '1d' | '5d' | '30d';

export interface HistoricalDataPoint {
  date: string;
  price: number;
  volume: number;
}
