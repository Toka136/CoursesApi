const mongoose = require("mongoose");
const validator = require("validator");
const { validate } = require("./courseModel");
const userRoles = require("../utils/userRoles");
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, "this field must be valide Email"],
  },
  password: {
    type: String,
    required: true,
    min: 8,
  },
  token: {
    type: String,
  },
  role: {
    type: String,
    enum: [userRoles.ADMIN, userRoles.MANAGER, userRoles.USER],
    default: userRoles.USER,
  },
  avatar: {
    type: String,
    default: "profile.png",
  },
});
module.exports = mongoose.model("User", userSchema);
