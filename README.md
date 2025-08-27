# 📈 InvestoBoard - Indonesian Stock Investment Platform

![App Preview](https://imgix.cosmicjs.com/21ba8f60-838c-11f0-8ece-89921cbea84a-photo-1611974789855-9c2a0a7236a3-1756329830399.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive Indonesian stock investment platform built with Next.js and powered by Cosmic. Track real-time stock prices, manage investment portfolios, and stay updated with the latest market news from the Indonesian Stock Exchange (IDX).

## ✨ Features

- **📊 Real-time Stock Dashboard** - Track Indonesian stocks (BBRI, TLKM, ASII) with live price updates
- **💼 Portfolio Management** - Create and manage diversified investment portfolios
- **📰 Financial News** - Latest market news with related stock connections
- **🔍 Multi-sector Analysis** - Banking, telecommunications, automotive sectors
- **📱 Responsive Design** - Optimized for desktop and mobile trading
- **⚡ Performance Metrics** - Track returns, market cap, and price changes
- **🔗 Stock Relationships** - Connect news articles with relevant stocks
- **📈 Risk Assessment** - Portfolio risk level classification

<!-- CLONE_PROJECT_BUTTON -->

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> Buat aplikasi investasi saham

### Code Generation Prompt

> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠 Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic CMS** - Headless content management
- **Lucide React** - Modern icon library

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd investoboard
```

2. **Install dependencies**
```bash
bun install
```

3. **Configure environment variables**
```bash
cp .env.example .env.local
```

Add your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. **Run the development server**
```bash
bun dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Stocks
```typescript
import { cosmic } from '@/lib/cosmic'

export async function getStocks() {
  try {
    const response = await cosmic.objects
      .find({ type: 'stocks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Stock[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Fetching Market News
```typescript
export async function getMarketNews() {
  try {
    const response = await cosmic.objects
      .find({ type: 'market-news' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as MarketNews[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Fetching Portfolios
```typescript
export async function getPortfolios() {
  try {
    const response = await cosmic.objects
      .find({ type: 'portfolios' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Portfolio[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

## 🎯 Cosmic CMS Integration

This application integrates with your existing Cosmic content structure:

### Content Types
- **Stocks** 📈 - Indonesian stock data with real-time prices
- **Market News** 📰 - Financial news with stock relationships  
- **Portfolios** 💼 - Investment portfolio management

### Key Features
- **Object Relationships** - News articles linked to relevant stocks
- **Portfolio Holdings** - Stocks connected to investment portfolios
- **Real-time Data** - Current prices and market performance
- **Risk Classification** - Portfolio risk level management

### Metadata Structure
- **Stock Metadata**: Symbol, company name, current price, market cap, sector
- **News Metadata**: Headline, content, category, author, related stocks, priority
- **Portfolio Metadata**: Owner, total value, return percentage, holdings, risk level

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
bun run build
vercel --prod
```

### Netlify
```bash
bun run build
netlify deploy --prod --dir=out
```

### Environment Variables
Set these in your deployment platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
