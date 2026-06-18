const AppError = require('../errors/AppError');
const userRepository = require('../repositories/userRepository');
const { verifyToken } = require('../utils/jwt');

async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new AppError('Authorization token is required.', 401);
    }

    const payload = verifyToken(token);
    const user = await userRepository.findById(payload.sub);
    if (!user) throw new AppError('User not found.', 401);
    req.user = user.toSafeObject();
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired authorization token.', 401));
    }
    return next(error);
  }
}

module.exports = { authenticate };
