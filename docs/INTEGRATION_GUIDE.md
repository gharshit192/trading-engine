# API Integration Guide

How to connect to Zerodha, Upstox, and other data providers.

---

## Zerodha Kite API

### Setup

1. **Create Zerodha Account**
   - Sign up at https://www.zerodha.com/
   - Complete KYC and fund account
   - Open trading + demat account

2. **Generate API Token**
   - Log in to https://kite.zerodha.com/
   - Go to Settings → API Tokens
   - Click "Generate Token"
   - Save API Key and API Secret

3. **Add to .env**
   ```bash
   ZERODHA_API_KEY=your_api_key
   ZERODHA_API_SECRET=your_api_secret
   ```

### Implementation

Location: `backend/services/zerodha-service.js`

**Methods available:**

```javascript
const zerodha = new ZerodhaService();

// Get all instruments
const stocks = await zerodha.getInstruments();

// Get historical data
const candles = await zerodha.getHistoricalData(
  'SBIN-EQ',      // Trading symbol
  '2024-01-01',   // From date
  '2024-12-31',   // To date
  'day'           // Interval
);

// Get current quote
const quotes = await zerodha.getQuote(['NSE:SBIN', 'NSE:INFY']);

// Get option chain
const options = await zerodha.getOptionChain('SBIN-EQ');
```

### Documentation

- **Official Docs:** https://kite.trade/
- **API Reference:** https://kite.trade/docs/connect/v3/
- **Node SDK:** https://github.com/zerodhatech/kiteconnect-js

### Rate Limits

- Requests: 2 per second (per API key)
- Max requests/day: Unlimited for real-time quotes
- Historical data: 750 requests/minute

### Pricing

- **Cost:** FREE for account holders
- **Brokerage:** 20 per order (very competitive)

---

## Upstox API

### Setup

1. **Create Upstox Account**
   - Sign up at https://upstox.com/
   - Complete KYC
   - Fund account

2. **Generate API Token**
   - Log in to https://upstox.com/
   - Developer Settings → Apps
   - Create new app
   - Get API Key and API Secret

3. **Add to .env**
   ```bash
   UPSTOX_API_KEY=your_api_key
   UPSTOX_API_SECRET=your_api_secret
   ```

### Implementation

Location: `backend/services/upstox-service.js`

**Methods available:**

```javascript
const upstox = new UpstoxService();

// Get instruments
const stocks = await upstox.getInstruments();

// Get historical data
const candles = await upstox.getHistoricalData(
  'NSE_EQ|INE062A01020',  // Instrument key
  '2024-01-01',
  '2024-12-31',
  'day'
);

// Get quotes
const quotes = await upstox.getQuote(['NSE_EQ|INE062A01020']);

// Option chain
const options = await upstox.getOptionChain('NSE_EQ|INE062A01020');
```

### Documentation

- **Official Docs:** https://upstox.com/developer/api
- **OpenAPI Spec:** https://api.upstox.com/

### Rate Limits

- Requests: 100 per second
- Historical data: Well suited for backtesting

### Pricing

- **Cost:** FREE for first year, then ₹200/month
- **Brokerage:** Varies (from ₹5 to ₹25 per order)

---

## Polygon.io (Phase 2)

Real-time and historical data for US stocks, forex, crypto.

### Setup

```bash
POLYGON_API_KEY=your_api_key
```

### Documentation

https://polygon.io/docs

### Pricing

- Free tier: Limited requests/day
- Pro: $39/month
- Enterprise: Custom

---

## AlphaVantage (Phase 2)

Stock data with technical indicators.

### Setup

```bash
ALPHA_VANTAGE_API_KEY=your_api_key
```

### Documentation

https://www.alphavantage.co/documentation/

### Pricing

- Free: 5 requests/minute
- Premium: $20+/month

---

## Service Architecture

### Service Interface

All data providers implement the same interface:

```javascript
class DataProvider {
  async getInstruments() {}
  async getHistoricalData(symbol, fromDate, toDate, interval) {}
  async getQuote(symbols) {}
  async getOptionChain(symbol) {}
  async isHealthy() {}
}
```

### Fallback Logic

```
Primary: Zerodha Kite
    ↓
Fallback: Upstox
    ↓
Fallback: Polygon (Phase 2)
    ↓
Error: No data available
```

### Adding a New Provider

1. Create `backend/services/new-provider-service.js`
2. Implement the standard interface
3. Add credential to `.env`
4. Update data ingestion service to use it

---

## Data Ingestion Strategy

### Real-time Data

```
Every minute:
1. Fetch latest quote from Zerodha
2. Update candle in database
3. Calculate indicators
4. Cache in Redis
5. Emit WebSocket update to frontend
```

### Historical Data

```
Daily batch job:
1. Fetch previous day candles
2. Store in PostgreSQL
3. Pre-calculate indicators
4. Cache common queries
```

### Error Handling

```javascript
// Automatic retry with exponential backoff
await zerodha._makeRequest(endpoint, {
  retryAttempts: 3,      // Try 3 times
  retryDelay: 1000,      // Start with 1s delay
  exponentialBackoff: true
});
```

---

## Testing Connectivity

### Check Zerodha

```bash
curl -X GET http://localhost:5000/api/health
```

Should show: `"database": "connected"`

### Manual API Test

```javascript
// In Node.js REPL
import { ZerodhaService } from './backend/services/zerodha-service.js';
const z = new ZerodhaService();
const stocks = await z.getInstruments();
console.log(stocks.length); // Should show ~5000
```

---

## Troubleshooting

### "API credentials not configured"

Check `.env` file:
```bash
grep ZERODHA_API .env
```

Should show both key and secret.

### "Connection timeout"

1. Check internet connection
2. Verify API endpoint is accessible
3. Check API rate limits
4. Check firewall/proxy settings

### "Invalid credentials"

1. Verify keys are correct
2. Check API is enabled in Zerodha settings
3. Regenerate token if needed

### "Rate limit exceeded"

1. Implement request queuing
2. Increase delay between requests
3. Use Redis caching
4. Consider paid tier

---

## Next Steps

1. **Set up Zerodha first** (primary data source)
2. **Test with sample stocks** (SBIN, INFY, TCS)
3. **Verify data in PostgreSQL** after 1 minute
4. **Add Upstox as backup** (optional)
5. **Monitor API usage** in Zerodha console

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Blank candlestick data | Ensure market is open (9:15-15:30 IST) |
| Missing indicators | Indicators calculated on EOD |
| Slow data fetch | Check Redis is running |
| API 401 errors | Refresh token in Zerodha settings |
| Timeout errors | Increase timeout in `.env` |

---

**Next:** See [QUICK_START.md](./QUICK_START.md) for full setup process.
