# Quick Start Guide

Get Trading Engine running in 5 minutes.

---

## Prerequisites

```bash
# Check versions
node --version          # Should be 18+
npm --version           # Should be 9+
postgres --version      # Should be 14+
redis-cli --version     # Should be 6+
```

**Don't have these?**
- **Node:** https://nodejs.org/
- **PostgreSQL:** https://www.postgresql.org/download/
- **Redis:** https://redis.io/docs/getting-started/
- Or use Docker: `docker-compose up` (coming soon)

---

## Step 1: Clone & Install

```bash
cd TradingEngine
npm install
```

---

## Step 2: Setup Environment

```bash
# Copy template
cp .env.example .env

# Edit .env and add:
# - ZERODHA_API_KEY=your_key
# - ZERODHA_API_SECRET=your_secret
# - DB_PASSWORD=your_postgres_password
```

**Getting Zerodha credentials:**
1. Log in to https://kite.zerodha.com/
2. Settings → API Tokens
3. Generate API token
4. Copy API Key and API Secret

---

## Step 3: Initialize Database

```bash
npm run db:init
```

You should see:
```
✅ Database initialized successfully!
📈 Total tables: 9
```

---

## Step 4: Install Git Hooks

```bash
npm run setup:hooks
```

This enables automatic documentation updates on every commit.

---

## Step 5: Start Development

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Open your browser:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:3000
- **API Health:** http://localhost:5000/api/health

---

## Verify Installation

### Backend
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "healthy",
  "database": "connected",
  "version": "0.1.0"
}
```

### Frontend
Open http://localhost:3000 in your browser. You should see the home page.

---

## Troubleshooting

### PostgreSQL connection failed

```bash
# Check if PostgreSQL is running
sudo service postgresql status

# Or start it
sudo service postgresql start

# Verify connection
psql -U postgres -h localhost
```

### Redis connection failed

```bash
# Check if Redis is running
redis-cli ping

# Should return: PONG
```

### Port already in use

Change ports in `.env`:
```bash
PORT=5001          # Backend
FRONTEND_PORT=3001 # Frontend (Next.js)
```

### Dependencies not installing

```bash
# Clear cache
npm cache clean --force

# Reinstall
npm install
```

---

## Next Steps

1. **Explore the API:**
   - Visit http://localhost:5000
   - Check all available endpoints

2. **Add some data:**
   - Create a watchlist: POST /api/watchlist
   - Add stocks to it

3. **Read the docs:**
   - See [CLAUDE.md](../CLAUDE.md) for full overview
   - See [API_ENDPOINTS.md](./API_ENDPOINTS.md) for all endpoints
   - See [DATA_SCHEMA.md](./DATA_SCHEMA.md) for database structure

4. **Start Phase 1 checklist:**
   - See [PHASE_1_CHECKLIST.md](./PHASE_1_CHECKLIST.md)

---

## Common Commands

```bash
# Backend development
cd backend && npm run dev

# Frontend development
cd frontend && npm run dev

# Run both at once
npm run dev:all

# Database utilities
npm run db:init          # Create tables
npm run db:seed          # Load sample data

# Documentation
npm run docs:sync        # Generate docs
npm run setup:hooks      # Install git hooks
```

---

## Project Structure

```
TradingEngine/
├── backend/              # API server (Express)
│   ├── services/         # External API integrations
│   ├── models/           # Database models
│   └── routes/           # API endpoints (todo)
├── frontend/             # Dashboard (Next.js)
├── database/             # SQL schema
├── scripts/              # Automation tools
├── docs/                 # Documentation
└── .env.example          # Environment template
```

---

## What's Working Now

✅ Backend API running
✅ Database setup
✅ Health check endpoint
✅ Service templates (Zerodha, Upstox)
✅ Data models (Stock, Candle, Watchlist)

## What's Next

🔜 Frontend setup
🔜 API route implementations
🔜 Real data integration
🔜 Screener functionality
🔜 Phase 1 testing

---

## Need Help?

1. Check [CLAUDE.md](../CLAUDE.md) for complete documentation
2. Review [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for API setup
3. Check error logs in `backend/logs/`
4. Verify environment variables in `.env`

---

**That's it! You're ready to start building.** 🚀
