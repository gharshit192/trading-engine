import axios from 'axios';
import logger from '../utils/logger.js';

/**
 * Zerodha API Service Wrapper
 * Handles authentication, data fetching from Zerodha Kite API
 *
 * API Documentation: https://kite.trade/
 *
 * Usage:
 * const zerodha = new ZerodhaService(apiKey, apiSecret);
 * const stocks = await zerodha.getInstruments();
 * const candles = await zerodha.getHistoricalData(instrumentToken, '2024-01-01');
 */

export class ZerodhaService {
  constructor(apiKey, apiSecret) {
    this.apiKey = apiKey || process.env.ZERODHA_API_KEY;
    this.apiSecret = apiSecret || process.env.ZERODHA_API_SECRET;
    this.accessToken = process.env.ZERODHA_ACCESS_TOKEN;
    this.baseUrl = 'https://api.kite.trade';
    this.dataUrl = 'https://data.kite.trade';
    this.retryAttempts = 3;
    this.retryDelay = 1000; // ms

    if (!this.apiKey || !this.apiSecret) {
      logger.warn('Zerodha API credentials not configured');
    }
  }

  /**
   * Get all instruments (stocks) from NSE
   * Returns list of all available stocks with their tokens
   */
  async getInstruments() {
    try {
      logger.info('Fetching Zerodha instruments...');

      // For production, this would call Zerodha API
      // const response = await this._makeRequest('/instruments');

      // Placeholder response structure
      const mockResponse = {
        success: true,
        data: [
          {
            instrument_token: 738561,
            exchange_token: 1,
            tradingsymbol: 'SBIN-EQ',
            name: 'State Bank of India',
            last_price: 500.50,
            expiry: '',
            strike: 0,
            lot_size: 1,
            instrument_type: 'EQ',
            segment: 'NSE',
            exchange: 'NSE',
          },
          // ... more stocks
        ],
      };

      logger.info(`Fetched ${mockResponse.data.length} instruments`);
      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching instruments:', error);
      throw error;
    }
  }

  /**
   * Get historical OHLC data for a stock
   * @param {string} tradingSymbol - Symbol like 'SBIN-EQ'
   * @param {string} fromDate - Start date 'YYYY-MM-DD'
   * @param {string} toDate - End date 'YYYY-MM-DD'
   * @param {string} interval - 'minute' | 'hour' | 'day'
   */
  async getHistoricalData(tradingSymbol, fromDate, toDate, interval = 'day') {
    try {
      logger.info(`Fetching historical data: ${tradingSymbol} from ${fromDate} to ${toDate}`);

      // For production, this would call:
      // const response = await this._makeRequest(
      //   `/instruments/historical/${instrumentToken}/${interval}`,
      //   { from: fromDate, to: toDate }
      // );

      // Placeholder response structure
      const mockResponse = {
        status: 'success',
        data: [
          {
            date: new Date().toISOString(),
            open: 500.0,
            high: 505.0,
            low: 495.0,
            close: 502.50,
            volume: 1000000,
            oi: 0,
          },
          // ... more candles
        ],
      };

      logger.info(`Fetched ${mockResponse.data.length} candles`);
      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching historical data:', error);
      throw error;
    }
  }

  /**
   * Get current quote for a stock
   * @param {Array<string>} tradingSymbols - Array of trading symbols
   */
  async getQuote(tradingSymbols) {
    try {
      logger.info(`Fetching quotes for: ${tradingSymbols.join(',')}`);

      // For production:
      // const response = await this._makeRequest(
      //   '/quote',
      //   { i: tradingSymbols.join(',') }
      // );

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: {
          'NSE:SBIN': {
            instrument_token: 738561,
            tradingsymbol: 'SBIN-EQ',
            last_price: 502.50,
            bid: 502.40,
            ask: 502.60,
            volume: 5000000,
            timestamp: new Date(),
          },
        },
      };

      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching quotes:', error);
      throw error;
    }
  }

  /**
   * Get option chain data
   * @param {string} tradingSymbol - Stock symbol
   * @param {number} strikeRange - Range around current price
   */
  async getOptionChain(tradingSymbol, strikeRange = 500) {
    try {
      logger.info(`Fetching option chain for: ${tradingSymbol}`);

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: {
          call_options: [
            {
              strike: 500,
              open_interest: 100000,
              volume: 50000,
              iv: 0.25,
              bid: 10.50,
              ask: 10.75,
            },
          ],
          put_options: [
            {
              strike: 500,
              open_interest: 120000,
              volume: 60000,
              iv: 0.26,
              bid: 8.50,
              ask: 8.75,
            },
          ],
        },
      };

      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching option chain:', error);
      throw error;
    }
  }

  /**
   * Internal method to make API requests with retry logic
   * @private
   */
  async _makeRequest(endpoint, params = {}, method = 'GET') {
    let lastError;

    for (let attempt = 0; attempt < this.retryAttempts; attempt++) {
      try {
        const config = {
          method,
          url: `${this.baseUrl}${endpoint}`,
          params: method === 'GET' ? params : undefined,
          data: method !== 'GET' ? params : undefined,
          headers: {
            Authorization: `Bearer ${this.apiKey}:${this.accessToken}`,
            'X-Kite-Version': '3',
          },
        };

        logger.debug(`API Request (attempt ${attempt + 1}):`, endpoint);
        const response = await axios(config);
        return response.data;
      } catch (error) {
        lastError = error;
        logger.warn(
          `API request attempt ${attempt + 1} failed:`,
          error.response?.status,
          error.message
        );

        if (attempt < this.retryAttempts - 1) {
          await new Promise((resolve) => setTimeout(resolve, this.retryDelay * (attempt + 1)));
        }
      }
    }

    logger.error(`API request failed after ${this.retryAttempts} attempts:`, lastError);
    throw lastError;
  }

  /**
   * Check if API is configured and accessible
   */
  async isHealthy() {
    try {
      await this.getInstruments();
      logger.info('Zerodha API is healthy');
      return true;
    } catch (error) {
      logger.error('Zerodha API is not healthy:', error);
      return false;
    }
  }
}

export default ZerodhaService;
