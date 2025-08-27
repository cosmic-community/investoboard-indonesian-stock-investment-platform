/**
 * Format Indonesian Rupiah currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format number with Indonesian locale
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('id-ID').format(num)
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  const formatted = Math.abs(value).toFixed(2)
  return `${value >= 0 ? '+' : '-'}${formatted}%`
}

/**
 * Get performance color class based on change value
 */
export function getPerformanceColor(change: number): string {
  if (change > 0) return 'text-green-600'
  if (change < 0) return 'text-red-600'
  return 'text-gray-600'
}

/**
 * Get performance background color class
 */
export function getPerformanceBgColor(change: number): string {
  if (change > 0) return 'bg-green-50'
  if (change < 0) return 'bg-red-50'
  return 'bg-gray-50'
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

/**
 * Format date for Indonesian locale
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) {
    return 'Baru saja'
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return `${diffInMinutes} menit yang lalu`
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return `${diffInHours} jam yang lalu`
  }
  
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 7) {
    return `${diffInDays} hari yang lalu`
  }
  
  return formatDate(dateString)
}

/**
 * Get risk level color
 */
export function getRiskLevelColor(riskLevel: string): string {
  switch (riskLevel.toLowerCase()) {
    case 'conservative':
      return 'text-green-600 bg-green-50'
    case 'moderate':
      return 'text-yellow-600 bg-yellow-50'
    case 'aggressive':
      return 'text-red-600 bg-red-50'
    default:
      return 'text-gray-600 bg-gray-50'
  }
}

/**
 * Calculate portfolio allocation percentage
 */
export function calculateAllocation(holdingValue: number, totalValue: number): number {
  if (totalValue === 0) return 0
  return (holdingValue / totalValue) * 100
}

/**
 * Get sector color for visualization
 */
export function getSectorColor(sector: string): string {
  switch (sector.toLowerCase()) {
    case 'banking':
      return 'bg-blue-500'
    case 'telecommunications':
      return 'bg-purple-500'
    case 'automotive':
      return 'bg-green-500'
    case 'mining':
      return 'bg-orange-500'
    case 'consumer':
      return 'bg-pink-500'
    case 'technology':
      return 'bg-indigo-500'
    default:
      return 'bg-gray-500'
  }
}

/**
 * Clean HTML content for preview
 */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').trim()
}

/**
 * Generate excerpt from HTML content
 */
export function generateExcerpt(html: string, maxLength: number = 160): string {
  const cleanText = stripHtml(html)
  return truncateText(cleanText, maxLength)
}