import Link from 'next/link'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full">
            <Search className="w-12 h-12 text-blue-600" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Halaman Tidak Ditemukan
        </h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Maaf, halaman yang Anda cari tidak dapat ditemukan. 
          Halaman mungkin telah dipindahkan atau tidak tersedia.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            <Home className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          
          <Link
            href="/stocks"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors font-medium"
          >
            <Search className="w-4 h-4" />
            Lihat Saham
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">Atau coba kunjungi:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/news" className="text-blue-600 hover:text-blue-700 hover:underline">
              Berita Pasar
            </Link>
            <Link href="/portfolios" className="text-blue-600 hover:text-blue-700 hover:underline">
              Portofolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}