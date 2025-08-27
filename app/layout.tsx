import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import CosmicBadge from '@/components/CosmicBadge'

export const metadata: Metadata = {
  title: 'InvestoBoard - Indonesian Stock Investment Platform',
  description: 'Track Indonesian stocks, manage portfolios, and stay updated with market news from IDX',
  keywords: 'Indonesian stocks, IDX, investment, portfolio, BBRI, TLKM, ASII, stock market',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="id">
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
      </head>
      <body>
        <Header />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}