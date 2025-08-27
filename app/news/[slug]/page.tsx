// app/news/[slug]/page.tsx
import { getNewsArticle, getMarketNews } from '@/lib/cosmic'
import { formatRelativeTime, formatDate } from '@/lib/utils'
import { Calendar, Clock, User, Star, TrendingUp } from 'lucide-react'
import StockCard from '@/components/StockCard'
import NewsCard from '@/components/NewsCard'
import { notFound } from 'next/navigation'

interface NewsPageProps {
  params: Promise<{ slug: string }>
}

export default async function NewsPage({ params }: NewsPageProps) {
  const { slug } = await params
  const [article, allNews] = await Promise.all([
    getNewsArticle(slug),
    getMarketNews()
  ])

  if (!article) {
    notFound()
  }

  // Get related news from the same category (excluding current article)
  const relatedNews = allNews.filter(news => 
    news.id !== article.id && 
    news.metadata.category?.key === article.metadata.category?.key
  ).slice(0, 3)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Article Header */}
        <article className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          {/* Featured Image */}
          {article.metadata.featured_image?.imgix_url && (
            <div className="w-full h-64 md:h-80 relative">
              <img
                src={`${article.metadata.featured_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
                alt={article.metadata.headline}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8">
            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {article.metadata.priority && (
                <div className="flex items-center gap-1 text-yellow-600">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">Prioritas</span>
                </div>
              )}
              
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                {article.metadata.category?.value || 'Berita Pasar'}
              </span>

              {article.metadata.related_stocks && article.metadata.related_stocks.length > 0 && (
                <div className="flex items-center gap-1 text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">{article.metadata.related_stocks.length} saham terkait</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {article.metadata.headline}
            </h1>

            {/* Author and Date */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-6 border-b border-gray-200">
              {article.metadata.author && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Oleh {article.metadata.author}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(article.created_at)}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{formatRelativeTime(article.created_at)}</span>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.metadata.content }}
            />
          </div>
        </article>

        {/* Related Stocks */}
        {article.metadata.related_stocks && article.metadata.related_stocks.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Saham Terkait ({article.metadata.related_stocks.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {article.metadata.related_stocks.map((stock) => (
                <StockCard key={stock.id} stock={stock} />
              ))}
            </div>
          </section>
        )}

        {/* Related News */}
        {relatedNews.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Berita Terkait
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {relatedNews.map((news) => (
                <NewsCard key={news.id} article={news} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({ params }: NewsPageProps) {
  const { slug } = await params
  const article = await getNewsArticle(slug)

  if (!article) {
    return {
      title: 'Berita Tidak Ditemukan - InvestoBoard',
    }
  }

  return {
    title: `${article.metadata.headline} | InvestoBoard`,
    description: article.metadata.content.replace(/<[^>]*>/g, '').substring(0, 160),
    openGraph: {
      title: article.metadata.headline,
      description: article.metadata.content.replace(/<[^>]*>/g, '').substring(0, 160),
      images: article.metadata.featured_image?.imgix_url ? [
        {
          url: `${article.metadata.featured_image.imgix_url}?w=1200&h=630&fit=crop&auto=format`,
          width: 1200,
          height: 630,
          alt: article.metadata.headline,
        }
      ] : [],
    },
  }
}