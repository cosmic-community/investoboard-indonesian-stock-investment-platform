import { getStocks } from '@/lib/cosmic'
import StockCard from '@/components/StockCard'
import { TrendingUp } from 'lucide-react'

export const metadata = {
  title: 'Saham - InvestoBoard',
  description: 'Daftar saham Indonesia dengan harga real-time dan analisis pasar',
}

export default async function StocksPage() {
  const stocks = await getStocks()

  // Group stocks by sector
  const stocksBySector = stocks.reduce((acc, stock) => {
    const sector = stock.metadata.sector?.value || 'Lainnya'
    if (!acc[sector]) {
      acc[sector] = []
    }
    acc[sector].push(stock)
    return acc
  }, {} as Record<string, typeof stocks>)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-900">Saham Indonesia</h1>
        </div>
        <p className="text-gray-600">
          Pantau harga saham Indonesia secara real-time dengan analisis sektor dan kinerja
        </p>
      </div>

      {stocks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada data saham</h2>
          <p className="text-gray-600">Data saham akan segera tersedia.</p>
        </div>
      ) : (
        <>
          {/* All Stocks Grid */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Semua Saham ({stocks.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stocks.map((stock) => (
                <StockCard key={stock.id} stock={stock} />
              ))}
            </div>
          </div>

          {/* Stocks by Sector */}
          {Object.keys(stocksBySector).length > 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Berdasarkan Sektor</h2>
              {Object.entries(stocksBySector).map(([sector, sectorStocks]) => (
                <div key={sector} className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                    {sector} ({sectorStocks.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sectorStocks.map((stock) => (
                      <StockCard key={stock.id} stock={stock} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}