import Link from 'next/link'

export default function Watchlist() {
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
            <Link href="/screener" className="text-gray-600 hover:text-blue-600">
              Screener
            </Link>
            <Link href="/watchlist" className="font-semibold text-blue-600">
              Watchlist
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Watchlists</h1>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👁️</div>
            <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
            <p className="text-gray-600 mb-6">Watchlist feature is under development</p>
            <p className="text-gray-500 text-sm">
              Create and manage your custom watchlists, track real-time prices, and set alerts
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold mb-3">✨ Watchlist Features</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Create multiple watchlists</li>
              <li>• Real-time price updates</li>
              <li>• Add/remove stocks quickly</li>
              <li>• Set custom alerts</li>
              <li>• Share with others</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold mb-3">📊 Pre-built Watchlists</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• NIFTY 50 top movers</li>
              <li>• Momentum stocks</li>
              <li>• Value stocks</li>
              <li>• Bank stocks</li>
              <li>• IT stocks</li>
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <Link href="/dashboard" className="text-blue-600 hover:underline font-semibold">
            ← Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  )
}
