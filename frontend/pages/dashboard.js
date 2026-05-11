import Link from 'next/link'
import { useEffect, useState } from 'react'
import { health } from '../lib/api'

export default function Dashboard() {
  const [systemStatus, setSystemStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkStatus()
  }, [])

  async function checkStatus() {
    try {
      const data = await health.check()
      setSystemStatus(data)
    } catch (error) {
      console.error('Status check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            📊 Trading Engine
          </Link>
          <nav className="space-x-6">
            <Link href="/dashboard" className="font-semibold text-blue-600">
              Dashboard
            </Link>
            <Link href="/screener" className="text-gray-600 hover:text-blue-600">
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
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        {/* System Status */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">🔍 System Status</h2>

          {loading ? (
            <p className="text-gray-600">Checking system health...</p>
          ) : systemStatus ? (
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Status:</span>{' '}
                <span className="text-green-600">{systemStatus.status}</span>
              </p>
              <p>
                <span className="font-semibold">Database:</span>{' '}
                <span className={systemStatus.database === 'connected' ? 'text-green-600' : 'text-red-600'}>
                  {systemStatus.database}
                </span>
              </p>
              <p>
                <span className="font-semibold">Environment:</span> {systemStatus.environment}
              </p>
              <p>
                <span className="font-semibold">Version:</span> {systemStatus.version}
              </p>
            </div>
          ) : (
            <p className="text-red-600">Unable to connect to backend</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ActionCard
            icon="🔎"
            title="Stock Screener"
            desc="Find promising stocks with custom filters"
            href="/screener"
          />
          <ActionCard
            icon="📋"
            title="My Watchlist"
            desc="Track your favorite stocks"
            href="/watchlist"
          />
          <ActionCard
            icon="📊"
            title="Backtest"
            desc="Test trading strategies (Phase 3)"
            href="#"
            disabled
          />
        </div>

        {/* Next Steps */}
        <div className="mt-12 bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <h3 className="font-bold text-lg mb-3">⚙️ Setup Checklist</h3>
          <div className="space-y-2">
            <CheckItem done={!!systemStatus?.database === 'connected'} text="Database connected" />
            <CheckItem done={false} text="Add Zerodha API credentials" link="See .env.example" />
            <CheckItem done={false} text="Create first watchlist" />
            <CheckItem done={false} text="Run stock screener" />
          </div>
        </div>
      </main>
    </div>
  )
}

function ActionCard({ icon, title, desc, href, disabled }) {
  const content = (
    <div className={`bg-white rounded-lg shadow p-6 hover:shadow-lg transition ${disabled ? 'opacity-50' : ''}`}>
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  )

  if (disabled) return content

  return <Link href={href}>{content}</Link>
}

function CheckItem({ done, text, link }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`text-xl ${done ? '✅' : '⭕'}`}></span>
      <span>{text}</span>
      {link && <span className="text-gray-500 text-sm ml-auto">({link})</span>}
    </div>
  )
}
