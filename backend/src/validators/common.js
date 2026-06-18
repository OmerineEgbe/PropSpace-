const urlPattern = /^https?:\/\/.+\..+/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isStrongPassword(value) {
  return typeof value === 'string' && value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
}

function isValidEmail(value) {
  return emailPattern.test(String(value || '').trim());
}

function isValidUrl(value) {
  return urlPattern.test(String(value || '').trim());
}

function requiredString(body, key, errors, label = key) {
  if (!body[key] || typeof body[key] !== 'string' || !body[key].trim()) {
    errors.push(`${label} is required.`);
  }
}

module.exports = { isStrongPassword, isValidEmail, isValidUrl, requiredString };
