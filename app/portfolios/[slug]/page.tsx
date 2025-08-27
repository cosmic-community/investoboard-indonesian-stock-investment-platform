// app/portfolios/[slug]/page.tsx
import { getPortfolio } from '@/lib/cosmic'
import { formatCurrency, formatPercentage, getRiskLevelColor } from '@/lib/utils'
import { Briefcase, TrendingUp, Users, PieChart, BarChart3 } from 'lucide-react'
import StockCard from '@/components/StockCard'
import { notFound } from 'next/navigation'

interface PortfolioPageProps {
  params: Promise<{ slug: string }>
}

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { slug } = await params
  const portfolio = await getPortfolio(slug)

  if (!portfolio) {
    notFound()
  }

  const totalReturn = portfolio.metadata.total_return || 0
  const holdings = portfolio.metadata.holdings || []
  const riskLevel = portfolio.metadata.risk_level?.value || 'Unknown'

  // Calculate holdings allocation (simplified - assuming equal weighting for demo)
  const holdingAllocation = holdings.map(holding => ({
    ...holding,
    allocation: holdings.length > 0 ? 100 / holdings.length : 0
  }))

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Portfolio Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Portfolio Info */}
          <div className="flex items-center space-x-4 flex-1">
            <div className="p-4 bg-purple-100 rounded-lg">
              <Briefcase className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {portfolio.metadata.portfolio_name}
              </h1>
              <p className="text-xl text-gray-600 mb-2">
                Milik {portfolio.metadata.owner_name}
              </p>
              <span className={`inline-flex px-3 py-1 text-sm rounded-full ${getRiskLevelColor(riskLevel)}`}>
                Risiko: {riskLevel}
              </span>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="lg:text-right">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {formatCurrency(portfolio.metadata.total_value)}
            </div>
            <div className={`flex items-center justify-end space-x-2 ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="w-5 h-5" />
              <span className="text-lg font-medium">
                Return: {formatPercentage(totalReturn)}
              </span>
            </div>
            <div className="flex items-center justify-end space-x-1 text-gray-600 mt-2">
              <Users className="w-4 h-4" />
              <span>{holdings.length} saham</span>
            </div>
          </div>
        </div>

        {/* Description */}
        {portfolio.metadata.description && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-700 leading-relaxed">
              {portfolio.metadata.description}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Portfolio Holdings */}
          {holdings.length > 0 ? (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Holdings ({holdings.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {holdings.map((stock) => (
                  <StockCard key={stock.id} stock={stock} />
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center mb-6">
              <PieChart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada holdings</h2>
              <p className="text-gray-600">Portofolio ini belum memiliki saham.</p>
            </div>
          )}

          {/* Portfolio Allocation (if holdings exist) */}
          {holdings.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Alokasi Portofolio
              </h2>
              <div className="space-y-4">
                {holdingAllocation.map((holding) => (
                  <div key={holding.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      {holding.metadata.company_logo?.imgix_url && (
                        <img
                          src={`${holding.metadata.company_logo.imgix_url}?w=32&h=32&fit=crop&auto=format,compress`}
                          alt={`${holding.metadata.company_name} logo`}
                          width="32"
                          height="32"
                          className="rounded object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{holding.metadata.symbol}</p>
                        <p className="text-sm text-gray-600">{holding.metadata.company_name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{holding.allocation.toFixed(1)}%</p>
                      <p className="text-sm text-gray-600">
                        {formatCurrency(holding.metadata.current_price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Portfolio Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Statistik</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Nilai</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(portfolio.metadata.total_value)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Total Return</span>
                <span className={`font-medium ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercentage(totalReturn)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Jumlah Holdings</span>
                <span className="font-medium text-gray-900">
                  {holdings.length} saham
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tingkat Risiko</span>
                <span className="font-medium text-gray-900">
                  {riskLevel}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Pemilik</span>
                <span className="font-medium text-gray-900">
                  {portfolio.metadata.owner_name}
                </span>
              </div>
            </div>
          </div>

          {/* Sector Allocation */}
          {holdings.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Alokasi Sektor</h3>
              <div className="space-y-2">
                {Array.from(new Set(holdings.map(h => h.metadata.sector?.value).filter(Boolean))).map((sector) => {
                  const sectorStocks = holdings.filter(h => h.metadata.sector?.value === sector)
                  const sectorPercentage = (sectorStocks.length / holdings.length) * 100
                  
                  return (
                    <div key={sector} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{sector}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${sectorPercentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {sectorPercentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Aksi Cepat</h3>
            <div className="space-y-2">
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors">
                Edit Portofolio
              </button>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                Tambah Saham
              </button>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                Analisis Risiko
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors">
                Unduh Laporan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: PortfolioPageProps) {
  const { slug } = await params
  const portfolio = await getPortfolio(slug)

  if (!portfolio) {
    return {
      title: 'Portofolio Tidak Ditemukan - InvestoBoard',
    }
  }

  return {
    title: `${portfolio.metadata.portfolio_name} | InvestoBoard`,
    description: `Portofolio ${portfolio.metadata.portfolio_name} milik ${portfolio.metadata.owner_name} - Total nilai ${formatCurrency(portfolio.metadata.total_value)}`,
  }
}