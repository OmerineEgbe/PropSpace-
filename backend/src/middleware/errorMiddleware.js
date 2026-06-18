const AppError = require('../errors/AppError');
const env = require('../config/env');

function notFound(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    message: statusCode === 500 ? 'Internal server error.' : err.message
  };

  if (err.details) response.details = err.details;
  if (env.nodeEnv !== 'production') response.stack = err.stack;

  res.status(statusCode).json(response);
}

module.exports = { notFound, errorHandler };
