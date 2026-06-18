const User = require('../models/User');

function createUser(data) {
  return User.create(data);
}

function findByEmail(email, includePassword = false) {
  const query = User.findOne({ email: String(email).toLowerCase() });
  return includePassword ? query.select('+password') : query;
}

function findByUsername(username) {
  return User.findOne({ username });
}

function findById(id, includePassword = false) {
  const query = User.findById(id);
  return includePassword ? query.select('+password') : query;
}

function updateById(id, data) {
  return User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

module.exports = {
  createUser,
  findByEmail,
  findByUsername,
  findById,
  updateById
};
