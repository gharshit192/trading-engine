import pool from '../config/database.js';
import logger from '../utils/logger.js';

export class Candle {
  static async create(candleData) {
    const { stock_id, timestamp, open, high, low, close, volume, timeframe } = candleData;
    try {
      const result = await pool.query(
        `INSERT INTO candles (stock_id, timestamp, open, high, low, close, volume, timeframe)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [stock_id, timestamp, open, high, low, close, volume, timeframe]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error creating candle:', error);
      throw error;
    }
  }

  static async findByStockId(stockId, timeframe = 'daily', limit = 100) {
    try {
      const result = await pool.query(
        `SELECT * FROM candles
         WHERE stock_id = $1 AND timeframe = $2
         ORDER BY timestamp DESC LIMIT $3`,
        [stockId, timeframe, limit]
      );
      return result.rows;
    } catch (error) {
      logger.error('Error fetching candles:', error);
      throw error;
    }
  }

  static async findLatest(stockId, timeframe = 'daily') {
    try {
      const result = await pool.query(
        `SELECT * FROM candles
         WHERE stock_id = $1 AND timeframe = $2
         ORDER BY timestamp DESC LIMIT 1`,
        [stockId, timeframe]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error fetching latest candle:', error);
      throw error;
    }
  }

  static async findDateRange(stockId, startDate, endDate, timeframe = 'daily') {
    try {
      const result = await pool.query(
        `SELECT * FROM candles
         WHERE stock_id = $1 AND timeframe = $2
         AND timestamp BETWEEN $3 AND $4
         ORDER BY timestamp ASC`,
        [stockId, timeframe, startDate, endDate]
      );
      return result.rows;
    } catch (error) {
      logger.error('Error fetching candle date range:', error);
      throw error;
    }
  }
}

export default Candle;
