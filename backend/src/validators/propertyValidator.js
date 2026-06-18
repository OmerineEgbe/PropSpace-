const AppError = require('../errors/AppError');
const { PROPERTY_TYPES } = require('../constants/propertyTypes');
const { isValidUrl, requiredString } = require('./common');

function validatePropertyPayload(req, _res, next) {
  const errors = [];
  requiredString(req.body, 'title', errors, 'Title');
  requiredString(req.body, 'description', errors, 'Description');
  requiredString(req.body, 'city', errors, 'City');
  requiredString(req.body, 'country', errors, 'Country');
  requiredString(req.body, 'propertyType', errors, 'Property type');

  if (!Number.isFinite(Number(req.body.price)) || Number(req.body.price) <= 0) {
    errors.push('Price must be a positive number.');
  }
  if (req.body.propertyType && !PROPERTY_TYPES.includes(req.body.propertyType)) {
    errors.push('Property type must be Apartment, House, or Studio.');
  }
  if (!Array.isArray(req.body.imageUrls) || req.body.imageUrls.length === 0) {
    errors.push('At least one image URL is required.');
  } else if (req.body.imageUrls.some((url) => !isValidUrl(url))) {
    errors.push('Image URLs must be valid URLs.');
  }

  if (errors.length) return next(new AppError('Validation failed.', 400, errors));
  req.body.price = Number(req.body.price);
  return next();
}

module.exports = { validatePropertyPayload };
