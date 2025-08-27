import Link from 'next/link'
import { TrendingUp, Newspaper, Briefcase, BarChart3 } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
          >
            <BarChart3 className="w-8 h-8 text-blue-600" />
            <span>InvestoBoard</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/stocks" 
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Saham</span>
            </Link>
            
            <Link 
              href="/news" 
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Newspaper className="w-4 h-4" />
              <span>Berita</span>
            </Link>
            
            <Link 
              href="/portfolios" 
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              <span>Portofolio</span>
            </Link>
          </nav>

          {/* Mobile menu button would go here */}
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}