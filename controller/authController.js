const asyncWrapper = require("../middleWares/asyncWrapper");
const User = require("../models/UserModel");
const appError = require("../utils/appError");
const httpStatus = require("../utils/httpStatus");
const bcrypt = require("bcrypt");
const generateJWTToken = require("../utils/generateJWTToken");
const saltRounds = 10;
const getAllUsers = asyncWrapper(async (req, res) => {
  const limit = req.query.limit;
  const page = req.query.page;
  const users = await User.find({}, { __v: false, password: false })
    .skip(limit * page)
    .limit(limit);
  return res.status(200).json({ status: httpStatus.SUCESS, data: { users } });
});

const register = asyncWrapper(async (req, res, next) => {
  let existUser = await User.findOne({ email: req.body.email });
  if (existUser !== null) {
    const error = appError.create("user already exsit", 400, httpStatus.FAIL);
    return next(error);
  }
  let hashingPassword = await bcrypt.hash(req.body.password, saltRounds);
  let newUser = new User({
    ...req.body,
    password: hashingPassword,
    avatar: req.file?.filename,
  });
  const token = await generateJWTToken({
    email: newUser.email,
    id: newUser._id,
    role: newUser.role,
  });
  newUser.token = token;
  await newUser.save();
  return res.status(201).json({ status: httpStatus.SUCESS, data: { newUser } });
});
const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  let user = await User.findOne({ email: email });
  if (user) {
    const matchPassword = await bcrypt.compare(password, user.password);
    if (matchPassword) {
      const token = await generateJWTToken({
        email: user.email,
        id: user._id,
        role: user.role,
      });
      return res
        .status(302)
        .json({ status: httpStatus.SUCESS, data: { token } });
    } else {
      let error = appError.create("Invalid Login Data", 404, httpStatus.FAIL);
      return next(error);
    }
  } else {
    let error = appError.create("Invalid Login Data", 404, httpStatus.FAIL);
    return next(error);
  }
});
module.exports = {
  getAllUsers,
  login,
  register,
};
