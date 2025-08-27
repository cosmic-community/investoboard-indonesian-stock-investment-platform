import { getStocks, getMarketNews, getPortfolios } from '@/lib/cosmic'
import StockCard from '@/components/StockCard'
import NewsCard from '@/components/NewsCard'
import PortfolioCard from '@/components/PortfolioCard'
import DashboardStats from '@/components/DashboardStats'
import { TrendingUp, Newspaper, Briefcase } from 'lucide-react'

export default async function HomePage() {
  const [stocks, news, portfolios] = await Promise.all([
    getStocks(),
    getMarketNews(),
    getPortfolios()
  ])

  // Get featured news (priority articles)
  const featuredNews = news.filter(article => article.metadata.priority).slice(0, 3)
  const regularNews = news.filter(article => !article.metadata.priority).slice(0, 3)
  const displayNews = featuredNews.length > 0 ? featuredNews : regularNews.slice(0, 3)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          📈 InvestoBoard
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Platform investasi saham Indonesia yang komprehensif
        </p>
        
        {/* Dashboard Stats */}
        <DashboardStats stocks={stocks} portfolios={portfolios} />
      </div>

      {/* Stocks Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">Saham Terkini</h2>
        </div>
        
        {stocks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">Tidak ada data saham tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stocks.map((stock) => (
              <StockCard key={stock.id} stock={stock} />
            ))}
          </div>
        )}
      </section>

      {/* Market News Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Newspaper className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Berita Pasar</h2>
        </div>
        
        {displayNews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">Tidak ada berita tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {displayNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>

      {/* Portfolios Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Briefcase className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Portofolio Investasi</h2>
        </div>
        
        {portfolios.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500">Tidak ada portofolio tersedia</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portfolios.slice(0, 4).map((portfolio) => (
              <PortfolioCard key={portfolio.id} portfolio={portfolio} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}