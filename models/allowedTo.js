const appError = require("../utils/appError");

module.exports = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.currentUser.role)) {
      next(appError.create("This service not allowed to you", 401));
    }
    next();
  };
};
