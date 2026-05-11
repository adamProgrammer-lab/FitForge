const jwt = require('jsonwebtoken');

module.exports = function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Token no proporcionado.',
    });
  }

  try {
    const token = header.replace('Bearer ', '');
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'fitforge-dev-secret');
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token invalido.',
    });
  }
};
