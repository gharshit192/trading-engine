import Link from 'next/link'

export default function Screener() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            📊 Trading Engine
          </Link>
          <nav className="space-x-6">
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600">
              Dashboard
            </Link>
            <Link href="/screener" className="font-semibold text-blue-600">
              Screener
            </Link>
            <Link href="/watchlist" className="text-gray-600 hover:text-blue-600">
              Watchlist
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Stock Screener</h1>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔨</div>
            <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
            <p className="text-gray-600 mb-6">Stock Screener is under development</p>
            <p className="text-gray-500 text-sm mb-6">
              This component will allow you to filter 5000+ NSE stocks by technical and fundamental criteria
            </p>
            <Link href="/dashboard" className="text-blue-600 hover:underline font-semibold">
              ← Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <h3 className="font-bold text-lg mb-3">🎯 Upcoming Features</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Technical filters (SMA, EMA, RSI, MACD, ATR)</li>
            <li>✓ Fundamental filters (PE, PB, growth rates)</li>
            <li>✓ Sector and market cap filters</li>
            <li>✓ Save and reuse filter combinations</li>
            <li>✓ AI explanations for each stock</li>
            <li>✓ One-click watchlist addition</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
