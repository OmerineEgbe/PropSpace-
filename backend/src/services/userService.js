const AppError = require('../errors/AppError');
const userRepository = require('../repositories/userRepository');

async function getProfile(userId) {
  const user = await userRepository.findById(userId);
  if (!user) throw new AppError('User not found.', 404);
  return user.toSafeObject();
}

async function updateProfile(userId, payload) {
  const updates = {};
  ['username', 'email', 'phoneNumber', 'avatar'].forEach((key) => {
    if (payload[key] !== undefined) updates[key] = String(payload[key]).trim();
  });

  if (updates.email) {
    const existingEmail = await userRepository.findByEmail(updates.email);
    if (existingEmail && existingEmail._id.toString() !== userId) {
      throw new AppError('Email is already in use.', 400);
    }
  }

  if (updates.username) {
    const existingUsername = await userRepository.findByUsername(updates.username);
    if (existingUsername && existingUsername._id.toString() !== userId) {
      throw new AppError('Username is already in use.', 400);
    }
  }

  const user = await userRepository.updateById(userId, updates);
  if (!user) throw new AppError('User not found.', 404);
  return user.toSafeObject();
}

async function changePassword(userId, currentPassword, newPassword) {
  const user = await userRepository.findById(userId, true);
  if (!user) throw new AppError('User not found.', 404);

  const matches = await user.comparePassword(currentPassword);
  if (!matches) throw new AppError('Current password is incorrect.', 400);

  user.password = newPassword;
  await user.save();
  return user.toSafeObject();
}

module.exports = { getProfile, updateProfile, changePassword };
