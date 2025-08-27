import { createBucketClient } from '@cosmicjs/sdk'
import { Stock, MarketNews, Portfolio } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all stocks
export async function getStocks(): Promise<Stock[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'stocks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Stock[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch stocks')
  }
}

// Fetch stock by slug
export async function getStock(slug: string): Promise<Stock | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'stocks', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.object as Stock
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error(`Failed to fetch stock: ${slug}`)
  }
}

// Fetch all market news
export async function getMarketNews(): Promise<MarketNews[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'market-news' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    // Sort by priority and created_at manually
    const news = response.objects as MarketNews[]
    return news.sort((a, b) => {
      // Priority first
      if (a.metadata.priority && !b.metadata.priority) return -1
      if (!a.metadata.priority && b.metadata.priority) return 1
      
      // Then by created date (newest first)
      const dateA = new Date(a.created_at).getTime()
      const dateB = new Date(b.created_at).getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch market news')
  }
}

// Fetch news by slug
export async function getNewsArticle(slug: string): Promise<MarketNews | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'market-news', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.object as MarketNews
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error(`Failed to fetch news article: ${slug}`)
  }
}

// Fetch all portfolios
export async function getPortfolios(): Promise<Portfolio[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'portfolios' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    // Sort by total return manually
    const portfolios = response.objects as Portfolio[]
    return portfolios.sort((a, b) => {
      const returnA = a.metadata.total_return || 0
      const returnB = b.metadata.total_return || 0
      return returnB - returnA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch portfolios')
  }
}

// Fetch portfolio by slug
export async function getPortfolio(slug: string): Promise<Portfolio | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'portfolios', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.object as Portfolio
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error(`Failed to fetch portfolio: ${slug}`)
  }
}

// Fetch news by category
export async function getNewsByCategory(categoryKey: string): Promise<MarketNews[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'market-news',
        'metadata.category.key': categoryKey
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as MarketNews[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch news for category: ${categoryKey}`)
  }
}

// Fetch stocks by sector
export async function getStocksBySector(sectorKey: string): Promise<Stock[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'stocks',
        'metadata.sector.key': sectorKey
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Stock[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch stocks for sector: ${sectorKey}`)
  }
}

// Fetch portfolios by risk level
export async function getPortfoliosByRiskLevel(riskKey: string): Promise<Portfolio[]> {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'portfolios',
        'metadata.risk_level.key': riskKey
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Portfolio[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error(`Failed to fetch portfolios for risk level: ${riskKey}`)
  }
}