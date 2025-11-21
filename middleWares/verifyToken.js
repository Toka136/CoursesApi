const JWT = require("jsonwebtoken");
const httpStatus = require("../utils/httpStatus");
const appError = require("../utils/appError");
const verifyToken = (req, res, next) => {
  const Authorization =
    req.headers["Authorization"] || req.headers["authorization"];
  if (!Authorization) {
    let error = appError.create(" Token is required", 401, httpStatus.ERROR);
    return next(error);
  }
  const token = Authorization.split(" ")[1];

  try {
    const decode = JWT.verify(token, process.env.JWT_SECRET_KEY);
    req.currentUser = decode;

    next();
  } catch {
    let error = appError.create("Invalid Token", 401, httpStatus.ERROR);
    return next(error);
  }
  //   console.log("decode=>", decode);
};
module.exports = verifyToken;
