const AppError = require('../errors/AppError');
const { isStrongPassword, isValidEmail, isValidUrl } = require('./common');

function validateProfileUpdate(req, _res, next) {
  const errors = [];
  const { username, email, avatar } = req.body;

  if (username !== undefined && (!String(username).trim() || String(username).length < 3)) {
    errors.push('Username must be at least 3 characters.');
  }
  if (email !== undefined && !isValidEmail(email)) errors.push('Email must be valid.');
  if (avatar && !isValidUrl(avatar)) errors.push('Avatar must be a valid URL.');

  if (errors.length) return next(new AppError('Validation failed.', 400, errors));
  return next();
}

function validatePasswordChange(req, _res, next) {
  const errors = [];
  const { currentPassword, newPassword, confirmPassword } = req.body;
  if (!currentPassword) errors.push('Current password is required.');
  if (!isStrongPassword(newPassword)) {
    errors.push('New password must be at least 8 characters and include letters and numbers.');
  }
  if (newPassword !== confirmPassword) errors.push('Passwords must match.');
  if (errors.length) return next(new AppError('Validation failed.', 400, errors));
  return next();
}

module.exports = { validateProfileUpdate, validatePasswordChange };
