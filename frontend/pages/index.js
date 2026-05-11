import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">📊 Trading Engine</div>
          <div className="space-x-4">
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600">
              Dashboard
            </Link>
            <Link href="/screener" className="text-gray-600 hover:text-blue-600">
              Screener
            </Link>
            <Link href="/watchlist" className="text-gray-600 hover:text-blue-600">
              Watchlist
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Build Smarter Trades with Data
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-powered trading engine combining market data, screening, backtesting, and journaling
          </p>

          <div className="space-y-4 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Feature icon="📈" title="Stock Screener" desc="Filter 5000+ NSE stocks with 50+ criteria" />
              <Feature icon="⏮️" title="Backtesting" desc="Test strategies on 10 years of data" />
              <Feature icon="📔" title="Trading Journal" desc="Track trades and emotional patterns" />
              <Feature icon="🤖" title="AI Analysis" desc="Pattern detection and insights" />
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              Go to Dashboard
            </Link>
            <a
              href="https://kite.zerodha.com"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 font-semibold"
            >
              Connect Zerodha →
            </a>
          </div>
        </div>

        {/* Status Section */}
        <div className="mt-16 bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">🚀 Phase 1 Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatusCard title="Backend" status="Running" color="green" port="5000" />
            <StatusCard title="Frontend" status="Running" color="green" port="3000" />
            <StatusCard title="Database" status="Connecting..." color="yellow" port="5432" />
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-12 bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <h3 className="font-bold text-lg mb-3">📝 Next Steps</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Add your Zerodha API credentials to .env</li>
            <li>○ Initialize database: npm run db:init</li>
            <li>○ Add stocks to watchlist</li>
            <li>○ Run screener with filters</li>
            <li>○ Setup backtesting (Phase 3)</li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p>Trading Engine v0.1.0 — Build smarter trades with data, not tips</p>
          <p className="text-sm mt-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            {' '} | {' '}
            <a href="https://kite.trade" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Zerodha Docs
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

function Feature({ icon, title, desc }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  )
}

function StatusCard({ title, status, color, port }) {
  const colorClass = color === 'green' ? 'text-green-600' : 'text-yellow-600'
  return (
    <div className="border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className={`w-3 h-3 rounded-full ${color === 'green' ? 'bg-green-600' : 'bg-yellow-600'}`}></span>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className={`${colorClass} text-sm`}>{status}</p>
      <p className="text-gray-500 text-xs mt-2">Port: {port}</p>
    </div>
  )
}
