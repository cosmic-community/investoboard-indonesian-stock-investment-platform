// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Stock interface
export interface Stock extends CosmicObject {
  type: 'stocks';
  metadata: {
    symbol: string;
    company_name: string;
    current_price: number;
    price_change?: number;
    price_change_percentage?: number;
    market_cap?: string;
    sector?: {
      key: string;
      value: string;
    };
    company_logo?: {
      url: string;
      imgix_url: string;
    };
    description?: string;
  };
}

// Market News interface
export interface MarketNews extends CosmicObject {
  type: 'market-news';
  metadata: {
    headline: string;
    content: string;
    category: {
      key: string;
      value: string;
    };
    featured_image?: {
      url: string;
      imgix_url: string;
    };
    author?: string;
    related_stocks?: Stock[];
    priority?: boolean;
  };
}

// Portfolio interface
export interface Portfolio extends CosmicObject {
  type: 'portfolios';
  metadata: {
    portfolio_name: string;
    owner_name: string;
    total_value: number;
    total_return?: number;
    holdings?: Stock[];
    risk_level?: {
      key: string;
      value: string;
    };
    description?: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type literals for select-dropdown values
export type NewsCategory = 'market-analysis' | 'breaking-news' | 'earnings' | 'ipo' | 'economic-data';
export type StockSector = 'banking' | 'telecom' | 'automotive' | 'mining' | 'consumer' | 'technology';
export type RiskLevel = 'conservative' | 'moderate' | 'aggressive';

// Utility types
export type StockWithPerformance = Stock & {
  performance: 'positive' | 'negative' | 'neutral';
};

// Type guards
export function isStock(obj: CosmicObject): obj is Stock {
  return obj.type === 'stocks';
}

export function isMarketNews(obj: CosmicObject): obj is MarketNews {
  return obj.type === 'market-news';
}

export function isPortfolio(obj: CosmicObject): obj is Portfolio {
  return obj.type === 'portfolios';
}