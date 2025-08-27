import Link from 'next/link'
import { Stock } from '@/types'
import { formatCurrency, formatPercentage, getPerformanceColor } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StockCardProps {
  stock: Stock
}

export default function StockCard({ stock }: StockCardProps) {
  const priceChange = stock.metadata.price_change || 0
  const priceChangePercentage = stock.metadata.price_change_percentage || 0
  
  const getTrendIcon = () => {
    if (priceChange > 0) return <TrendingUp className="w-4 h-4" />
    if (priceChange < 0) return <TrendingDown className="w-4 h-4" />
    return <Minus className="w-4 h-4" />
  }

  return (
    <Link href={`/stocks/${stock.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            {stock.metadata.company_logo?.imgix_url && (
              <img
                src={`${stock.metadata.company_logo.imgix_url}?w=48&h=48&fit=crop&auto=format,compress`}
                alt={`${stock.metadata.company_name} logo`}
                width="48"
                height="48"
                className="rounded-lg object-cover"
              />
            )}
            <div>
              <h3 className="font-bold text-lg text-gray-900">
                {stock.metadata.symbol}
              </h3>
              <p className="text-sm text-gray-600">
                {stock.metadata.company_name}
              </p>
            </div>
          </div>
          
          {stock.metadata.sector?.value && (
            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
              {stock.metadata.sector.value}
            </span>
          )}
        </div>

        {/* Price Information */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(stock.metadata.current_price)}
            </span>
            <div className={`flex items-center space-x-1 ${getPerformanceColor(priceChange)}`}>
              {getTrendIcon()}
              <span className="font-medium">
                {formatPercentage(priceChangePercentage)}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              Perubahan: {priceChange > 0 ? '+' : ''}{formatCurrency(priceChange)}
            </span>
            {stock.metadata.market_cap && (
              <span className="text-gray-600">
                Market Cap: {stock.metadata.market_cap}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        {stock.metadata.description && (
          <p className="text-sm text-gray-600 mt-4 line-clamp-2">
            {stock.metadata.description}
          </p>
        )}
      </div>
    </Link>
  )
}