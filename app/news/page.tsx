import { getMarketNews } from '@/lib/cosmic'
import NewsCard from '@/components/NewsCard'
import { Newspaper, Star } from 'lucide-react'

export const metadata = {
  title: 'Berita Pasar - InvestoBoard',
  description: 'Berita terkini dari pasar saham Indonesia dan analisis finansial',
}

export default async function NewsPage() {
  const allNews = await getMarketNews()

  // Separate priority news and regular news
  const priorityNews = allNews.filter(article => article.metadata.priority)
  const regularNews = allNews.filter(article => !article.metadata.priority)

  // Group news by category
  const newsByCategory = allNews.reduce((acc, article) => {
    const category = article.metadata.category?.value || 'Berita Umum'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(article)
    return acc
  }, {} as Record<string, typeof allNews>)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Newspaper className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Berita Pasar</h1>
        </div>
        <p className="text-gray-600">
          Dapatkan informasi terkini tentang pasar saham Indonesia dan analisis finansial
        </p>
      </div>

      {allNews.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Tidak ada berita</h2>
          <p className="text-gray-600">Berita terbaru akan segera tersedia.</p>
        </div>
      ) : (
        <>
          {/* Priority News */}
          {priorityNews.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <h2 className="text-2xl font-bold text-gray-900">Berita Prioritas</h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {priorityNews.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* All News */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Semua Berita ({allNews.length})
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {allNews.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </section>

          {/* News by Category */}
          {Object.keys(newsByCategory).length > 1 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Berdasarkan Kategori</h2>
              {Object.entries(newsByCategory).map(([category, categoryNews]) => (
                <div key={category} className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                    {category} ({categoryNews.length})
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {categoryNews.slice(0, 4).map((article) => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                  {categoryNews.length > 4 && (
                    <div className="mt-4 text-center">
                      <p className="text-sm text-gray-600">
                        Dan {categoryNews.length - 4} berita lainnya dalam kategori {category}...
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  )
}