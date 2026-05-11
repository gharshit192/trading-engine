# Trading Engine - Project Documentation

## Project Overview

**Goal:** Build an AI-powered personal trading engine and dashboard that helps you screen stocks, backtest strategies, analyze trading behavior, manage risk, and generate buy/sell watchlists.

**Status:** Phase 1 - Foundation (Market Data + Screener)

**Timeline:** 
- Phase 1 (Foundation): 2-3 weeks
- Phase 2 (AI Layer): 2 weeks  
- Phase 3 (Backtesting): 3 weeks
- Phase 4 (Trading Journal): 2 weeks
- Phase 5 (Advanced): Ongoing

---

## Tech Stack

### Backend
- **Runtime:** Node.js (JavaScript)
- **Framework:** Express.js
- **Database:** PostgreSQL (primary) + Redis (caching)
- **Data APIs:** Zerodha Kite (primary), Upstox (backup)

### Frontend
- **Framework:** Next.js 14 + React
- **Styling:** Tailwind CSS
- **Charts:** TradingView Lightweight Charts

### Python Services
- **Backtesting:** vectorbt, backtrader
- **Indicators:** ta-lib, pandas, numpy
- **ML:** scikit-learn, prophet

### AI/LLM
- **Phase 2:** Claude API / OpenAI (fallback)
- **Phase 2+:** Ollama (local LLMs - Mistral/Llama2)

---

## Data Architecture

### Data Flow
```
Zerodha API
    ↓
Backend (Node.js) - Ingest & Transform
    ↓
PostgreSQL - Persistent Storage
    ↓
Redis - Real-time Cache
    ↓
Frontend (Next.js) - Display
```

### Data Sources
- **Primary:** Zerodha Kite API (Indian market, real-time)
- **Backup:** Upstox API
- **International:** Polygon (Phase 2+)

---

## Project Structure

```
TradingEngine/
├── backend/               # Node.js API server
├── frontend/              # Next.js dashboard
├── python/                # Backtesting & ML worker
├── database/              # SQL schemas & migrations
├── scripts/               # Automation & initialization
├── docs/                  # Auto-generated documentation
└── .git/                  # Git repository
```

---

## Core Modules (Phase 1)

### 1. Market Data Engine
- **Purpose:** Fetch live + historical OHLC data
- **Data:** Stocks, candles, indicators, volumes
- **Storage:** PostgreSQL candles table, Redis cache
- **Service:** `backend/services/zerodha-service.js`

### 2. Stock Screener Engine
- **Purpose:** Filter NSE stocks by criteria
- **Features:** Technical + fundamental filters, AI explanations
- **Routes:** `GET /api/stocks`, `POST /api/screener`

### 3. Watchlist Manager
- **Purpose:** Track favorite stocks
- **Features:** Create watchlists, add/remove stocks, price alerts
- **Routes:** `POST /api/watchlist`, `GET /api/watchlist/:id`

### 4. Technical Indicators
- **Purpose:** Calculate SMA, EMA, RSI, MACD, ATR, etc.
- **Storage:** indicators table (pre-calculated)
- **Service:** `backend/services/indicator-service.js`

---

## Development Workflow

### Before Every Commit
- Documentation is auto-synced via `scripts/docs-sync.js`
- Git pre-commit hook updates: `API_ENDPOINTS.md`, `ARCHITECTURE.md`, `DATA_SCHEMA.md`
- No manual doc updates needed

### Adding New Features
1. Create code in `backend/routes` or `services`
2. Run `npm run docs:sync` (or let pre-commit do it)
3. Commit - docs auto-update
4. Check `docs/API_ENDPOINTS.md` for accuracy

---

## Environment Setup

### Required Tools
- Node.js 18+ (backend)
- PostgreSQL 14+ (database)
- Redis 6+ (caching)
- Python 3.10+ (backtesting)

### Initial Setup
```bash
# 1. Clone repo (when pushed)
# 2. Copy .env.example to .env
cp .env.example .env

# 3. Add Zerodha credentials to .env
# (Get from https://kite.zerodha.com/settings/api/tokens)

# 4. Initialize database
npm run db:init

# 5. Start backend
cd backend && npm run dev

# 6. Start frontend (new terminal)
cd frontend && npm run dev
```

---

## Key Endpoints (Phase 1)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/health` | Health check |
| GET | `/api/stocks` | List all stocks |
| GET | `/api/stocks/:symbol/candles` | Get OHLC data |
| GET | `/api/stocks/:symbol/indicators` | Get technical indicators |
| POST | `/api/watchlist` | Create watchlist |
| GET | `/api/watchlist/:id` | Get watchlist items |
| GET | `/api/screener` | Run stock screener |

---

## Database Tables (Phase 1)

- `stocks` - Master stock list
- `candles` - OHLC data (minute + daily)
- `indicators` - Pre-calculated technical indicators
- `watchlist` - User watchlists
- `watchlist_items` - Stocks in watchlist
- `alerts` - User alerts
- `trades` - Trading journal (Phase 4)

---

## Git Workflow

### Local Git Only (For Now)
```bash
git init              # ✓ Done
git config user.email "mohit.sahu@fretron.in"  # ✓ Done
git config user.name "Harshit Gupta"          # ✓ Done
```

### When Ready to Push Remote
```bash
git remote add origin https://github.com/yourusername/trading-engine.git
git branch -M main
git push -u origin main
```

**Note:** Store PAT in `.env` when ready, never hardcode in code.

---

## Documentation

### Auto-Generated (DO NOT EDIT)
- `docs/API_ENDPOINTS.md` - From backend routes
- `docs/ARCHITECTURE.md` - From folder structure
- `docs/DATA_SCHEMA.md` - From database/schema.sql
- `docs/CHANGELOG.md` - From git commits

### Manual (Keep Updated)
- `docs/README.md` - Overview
- `docs/QUICK_START.md` - Setup guide
- `docs/INTEGRATION_GUIDE.md` - API integrations

---

## Useful Commands

```bash
# Backend
cd backend
npm install        # Install dependencies
npm run dev        # Start dev server
npm run build      # Build for production

# Frontend
cd frontend
npm install
npm run dev        # Start dev server
npm run build      # Build for production

# Database
npm run db:init    # Initialize database
npm run db:seed    # Load sample data

# Documentation
npm run docs:sync  # Update all docs

# Scripts
npm run setup:hooks  # Install git hooks
```

---

## Phase 1 Checklist

- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000
- [ ] PostgreSQL connected and tables created
- [ ] Zerodha API working (test with GET /api/health)
- [ ] Watchlist CRUD operations working
- [ ] Stock screener filtering working
- [ ] Technical indicators calculating
- [ ] Real-time data caching with Redis
- [ ] Documentation auto-sync working
- [ ] All endpoints documented

---

## Contact & Support

**Author:** Harshit Gupta (mohit.sahu@fretron.in)
**GitHub:** [Your GitHub URL]
**Zerodha API Docs:** https://kite.trade/

---

**Last Updated:** May 11, 2026
