const coursesController = require("../controller/Coursescontriller");
const express = require("express");
const { body } = require("express-validator");
const verifyToken = require("../middleWares/verifyToken");
const allowedTo = require("../models/allowedTo");
const userRoles = require("../utils/userRoles");
const router = express.Router();
router
  .route("/")
  .get(coursesController.gellAllCourses)
  .post(
    body("title")
      .notEmpty()
      .withMessage("title is required")
      .isLength({ min: 2 })
      .withMessage("title at least 2 chars"),
    body("price")
      .notEmpty()
      .withMessage("price is required")
      .isLength({ min: 2 })
      .withMessage("price at least 1 chars"),
    coursesController.addcourse
  );

router
  .route("/:id")
  .get(coursesController.getCourse)
  .patch(coursesController.editcourse)
  .delete(
    verifyToken,
    allowedTo(userRoles.ADMIN, userRoles.MANAGER),
    coursesController.deleteCourse
  );
module.exports = router;
