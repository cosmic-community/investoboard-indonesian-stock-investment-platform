import Link from 'next/link'
import { Portfolio } from '@/types'
import { formatCurrency, formatPercentage, getRiskLevelColor } from '@/lib/utils'
import { Briefcase, TrendingUp, Users } from 'lucide-react'

interface PortfolioCardProps {
  portfolio: Portfolio
}

export default function PortfolioCard({ portfolio }: PortfolioCardProps) {
  const totalReturn = portfolio.metadata.total_return || 0
  const holdingsCount = portfolio.metadata.holdings?.length || 0
  const riskLevel = portfolio.metadata.risk_level?.value || 'Unknown'

  return (
    <Link href={`/portfolios/${portfolio.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Briefcase className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">
                {portfolio.metadata.portfolio_name}
              </h3>
              <p className="text-sm text-gray-600">
                {portfolio.metadata.owner_name}
              </p>
            </div>
          </div>
          
          <span className={`px-3 py-1 text-xs rounded-full ${getRiskLevelColor(riskLevel)}`}>
            {riskLevel}
          </span>
        </div>

        {/* Performance Metrics */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Value</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(portfolio.metadata.total_value)}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total Return</span>
            <div className={`flex items-center space-x-1 ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="w-4 h-4" />
              <span className="font-bold">
                {formatPercentage(totalReturn)}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Holdings</span>
            <div className="flex items-center space-x-1 text-gray-900">
              <Users className="w-4 h-4" />
              <span className="font-medium">{holdingsCount} saham</span>
            </div>
          </div>
        </div>

        {/* Holdings Preview */}
        {portfolio.metadata.holdings && portfolio.metadata.holdings.length > 0 && (
          <div className="border-t pt-4">
            <p className="text-xs text-gray-500 mb-2">Holdings Teratas:</p>
            <div className="flex flex-wrap gap-1">
              {portfolio.metadata.holdings.slice(0, 4).map((stock, index) => (
                <span
                  key={stock.id}
                  className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                >
                  {stock.metadata.symbol}
                </span>
              ))}
              {portfolio.metadata.holdings.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                  +{portfolio.metadata.holdings.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Description */}
        {portfolio.metadata.description && (
          <p className="text-sm text-gray-600 mt-4 line-clamp-2">
            {portfolio.metadata.description}
          </p>
        )}
      </div>
    </Link>
  )
}