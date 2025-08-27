import { getPortfolios } from '@/lib/cosmic'
import PortfolioCard from '@/components/PortfolioCard'
import { Briefcase, TrendingUp, Shield } from 'lucide-react'

export const metadata = {
  title: 'Portofolio - InvestoBoard',
  description: 'Kelola portofolio investasi saham Anda dengan analisis risiko dan performa',
}

export default async function PortfoliosPage() {
  const portfolios = await getPortfolios()

  // Group portfolios by risk level
  const portfoliosByRisk = portfolios.reduce((acc, portfolio) => {
    const riskLevel = portfolio.metadata.risk_level?.value || 'Unknown'
    if (!acc[riskLevel]) {
      acc[riskLevel] = []
    }
    acc[riskLevel].push(portfolio)
    return acc
  }, {} as Record<string, typeof portfolios>)

  // Calculate statistics
  const totalValue = portfolios.reduce((sum, p) => sum + p.metadata.total_value, 0)
  const averageReturn = portfolios.length > 0 
    ? portfolios.reduce((sum, p) => sum + (p.metadata.total_return || 0), 0) / portfolios.length 
    : 0

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">Portofolio Investasi</h1>
        </div>
        <p className="text-gray-600">
          Kelola dan pantau portofolio investasi saham Anda dengan analisis risiko dan performa
        </p>
      </div>

      {portfolios.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada portofolio</h2>
          <p className="text-gray-600 mb-6">Mulai buat portofolio investasi pertama Anda.</p>
          <button className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors">
            Buat Portofolio
          </button>
        </div>
      ) : (
        <>
          {/* Portfolio Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Portofolio</p>
                  <p className="text-2xl font-bold text-gray-900">{portfolios.length}</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Briefcase className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Nilai</p>
                  <p className="text-2xl font-bold text-gray-900">
                    Rp {(totalValue / 1000000).toFixed(1)}M
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Rata-rata Return</p>
                  <p className={`text-2xl font-bold ${averageReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {averageReturn >= 0 ? '+' : ''}{averageReturn.toFixed(2)}%
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* All Portfolios */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Semua Portofolio ({portfolios.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {portfolios.map((portfolio) => (
                <PortfolioCard key={portfolio.id} portfolio={portfolio} />
              ))}
            </div>
          </section>

          {/* Portfolios by Risk Level */}
          {Object.keys(portfoliosByRisk).length > 1 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Berdasarkan Tingkat Risiko</h2>
              {Object.entries(portfoliosByRisk)
                .sort(([a], [b]) => {
                  const riskOrder = { 'Conservative': 1, 'Moderate': 2, 'Aggressive': 3 }
                  return (riskOrder[a as keyof typeof riskOrder] || 4) - (riskOrder[b as keyof typeof riskOrder] || 4)
                })
                .map(([riskLevel, riskPortfolios]) => (
                  <div key={riskLevel} className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-blue-500" />
                      {riskLevel} ({riskPortfolios.length})
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {riskPortfolios.map((portfolio) => (
                        <PortfolioCard key={portfolio.id} portfolio={portfolio} />
                      ))}
                    </div>
                  </div>
                ))}
            </section>
          )}
        </>
      )}
    </div>
  )
}