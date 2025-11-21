const appError = require("../utils/appError");

const editPermmision = (req, res, next) => {
  const currentUser = req.currentUser;

  if (currentUser.id === req.params.id) next();
  else next(appError.create("Unauthorized access", 400));
};

module.exports = editPermmision;
