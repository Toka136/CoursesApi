const User = require("../models/UserModel");
const appError = require("../utils/appError");
const userRoles = require("../utils/userRoles");

const deletePermission = (...roles) => {
  return async (req, res, next) => {
    const currentUser = req.currentUser;
    const deletedUser = await User.findById(req.params.id);
    if (currentUser.id === req.params.id) next();
    else if (deletedUser.role == userRoles.ADMIN)
      next(appError.create("Admin only can delete his account"), 401);
    else if (roles.includes(currentUser.role)) next();
    else next(appError.create("Unauthorized Access"), 401);
  };
};
module.exports = deletePermission;
