const AppError = require('../errors/AppError');
const { isStrongPassword, isValidEmail, requiredString } = require('./common');

function validateRegister(req, _res, next) {
  const errors = [];
  requiredString(req.body, 'username', errors, 'Username');
  requiredString(req.body, 'email', errors, 'Email');
  requiredString(req.body, 'password', errors, 'Password');
  requiredString(req.body, 'confirmPassword', errors, 'Confirm password');

  if (req.body.email && !isValidEmail(req.body.email)) errors.push('Email must be valid.');
  if (req.body.password && !isStrongPassword(req.body.password)) {
    errors.push('Password must be at least 8 characters and include letters and numbers.');
  }
  if (req.body.password !== req.body.confirmPassword) errors.push('Passwords must match.');

  if (errors.length) return next(new AppError('Validation failed.', 400, errors));
  return next();
}

function validateLogin(req, _res, next) {
  const errors = [];
  requiredString(req.body, 'email', errors, 'Email');
  requiredString(req.body, 'password', errors, 'Password');
  if (req.body.email && !isValidEmail(req.body.email)) errors.push('Email must be valid.');
  if (errors.length) return next(new AppError('Validation failed.', 400, errors));
  return next();
}

module.exports = { validateRegister, validateLogin };
