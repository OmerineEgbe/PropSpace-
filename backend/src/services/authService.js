const AppError = require('../errors/AppError');
const userRepository = require('../repositories/userRepository');
const { signToken } = require('../utils/jwt');

async function register(payload) {
  const email = payload.email.toLowerCase().trim();
  const username = payload.username.trim();

  const [existingEmail, existingUsername] = await Promise.all([
    userRepository.findByEmail(email),
    userRepository.findByUsername(username)
  ]);

  if (existingEmail) throw new AppError('Email is already in use.', 400);
  if (existingUsername) throw new AppError('Username is already in use.', 400);

  const user = await userRepository.createUser({
    username,
    email,
    password: payload.password
  });

  return { user: user.toSafeObject(), token: signToken(user) };
}

async function login(email, password) {
  const user = await userRepository.findByEmail(email, true);
  if (!user) throw new AppError('Invalid email or password.', 401);

  const matches = await user.comparePassword(password);
  if (!matches) throw new AppError('Invalid email or password.', 401);

  return { user: user.toSafeObject(), token: signToken(user) };
}

async function getMe(userId) {
  const user = await userRepository.findById(userId);
  if (!user) throw new AppError('User not found.', 404);
  return user.toSafeObject();
}

module.exports = { register, login, getMe };
