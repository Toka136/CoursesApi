module.exports = (asynfun) => {
  return (req, res, next) => {
    asynfun(req, res, next).catch((err) => {
      next(err);
    });
  };
};
