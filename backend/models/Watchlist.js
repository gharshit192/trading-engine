import pool from '../config/database.js';
import logger from '../utils/logger.js';

export class Watchlist {
  static async create(userId, name, description = null) {
    try {
      const result = await pool.query(
        'INSERT INTO watchlist (user_id, name, description) VALUES ($1, $2, $3) RETURNING *',
        [userId, name, description]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error creating watchlist:', error);
      throw error;
    }
  }

  static async findById(watchlistId) {
    try {
      const result = await pool.query('SELECT * FROM watchlist WHERE id = $1', [watchlistId]);
      return result.rows[0];
    } catch (error) {
      logger.error('Error finding watchlist:', error);
      throw error;
    }
  }

  static async findByUserId(userId) {
    try {
      const result = await pool.query('SELECT * FROM watchlist WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      logger.error('Error finding user watchlists:', error);
      throw error;
    }
  }

  static async getItems(watchlistId) {
    try {
      const result = await pool.query(
        `SELECT s.* FROM stocks s
         INNER JOIN watchlist_items wi ON s.id = wi.stock_id
         WHERE wi.watchlist_id = $1
         ORDER BY wi.added_at DESC`,
        [watchlistId]
      );
      return result.rows;
    } catch (error) {
      logger.error('Error fetching watchlist items:', error);
      throw error;
    }
  }

  static async addItem(watchlistId, stockId) {
    try {
      const result = await pool.query(
        'INSERT INTO watchlist_items (watchlist_id, stock_id) VALUES ($1, $2) RETURNING *',
        [watchlistId, stockId]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error adding watchlist item:', error);
      throw error;
    }
  }

  static async removeItem(watchlistId, stockId) {
    try {
      await pool.query(
        'DELETE FROM watchlist_items WHERE watchlist_id = $1 AND stock_id = $2',
        [watchlistId, stockId]
      );
      return true;
    } catch (error) {
      logger.error('Error removing watchlist item:', error);
      throw error;
    }
  }

  static async delete(watchlistId) {
    try {
      // Delete items first
      await pool.query('DELETE FROM watchlist_items WHERE watchlist_id = $1', [watchlistId]);
      // Delete watchlist
      await pool.query('DELETE FROM watchlist WHERE id = $1', [watchlistId]);
      return true;
    } catch (error) {
      logger.error('Error deleting watchlist:', error);
      throw error;
    }
  }
}

export default Watchlist;
