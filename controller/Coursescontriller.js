const Course = require("../models/courseModel");
const { validationResult } = require("express-validator");
const httpStatus = require("../utils/httpStatus");
const asyncWrapper = require("../middleWares/asyncWrapper");
const appError = require("../utils/appError");
const gellAllCourses = asyncWrapper(async (req, res) => {
  let p = req.query.p || 0;
  let limit = req.query.l;
  let courses = await Course.find({}, { __v: false })
    .skip(p * limit)
    .limit(limit);
  return res.status(200).json({ status: httpStatus.SUCESS, data: { courses } });
});
const getCourse = asyncWrapper(async (req, res, next) => {
  let course = await Course.findById(req.params.id);
  if (course) {
    return res
      .status(200)
      .json({ status: httpStatus.SUCESS, data: { course } });
  } else {
    const error = appError.create("course not found !", 404, httpStatus.FAIL);
    return next(error);
    // res
    //   .status(404)
    //   .json({ status: httpStatus.ERROR, data: { course: null } });
  }

  //    catch (err) {
  //   return res.status(400).json({
  //     status: httpStatus.FAIL,
  //     data: { course: null },
  //     message: err.message,
  //   });
  // }
});
const addcourse = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = appError.create(errors.array(), 400, httpStatus.FAIL);
    return next(error);
  }
  let newCourse = new Course(req.body);
  await newCourse.save();
  return res
    .status(201)
    .json({ status: httpStatus.SUCESS, data: { course: newCourse } });
};
const editcourse = asyncWrapper(async (req, res, next) => {
  let updatedCourse = await Course.updateOne(
    { _id: req.params.id },
    { $set: { ...req.body } }
  );
  if (updatedCourse.modifiedCount === 0) {
    const error = appError.create("course not found !", 404, httpStatus.FAIL);
    return next(error);
  }
  return res
    .status(200)
    .json({ status: httpStatus.SUCESS, data: { course: updatedCourse } });
});
const deleteCourse = async (req, res, next) => {
  let course_id = req.params.id;
  let res_r = await Course.deleteOne({ _id: course_id });
  if (res_r.deletedCount === 0) {
    const error = appError.create("course not found !", 404, httpStatus.FAIL);
    return next(error);
  }
  return res.status(200).json({ status: httpStatus.SUCESS, data: null });
};
module.exports = {
  gellAllCourses,
  getCourse,
  addcourse,
  editcourse,
  deleteCourse,
};
