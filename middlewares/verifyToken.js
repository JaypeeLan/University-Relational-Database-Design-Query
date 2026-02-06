const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError.js');

module.exports = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return next(new AppError('Not logged in', 401));

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
  next();
};
