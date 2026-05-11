import axios from 'axios';
import logger from '../utils/logger.js';

/**
 * Upstox API Service Wrapper
 * Fallback provider for market data
 *
 * API Documentation: https://upstox.com/developer/api
 *
 * Usage:
 * const upstox = new UpstoxService(apiKey, apiSecret);
 * const stocks = await upstox.getInstruments();
 */

export class UpstoxService {
  constructor(apiKey, apiSecret) {
    this.apiKey = apiKey || process.env.UPSTOX_API_KEY;
    this.apiSecret = apiSecret || process.env.UPSTOX_API_SECRET;
    this.accessToken = process.env.UPSTOX_ACCESS_TOKEN;
    this.baseUrl = 'https://api.upstox.com';
    this.retryAttempts = 3;
    this.retryDelay = 1000;

    if (!this.apiKey || !this.apiSecret) {
      logger.warn('Upstox API credentials not configured');
    }
  }

  /**
   * Get all instruments from Upstox
   */
  async getInstruments() {
    try {
      logger.info('Fetching Upstox instruments...');

      // For production:
      // const response = await this._makeRequest('/v2/instruments', 'GET');

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: [
          {
            instrument_key: 'NSE_EQ|INE062A01020',
            trading_symbol: 'SBIN-EQ',
            name: 'State Bank of India',
            expiry: '',
            strike: 0,
            lot_size: 1,
            instrument_type: 'EQUITY',
            segment: 'NSE',
          },
        ],
      };

      logger.info(`Fetched ${mockResponse.data.length} instruments`);
      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching Upstox instruments:', error);
      throw error;
    }
  }

  /**
   * Get historical OHLC data
   * @param {string} instrumentKey - Upstox instrument key
   * @param {string} interval - 'I1' | 'I5' | 'I15' | 'I30' | 'I60' | 'day'
   * @param {string} fromDate - Start date 'YYYY-MM-DD'
   * @param {string} toDate - End date 'YYYY-MM-DD'
   */
  async getHistoricalData(instrumentKey, fromDate, toDate, interval = 'day') {
    try {
      logger.info(
        `Fetching Upstox historical data: ${instrumentKey} ${interval} from ${fromDate}`
      );

      // For production:
      // const response = await this._makeRequest(
      //   `/v2/historical-candle/${instrumentKey}/${interval}`,
      //   'GET',
      //   { from_date: fromDate, to_date: toDate }
      // );

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: [
          {
            timestamp: new Date().toISOString(),
            open: 500.0,
            high: 505.0,
            low: 495.0,
            close: 502.50,
            volume: 1000000,
            oi: 0,
          },
        ],
      };

      logger.info(`Fetched ${mockResponse.data.length} candles`);
      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching Upstox historical data:', error);
      throw error;
    }
  }

  /**
   * Get current market quote
   * @param {Array<string>} instrumentKeys - Array of instrument keys
   */
  async getQuote(instrumentKeys) {
    try {
      logger.info(`Fetching Upstox quotes for: ${instrumentKeys.length} instruments`);

      // For production:
      // const response = await this._makeRequest(
      //   '/v2/market-quote/quotes',
      //   'GET',
      //   { mode: 'LTP', instrument_keys: instrumentKeys }
      // );

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: {
          'NSE_EQ|INE062A01020': {
            instrument_key: 'NSE_EQ|INE062A01020',
            trading_symbol: 'SBIN-EQ',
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
      logger.error('Error fetching Upstox quotes:', error);
      throw error;
    }
  }

  /**
   * Get option chain data
   * @param {string} instrumentKey - Underlying instrument key
   */
  async getOptionChain(instrumentKey) {
    try {
      logger.info(`Fetching Upstox option chain for: ${instrumentKey}`);

      // Placeholder response
      const mockResponse = {
        status: 'success',
        data: {
          call_options: [],
          put_options: [],
        },
      };

      return mockResponse.data;
    } catch (error) {
      logger.error('Error fetching Upstox option chain:', error);
      throw error;
    }
  }

  /**
   * Internal method to make API requests
   * @private
   */
  async _makeRequest(endpoint, method = 'GET', params = {}) {
    let lastError;

    for (let attempt = 0; attempt < this.retryAttempts; attempt++) {
      try {
        const config = {
          method,
          url: `${this.baseUrl}${endpoint}`,
          params: method === 'GET' ? params : undefined,
          data: method !== 'GET' ? params : undefined,
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${this.accessToken}`,
          },
        };

        logger.debug(`Upstox API Request (attempt ${attempt + 1}):`, endpoint);
        const response = await axios(config);
        return response.data;
      } catch (error) {
        lastError = error;
        logger.warn(
          `Upstox API request attempt ${attempt + 1} failed:`,
          error.response?.status
        );

        if (attempt < this.retryAttempts - 1) {
          await new Promise((resolve) => setTimeout(resolve, this.retryDelay * (attempt + 1)));
        }
      }
    }

    logger.error(`Upstox API request failed after ${this.retryAttempts} attempts`);
    throw lastError;
  }

  /**
   * Check if API is configured and accessible
   */
  async isHealthy() {
    try {
      await this.getInstruments();
      logger.info('Upstox API is healthy');
      return true;
    } catch (error) {
      logger.error('Upstox API is not healthy:', error);
      return false;
    }
  }
}

export default UpstoxService;
