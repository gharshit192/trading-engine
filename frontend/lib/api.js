import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

export const stocks = {
  list: (limit = 50, offset = 0) => apiClient.get('/stocks', { params: { limit, offset } }),
  get: (symbol) => apiClient.get(`/stocks/${symbol}`),
  candles: (symbol, timeframe = 'daily', limit = 100) =>
    apiClient.get(`/stocks/${symbol}/candles`, { params: { timeframe, limit } }),
  indicators: (symbol, limit = 50) =>
    apiClient.get(`/stocks/${symbol}/indicators`, { params: { limit } }),
};

export const watchlist = {
  create: (name, description) => apiClient.post('/watchlist', { name, description }),
  list: () => apiClient.get('/watchlist'),
  get: (id) => apiClient.get(`/watchlist/${id}`),
  addItem: (watchlistId, stockId) =>
    apiClient.post(`/watchlist/${watchlistId}/add`, { stock_id: stockId }),
  removeItem: (watchlistId, stockId) =>
    apiClient.delete(`/watchlist/${watchlistId}/remove/${stockId}`),
  delete: (id) => apiClient.delete(`/watchlist/${id}`),
};

export const screener = {
  run: (filters) => apiClient.post('/screener', filters),
  getSaved: () => apiClient.get('/screener/filters'),
  saveFilter: (name, filters) => apiClient.post('/screener/filters', { name, filters }),
};

export const alerts = {
  create: (stockId, condition, threshold) =>
    apiClient.post('/alerts', { stock_id: stockId, condition, threshold }),
  list: () => apiClient.get('/alerts'),
  delete: (id) => apiClient.delete(`/alerts/${id}`),
};

export const health = {
  check: () => apiClient.get('/health'),
};

export default apiClient;
