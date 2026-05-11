import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import logger from './utils/logger.js';
import pool from './config/database.js';

// Load environment variables
dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 5000;

// =============================================
// MIDDLEWARE
// =============================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// =============================================
// HEALTH CHECK ENDPOINT
// =============================================

app.get('/api/health', async (req, res) => {
  try {
    // Check database connection
    const dbResult = await pool.query('SELECT NOW()');
    const dbConnected = !!dbResult.rows;

    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
      version: '0.1.0',
      environment: process.env.NODE_ENV || 'development',
    });
  } catch (error) {
    logger.error('Health check failed:', error);
    res.status(503).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      database: 'disconnected',
      error: error.message,
    });
  }
});

// =============================================
// ROOT ENDPOINT
// =============================================

app.get('/', (req, res) => {
  res.json({
    name: 'Trading Engine API',
    version: '0.1.0',
    environment: process.env.NODE_ENV || 'development',
    endpoints: {
      health: '/api/health',
      stocks: '/api/stocks',
      watchlist: '/api/watchlist',
      screener: '/api/screener',
      candles: '/api/stocks/:symbol/candles',
      indicators: '/api/stocks/:symbol/indicators',
    },
    documentation: '/docs',
  });
});

// =============================================
// ROUTES (Placeholder - to be implemented)
// =============================================

// TODO: Implement routes
// import healthRoutes from './routes/health.js';
// import stockRoutes from './routes/stocks.js';
// import watchlistRoutes from './routes/watchlist.js';
// import screenerRoutes from './routes/screener.js';

// app.use('/api', healthRoutes);
// app.use('/api', stockRoutes);
// app.use('/api', watchlistRoutes);
// app.use('/api', screenerRoutes);

// =============================================
// ERROR HANDLING MIDDLEWARE
// =============================================

app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    status: err.status || 500,
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method,
  });
});

// =============================================
// SERVER STARTUP
// =============================================

app.listen(PORT, () => {
  logger.info(`🚀 Trading Engine API running on http://localhost:${PORT}`);
  logger.info(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`💾 Database: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  pool.end();
  process.exit(0);
});
