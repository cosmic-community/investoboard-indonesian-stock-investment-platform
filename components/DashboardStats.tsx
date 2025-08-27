import { Stock, Portfolio } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { TrendingUp, TrendingDown, Briefcase, BarChart3 } from 'lucide-react'

interface DashboardStatsProps {
  stocks: Stock[]
  portfolios: Portfolio[]
}

export default function DashboardStats({ stocks, portfolios }: DashboardStatsProps) {
  // Calculate stats
  const totalStocks = stocks.length
  const totalPortfolios = portfolios.length
  
  const gainers = stocks.filter(stock => (stock.metadata.price_change || 0) > 0).length
  const losers = stocks.filter(stock => (stock.metadata.price_change || 0) < 0).length
  
  const totalPortfolioValue = portfolios.reduce(
    (sum, portfolio) => sum + portfolio.metadata.total_value, 
    0
  )
  
  const averageReturn = portfolios.length > 0 
    ? portfolios.reduce((sum, portfolio) => sum + (portfolio.metadata.total_return || 0), 0) / portfolios.length
    : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Stocks */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Total Saham</p>
            <p className="text-2xl font-bold text-gray-900">{totalStocks}</p>
          </div>
          <div className="p-3 bg-blue-100 rounded-lg">
            <BarChart3 className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1 text-green-600">
            <TrendingUp className="w-3 h-3" />
            <span>{gainers} naik</span>
          </div>
          <div className="flex items-center space-x-1 text-red-600">
            <TrendingDown className="w-3 h-3" />
            <span>{losers} turun</span>
          </div>
        </div>
      </div>

      {/* Total Portfolios */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Total Portofolio</p>
            <p className="text-2xl font-bold text-gray-900">{totalPortfolios}</p>
          </div>
          <div className="p-3 bg-purple-100 rounded-lg">
            <Briefcase className="w-6 h-6 text-purple-600" />
          </div>
        </div>
        {totalPortfolios > 0 && (
          <div className="mt-4">
            <p className="text-xs text-gray-500">Rata-rata return</p>
            <p className={`text-sm font-medium ${averageReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {averageReturn >= 0 ? '+' : ''}{averageReturn.toFixed(2)}%
            </p>
          </div>
        )}
      </div>

      {/* Total Portfolio Value */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Nilai Portofolio</p>
            <p className="text-lg font-bold text-gray-900">
              {totalPortfolioValue > 0 ? formatCurrency(totalPortfolioValue) : 'Rp 0'}
            </p>
          </div>
          <div className="p-3 bg-green-100 rounded-lg">
            <TrendingUp className="w-6 h-6 text-green-600" />
          </div>
        </div>
        {portfolios.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-gray-500">Rata-rata per portofolio</p>
            <p className="text-sm text-gray-700">
              {formatCurrency(totalPortfolioValue / portfolios.length)}
            </p>
          </div>
        )}
      </div>

      {/* Market Status */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Status Pasar</p>
            <p className="text-lg font-bold text-green-600">Aktif</p>
          </div>
          <div className="p-3 bg-yellow-100 rounded-lg">
            <div className="w-6 h-6 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-xs text-gray-500">Jam perdagangan</p>
          <p className="text-sm text-gray-700">09:00 - 16:00 WIB</p>
        </div>
      </div>
    </div>
  )
}