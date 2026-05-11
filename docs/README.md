# Trading Engine - AI-Powered Personal Trading System

**Build smarter trades with data, not tips.**

A comprehensive trading intelligence platform that combines market data ingestion, stock screening, backtesting, trading journals, and AI-assisted analysis — all in one integrated system.

---

## 🎯 What This Solves

Traditional traders rely on:
- ❌ Random stock tips
- ❌ Gut feelings
- ❌ Unclear rules
- ❌ No analysis of mistakes
- ❌ Emotional decision-making

**Trading Engine provides:**
- ✅ Data-driven stock screening
- ✅ Strategy backtesting with real metrics
- ✅ Trading journal with emotional tracking
- ✅ AI-powered pattern recognition
- ✅ Risk management automation
- ✅ Systematic decision framework

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Python 3.10+ (for backtesting)

### 5-Minute Setup

```bash
# 1. Clone repo (when pushed)
git clone <repo-url>
cd TradingEngine

# 2. Install dependencies
npm install

# 3. Setup environment
cp .env.example .env
# Add your Zerodha API credentials to .env

# 4. Initialize database
npm run db:init

# 5. Start development
npm run dev:all
```

**That's it!** Your dashboard is now at `http://localhost:3000`

---

## 📊 Core Features

### 1. Market Data Engine
- Real-time data from Zerodha Kite API
- Historical OHLC candles (minute & daily)
- Technical indicators (SMA, EMA, RSI, MACD, ATR)
- Automatic data refresh every minute
- Redis caching for performance

### 2. Stock Screener
- Filter by 50+ criteria:
  - Technical: price above DMA, volume, relative strength
  - Fundamental: revenue growth, PE/PB, debt ratio
  - Sector & market cap filters
- Save favorite filter combinations
- AI explanations for each stock

### 3. Backtesting Engine
- Test strategies on 10+ years of historical data
- Get performance metrics:
  - Win rate, profit factor, CAGR
  - Max drawdown, Sharpe ratio
  - Expectancy per trade
- Visualize equity curves
- Optimize parameters

### 4. Trading Journal
- Log every trade with:
  - Entry/exit prices, quantity, profit/loss
  - Emotional state (fear, confidence)
  - Setup type and market condition
  - Screenshots and notes
- AI analyzes patterns:
  - Best/worst setups
  - Time-based performance
  - Emotional impact on results

### 5. Risk Management
- Position sizing calculator
- Portfolio exposure tracking
- Sector allocation monitoring
- Daily drawdown limits
- Max daily loss alerts

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│  Frontend (Next.js + React)                 │
│  Dashboard | Screener | Journal | Backtest  │
└───────────────────┬─────────────────────────┘
                    │
┌───────────────────▼─────────────────────────┐
│  Backend (Node.js + Express)                │
│  Routes | Models | Services                 │
└───────────────────┬─────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
    ┌───▼───┐  ┌───▼────┐  ┌──▼──┐
    │ Postgres│  │ Redis  │  │ APIs│
    │ (Data)  │  │(Cache) │  │Zero │
    └────────┘  └────────┘  └─────┘
```

---

## 🔌 Data Sources

| Source | Status | Update | Coverage |
|--------|--------|--------|----------|
| Zerodha Kite | ✅ Primary | Real-time | NSE/MCX |
| Upstox | ✅ Backup | Real-time | NSE/MCX |
| Polygon | 🔜 Phase 2 | Real-time | US Market |
| AlphaVantage | 🔜 Phase 2 | Delayed | International |

**Get your Zerodha API key:** https://kite.zerodha.com/settings/api/tokens

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [CLAUDE.md](../CLAUDE.md) | Project overview & setup |
| [QUICK_START.md](./QUICK_START.md) | 5-minute setup guide |
| [API_ENDPOINTS.md](./API_ENDPOINTS.md) | All REST endpoints |
| [DATA_SCHEMA.md](./DATA_SCHEMA.md) | Database tables |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design |
| [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) | Zerodha/Upstox setup |
| [CHANGELOG.md](./CHANGELOG.md) | Recent updates |

---

## 🔄 Development Phases

### Phase 1 ✅ Foundation (In Progress)
- [x] Git setup
- [x] Project structure
- [x] Backend (Express)
- [x] Database schema
- [ ] Frontend (Next.js)
- [ ] Integration testing

**Timeline:** 2-3 weeks

### Phase 2 🔜 AI Layer
- [ ] Claude API integration
- [ ] Natural language screener
- [ ] AI stock analysis
- [ ] Signal scoring

**Timeline:** 2 weeks

### Phase 3 🔜 Backtesting
- [ ] Backtesting engine (vectorbt)
- [ ] Strategy optimization
- [ ] Performance charts

**Timeline:** 3 weeks

### Phase 4 🔜 Trading Journal
- [ ] Trade logging UI
- [ ] Emotional analysis
- [ ] Pattern detection AI

**Timeline:** 2 weeks

### Phase 5 🔜 Advanced
- [ ] Options analytics
- [ ] ML-based ranking
- [ ] Telegram bot alerts
- [ ] Portfolio optimizer

**Timeline:** Ongoing

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express, PostgreSQL, Redis
**Frontend:** Next.js, React, Tailwind CSS, TradingView Charts
**Python:** pandas, vectorbt, ta-lib, scikit-learn
**AI:** Claude API, OpenAI, Ollama (local LLMs)
**Deployment:** Docker, AWS/GCP

---

## 📖 Key Commands

```bash
# Development
npm run dev:backend          # Start backend only
npm run dev:frontend         # Start frontend only
npm run dev:all              # Start both

# Database
npm run db:init              # Create database tables
npm run db:seed              # Load sample data

# Documentation
npm run docs:sync            # Auto-generate docs
npm run setup:hooks          # Install git hooks

# Testing (coming soon)
npm test                     # Run test suite
npm run test:e2e             # End-to-end tests
```

---

## 🔐 Security

- API credentials stored in `.env` (git-ignored)
- No hardcoded secrets
- HTTPS ready for production
- CORS enabled for frontend
- Request validation with Joi

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes (documentation auto-syncs)
3. Commit: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open pull request

---

## 📞 Support

**Author:** Harshit Gupta (mohit.sahu@fretron.in)
**Documentation:** See `CLAUDE.md` and individual doc files
**Zerodha API:** https://kite.trade/

---

## 📝 License

MIT License - See LICENSE file

---

**Built with ❤️ for traders who want to be systematic, not emotional.**

*"Your edge isn't prediction. It's better systems, faster analysis, and consistent execution."*
