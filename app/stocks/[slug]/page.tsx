// app/stocks/[slug]/page.tsx
import { getStock, getMarketNews } from '@/lib/cosmic'
import { formatCurrency, formatPercentage, getPerformanceColor } from '@/lib/utils'
import { TrendingUp, TrendingDown, Building2, BarChart3, Newspaper } from 'lucide-react'
import NewsCard from '@/components/NewsCard'
import { notFound } from 'next/navigation'

interface StockPageProps {
  params: Promise<{ slug: string }>
}

export default async function StockPage({ params }: StockPageProps) {
  const { slug } = await params
  const [stock, allNews] = await Promise.all([
    getStock(slug),
    getMarketNews()
  ])

  if (!stock) {
    notFound()
  }

  // Filter news related to this stock
  const relatedNews = allNews.filter(article =>
    article.metadata.related_stocks?.some(relatedStock => relatedStock.id === stock.id)
  )

  const priceChange = stock.metadata.price_change || 0
  const priceChangePercentage = stock.metadata.price_change_percentage || 0

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Stock Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Company Info */}
          <div className="flex items-center space-x-4 flex-1">
            {stock.metadata.company_logo?.imgix_url && (
              <img
                src={`${stock.metadata.company_logo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={`${stock.metadata.company_name} logo`}
                width="80"
                height="80"
                className="rounded-lg object-cover"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {stock.metadata.symbol}
              </h1>
              <h2 className="text-xl text-gray-600 mb-2">
                {stock.metadata.company_name}
              </h2>
              {stock.metadata.sector?.value && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                  <Building2 className="w-4 h-4" />
                  {stock.metadata.sector.value}
                </span>
              )}
            </div>
          </div>

          {/* Price Information */}
          <div className="lg:text-right">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {formatCurrency(stock.metadata.current_price)}
            </div>
            <div className={`flex items-center justify-end space-x-2 ${getPerformanceColor(priceChange)}`}>
              {priceChange > 0 ? (
                <TrendingUp className="w-5 h-5" />
              ) : priceChange < 0 ? (
                <TrendingDown className="w-5 h-5" />
              ) : null}
              <span className="text-lg font-medium">
                {priceChange > 0 ? '+' : ''}{formatCurrency(priceChange)}
              </span>
              <span className="text-lg font-medium">
                ({formatPercentage(priceChangePercentage)})
              </span>
            </div>
            {stock.metadata.market_cap && (
              <div className="text-sm text-gray-600 mt-2">
                Market Cap: {stock.metadata.market_cap}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stock Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Company Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Informasi Perusahaan
            </h3>
            {stock.metadata.description ? (
              <p className="text-gray-700 leading-relaxed">
                {stock.metadata.description}
              </p>
            ) : (
              <p className="text-gray-500 italic">
                Informasi detail perusahaan belum tersedia.
              </p>
            )}
          </div>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Newspaper className="w-5 h-5" />
                Berita Terkait ({relatedNews.length})
              </h3>
              <div className="space-y-4">
                {relatedNews.slice(0, 3).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
              {relatedNews.length > 3 && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    Dan {relatedNews.length - 3} berita lainnya...
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Metrik Utama</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Harga Saat Ini</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(stock.metadata.current_price)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Perubahan Harga</span>
                <span className={`font-medium ${getPerformanceColor(priceChange)}`}>
                  {priceChange > 0 ? '+' : ''}{formatCurrency(priceChange)}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Perubahan (%)</span>
                <span className={`font-medium ${getPerformanceColor(priceChangePercentage)}`}>
                  {formatPercentage(priceChangePercentage)}
                </span>
              </div>
              
              {stock.metadata.market_cap && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Market Cap</span>
                  <span className="font-medium text-gray-900">
                    {stock.metadata.market_cap}
                  </span>
                </div>
              )}
              
              {stock.metadata.sector?.value && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Sektor</span>
                  <span className="font-medium text-gray-900">
                    {stock.metadata.sector.value}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Aksi Cepat</h3>
            <div className="space-y-2">
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                Tambah ke Watchlist
              </button>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                Analisis Teknikal
              </button>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors">
                Lihat Grafik
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: StockPageProps) {
  const { slug } = await params
  const stock = await getStock(slug)

  if (!stock) {
    return {
      title: 'Saham Tidak Ditemukan - InvestoBoard',
    }
  }

  return {
    title: `${stock.metadata.symbol} - ${stock.metadata.company_name} | InvestoBoard`,
    description: `Informasi lengkap saham ${stock.metadata.symbol} (${stock.metadata.company_name}) - harga ${formatCurrency(stock.metadata.current_price)}`,
  }
}