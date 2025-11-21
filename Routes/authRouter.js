const mongoose = require("mongoose");
const express = require("express");
const multer = require("multer");
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const ext = file.mimetype.split("/")[1];
    const filename = `user-${Date.now()}.${ext}`;
    cb(null, filename);
  },
});
const fileFilter = function (req, file, cb) {
  let fileType = file.mimetype.split("/")[0];
  if (fileType === "image") {
    return cb(null, true);
  } else {
    return cb(appError.create("The file must be image", 400));
  }
};
const upload = multer({
  storage: diskStorage,
  fileFilter,
});
const authController = require("../controller/authController");
const verifyToken = require("../middleWares/verifyToken");
const appError = require("../utils/appError");
const router = express.Router();
router.route("/").get(verifyToken, authController.getAllUsers);
router.route("/login").post(authController.login);
router
  .route("/register")
  .post(upload.single("avatar"), authController.register);
module.exports = router;
