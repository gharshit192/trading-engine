import pool from '../config/database.js';
import logger from '../utils/logger.js';

export class Stock {
  static async create(stockData) {
    const { symbol, name, sector, market_cap, exchange } = stockData;
    try {
      const result = await pool.query(
        'INSERT INTO stocks (symbol, name, sector, market_cap, exchange) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [symbol, name, sector, market_cap, exchange]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error creating stock:', error);
      throw error;
    }
  }

  static async findBySymbol(symbol) {
    try {
      const result = await pool.query('SELECT * FROM stocks WHERE symbol = $1', [symbol]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error finding stock:', error);
      throw error;
    }
  }

  static async findAll(limit = 50, offset = 0) {
    try {
      const result = await pool.query(
        'SELECT * FROM stocks ORDER BY market_cap DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );
      return result.rows;
    } catch (error) {
      logger.error('Error fetching stocks:', error);
      throw error;
    }
  }

  static async findBySector(sector) {
    try {
      const result = await pool.query('SELECT * FROM stocks WHERE sector = $1', [sector]);
      return result.rows;
    } catch (error) {
      logger.error('Error finding stocks by sector:', error);
      throw error;
    }
  }

  static async update(id, stockData) {
    const { name, sector, market_cap } = stockData;
    try {
      const result = await pool.query(
        'UPDATE stocks SET name = $1, sector = $2, market_cap = $3 WHERE id = $4 RETURNING *',
        [name, sector, market_cap, id]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error updating stock:', error);
      throw error;
    }
  }
}

export default Stock;
