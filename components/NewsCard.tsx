import Link from 'next/link'
import { MarketNews } from '@/types'
import { formatRelativeTime, generateExcerpt } from '@/lib/utils'
import { Clock, Star, TrendingUp } from 'lucide-react'

interface NewsCardProps {
  article: MarketNews
}

export default function NewsCard({ article }: NewsCardProps) {
  const excerpt = generateExcerpt(article.metadata.content, 120)
  const relatedStocksCount = article.metadata.related_stocks?.length || 0

  return (
    <Link href={`/news/${article.slug}`}>
      <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {article.metadata.priority && (
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
              )}
              <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                {article.metadata.category?.value || 'Berita Pasar'}
              </span>
              {relatedStocksCount > 0 && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <TrendingUp className="w-3 h-3" />
                  <span>{relatedStocksCount} saham</span>
                </div>
              )}
            </div>
            
            <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
              {article.metadata.headline}
            </h3>
          </div>
          
          {article.metadata.featured_image?.imgix_url && (
            <img
              src={`${article.metadata.featured_image.imgix_url}?w=120&h=80&fit=crop&auto=format,compress`}
              alt={article.metadata.headline}
              width="120"
              height="80"
              className="rounded-lg object-cover ml-4 flex-shrink-0"
            />
          )}
        </div>

        {/* Content Preview */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            {article.metadata.author && (
              <span>Oleh {article.metadata.author}</span>
            )}
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatRelativeTime(article.created_at)}</span>
            </div>
          </div>
          
          {/* Related Stocks Preview */}
          {article.metadata.related_stocks && article.metadata.related_stocks.length > 0 && (
            <div className="flex items-center gap-1">
              {article.metadata.related_stocks.slice(0, 3).map((stock, index) => (
                <span
                  key={stock.id}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                >
                  {stock.metadata.symbol}
                </span>
              ))}
              {article.metadata.related_stocks.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{article.metadata.related_stocks.length - 3} lainnya
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}