import Joi from 'joi';

export const validateWatchlist = (data) => {
  const schema = Joi.object({
    name: Joi.string().required().min(3).max(100),
    description: Joi.string().max(500),
  });
  return schema.validate(data);
};

export const validateWatchlistItem = (data) => {
  const schema = Joi.object({
    watchlist_id: Joi.number().required(),
    stock_id: Joi.number().required(),
  });
  return schema.validate(data);
};

export const validateAlert = (data) => {
  const schema = Joi.object({
    stock_id: Joi.number().required(),
    condition: Joi.string().valid('price_above', 'price_below', 'volume_surge').required(),
    threshold: Joi.number().required(),
  });
  return schema.validate(data);
};

export const validateStockFilter = (data) => {
  const schema = Joi.object({
    sector: Joi.string(),
    min_market_cap: Joi.number(),
    max_market_cap: Joi.number(),
    min_price: Joi.number(),
    max_price: Joi.number(),
    search: Joi.string(),
  });
  return schema.validate(data);
};
