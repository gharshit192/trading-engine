-- =============================================
-- Trading Engine Database Schema
-- =============================================
-- PostgreSQL Database for Trading Engine Phase 1
-- Tables: stocks, candles, indicators, watchlist, alerts, trades

-- =============================================
-- STOCKS TABLE
-- =============================================
-- Master list of all NSE stocks
CREATE TABLE IF NOT EXISTS stocks (
  id SERIAL PRIMARY KEY,
  symbol VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  sector VARCHAR(100),
  market_cap BIGINT,
  exchange VARCHAR(10) DEFAULT 'NSE',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_stocks_symbol ON stocks(symbol);
CREATE INDEX idx_stocks_sector ON stocks(sector);
CREATE INDEX idx_stocks_market_cap ON stocks(market_cap);

-- =============================================
-- CANDLES TABLE (OHLC Data)
-- =============================================
-- Historical candlestick data (minute and daily)
CREATE TABLE IF NOT EXISTS candles (
  id SERIAL PRIMARY KEY,
  stock_id INTEGER NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
  timestamp TIMESTAMP NOT NULL,
  open DECIMAL(10, 2) NOT NULL,
  high DECIMAL(10, 2) NOT NULL,
  low DECIMAL(10, 2) NOT NULL,
  close DECIMAL(10, 2) NOT NULL,
  volume BIGINT DEFAULT 0,
  timeframe VARCHAR(10) DEFAULT 'daily',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_candles_stock_timestamp ON candles(stock_id, timestamp DESC);
CREATE INDEX idx_candles_timeframe ON candles(stock_id, timeframe);
CREATE UNIQUE INDEX idx_candles_unique_timestamp ON candles(stock_id, timestamp, timeframe);

-- =============================================
-- INDICATORS TABLE
-- =============================================
-- Pre-calculated technical indicators
CREATE TABLE IF NOT EXISTS indicators (
  id SERIAL PRIMARY KEY,
  candle_id INTEGER NOT NULL REFERENCES candles(id) ON DELETE CASCADE,
  stock_id INTEGER NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
  timestamp TIMESTAMP NOT NULL,
  sma_20 DECIMAL(10, 2),
  sma_50 DECIMAL(10, 2),
  sma_200 DECIMAL(10, 2),
  ema_20 DECIMAL(10, 2),
  ema_50 DECIMAL(10, 2),
  rsi DECIMAL(5, 2),
  macd DECIMAL(10, 4),
  macd_signal DECIMAL(10, 4),
  macd_histogram DECIMAL(10, 4),
  atr DECIMAL(10, 2),
  bb_upper DECIMAL(10, 2),
  bb_middle DECIMAL(10, 2),
  bb_lower DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_indicators_stock_timestamp ON indicators(stock_id, timestamp DESC);
CREATE INDEX idx_indicators_candle ON indicators(candle_id);

-- =============================================
-- WATCHLIST TABLE
-- =============================================
-- User watchlists for tracking favorite stocks
CREATE TABLE IF NOT EXISTS watchlist (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) DEFAULT 'default_user',
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_watchlist_user ON watchlist(user_id);

-- =============================================
-- WATCHLIST_ITEMS TABLE
-- =============================================
-- Stocks in each watchlist
CREATE TABLE IF NOT EXISTS watchlist_items (
  id SERIAL PRIMARY KEY,
  watchlist_id INTEGER NOT NULL REFERENCES watchlist(id) ON DELETE CASCADE,
  stock_id INTEGER NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_watchlist_items_watchlist ON watchlist_items(watchlist_id);
CREATE INDEX idx_watchlist_items_stock ON watchlist_items(stock_id);
CREATE UNIQUE INDEX idx_watchlist_items_unique ON watchlist_items(watchlist_id, stock_id);

-- =============================================
-- ALERTS TABLE
-- =============================================
-- User alerts for price movements, volume spikes, etc.
CREATE TABLE IF NOT EXISTS alerts (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) DEFAULT 'default_user',
  stock_id INTEGER NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
  condition VARCHAR(50) NOT NULL,
  threshold DECIMAL(10, 2) NOT NULL,
  alert_type VARCHAR(20) DEFAULT 'price',
  is_active BOOLEAN DEFAULT TRUE,
  triggered_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_alerts_user ON alerts(user_id);
CREATE INDEX idx_alerts_stock ON alerts(stock_id);
CREATE INDEX idx_alerts_active ON alerts(is_active);

-- =============================================
-- TRADES TABLE (For Trading Journal - Phase 4)
-- =============================================
-- User trading journal entries
CREATE TABLE IF NOT EXISTS trades (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) DEFAULT 'default_user',
  symbol VARCHAR(20) NOT NULL,
  entry_price DECIMAL(10, 2) NOT NULL,
  exit_price DECIMAL(10, 2),
  quantity INTEGER NOT NULL,
  entry_time TIMESTAMP NOT NULL,
  exit_time TIMESTAMP,
  pnl DECIMAL(15, 2),
  pnl_percent DECIMAL(10, 4),
  strategy_name VARCHAR(255),
  timeframe VARCHAR(10),
  setup_type VARCHAR(50),
  market_condition VARCHAR(50),
  confidence_level INTEGER,
  fear_level INTEGER,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trades_user ON trades(user_id);
CREATE INDEX idx_trades_symbol ON trades(symbol);
CREATE INDEX idx_trades_entry_time ON trades(entry_time DESC);

-- =============================================
-- SCREENER_FILTERS TABLE (For Saved Screeners)
-- =============================================
-- Save and reuse stock screener filters
CREATE TABLE IF NOT EXISTS screener_filters (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) DEFAULT 'default_user',
  name VARCHAR(255) NOT NULL,
  description TEXT,
  filters JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_screener_filters_user ON screener_filters(user_id);

-- =============================================
-- BACKTEST_RESULTS TABLE (For Phase 3)
-- =============================================
-- Store backtesting results
CREATE TABLE IF NOT EXISTS backtest_results (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(100) DEFAULT 'default_user',
  strategy_name VARCHAR(255) NOT NULL,
  symbol VARCHAR(20),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  initial_capital DECIMAL(15, 2),
  final_capital DECIMAL(15, 2),
  total_return DECIMAL(10, 4),
  cagr DECIMAL(10, 4),
  max_drawdown DECIMAL(10, 4),
  win_rate DECIMAL(5, 2),
  profit_factor DECIMAL(10, 4),
  sharpe_ratio DECIMAL(10, 4),
  total_trades INTEGER,
  winning_trades INTEGER,
  losing_trades INTEGER,
  consecutive_wins INTEGER,
  consecutive_losses INTEGER,
  parameters JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_backtest_results_user ON backtest_results(user_id);
CREATE INDEX idx_backtest_results_strategy ON backtest_results(strategy_name);

-- =============================================
-- SAMPLE DATA (Optional - for testing)
-- =============================================
-- Insert sample stocks for testing
-- Note: Uncomment these lines for local testing only
/*
INSERT INTO stocks (symbol, name, sector, market_cap, exchange)
VALUES
  ('SBIN-EQ', 'State Bank of India', 'Banking', 500000000000, 'NSE'),
  ('INFY-EQ', 'Infosys Limited', 'IT', 600000000000, 'NSE'),
  ('TCS-EQ', 'Tata Consultancy Services', 'IT', 1500000000000, 'NSE'),
  ('HDFC-EQ', 'HDFC Bank Limited', 'Banking', 1200000000000, 'NSE'),
  ('RELIANCE-EQ', 'Reliance Industries Limited', 'Energy', 2000000000000, 'NSE');
*/

-- =============================================
-- HELPFUL QUERIES
-- =============================================
/*
-- Get latest candlestick data for a stock
SELECT * FROM candles
WHERE stock_id = (SELECT id FROM stocks WHERE symbol = 'SBIN-EQ')
AND timeframe = 'daily'
ORDER BY timestamp DESC
LIMIT 100;

-- Get stocks by sector
SELECT * FROM stocks WHERE sector = 'Banking' ORDER BY market_cap DESC;

-- Get indicators for a specific candle
SELECT * FROM indicators
WHERE stock_id = (SELECT id FROM stocks WHERE symbol = 'SBIN-EQ')
ORDER BY timestamp DESC
LIMIT 50;

-- Get watchlist items
SELECT s.* FROM stocks s
INNER JOIN watchlist_items wi ON s.id = wi.stock_id
WHERE wi.watchlist_id = 1
ORDER BY wi.added_at DESC;

-- Get trading journal entries
SELECT * FROM trades
WHERE user_id = 'default_user'
ORDER BY entry_time DESC;
*/
