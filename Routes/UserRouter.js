const mongoose = require("mongoose");
const express = require("express");
const userController = require("../controller/userController");
const verifyToken = require("../middleWares/verifyToken");
const editPermmision = require("../middleWares/editPermmision");
const allowedTo = require("../models/allowedTo");
const userRoles = require("../utils/userRoles");
const deletePermission = require("../middleWares/deletePermission");
const router = express.Router();
router.route("/").get(userController.getAllUsers);
router
  .route("/:id")
  .patch(verifyToken, editPermmision, userController.updateUser)
  .delete(
    verifyToken,
    deletePermission(userRoles.ADMIN),
    userController.deleteUser
  );
module.exports = router;
