const asyncWrapper = require("../middleWares/asyncWrapper");
const { updateOne, updateSearchIndex } = require("../models/courseModel");
const User = require("../models/UserModel");
const appError = require("../utils/appError");
const httpStatus = require("../utils/httpStatus");
const getAllUsers = asyncWrapper(async (req, res) => {
  const limit = req.query.limit;
  const page = req.query.page;
  const users = await User.find({}, { __v: false, password: false })
    .skip(limit * page)
    .limit(limit);
  return res.status(200).json({ status: httpStatus.SUCESS, data: { users } });
});
const updateUser = asyncWrapper(async (req, res, next) => {
  const updateInfo = await User.updateOne(
    { _id: req.params.id },
    { $set: { ...req.body } }
  );
  return res
    .status(200)
    .json({ status: httpStatus.SUCESS, data: { updateInfo } });
});
const deleteUser = asyncWrapper(async (req, res, next) => {
  const deletedInfo = await User.deleteOne({ _id: req.params.id });
  return res
    .status(200)
    .json({ status: httpStatus.SUCESS, data: { deletedInfo } });
});
module.exports = {
  getAllUsers,
  updateUser,
  deleteUser,
};
