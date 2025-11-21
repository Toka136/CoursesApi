require("dotenv").config(); //To Load .env file in Process env
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const app = express();
app.use(express.json()); // to read body of request
const httpStatus = require("./utils/httpStatus");
const url = process.env.MONGO_URL;
const port = process.env.PORT;
mongoose.connect(url).then(async () => {
  console.log("mongoose server started");
  const db = mongoose.connection.db;
  //   console.log("db=>", db);
  const collections = await db.listCollections().toArray();

  //   console.log("Collections:");
  //   collections.forEach((col) => console.log(col.name));
});
const coursesRouter = require("./Routes/CoursesRouter");
const authRouter = require("./Routes/authRouter");
const userRouter = require("./Routes/UserRouter");
app.use(cors());
app.use("/api/courses", coursesRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.all("/*", (req, res, next) => {
//   console.log("in function");
//   try {
//     return res.status(404).json({
//       status: httpStatus.ERROR,
//       message: "This resource ia not available",
//     });
//   } catch (err) {
//     console.log("err->", err);
//   }
// });

app.use((req, res) => {
  res.status(404).json({
    status: 404,
    message: "This resource is not available",
  });
});
app.use((error, req, res, next) => {
  if (error.name === "ValidationError") {
    return res.status(error.statusCode || 400).json({
      status: error.status || httpStatus.FAIL,
      message: error.message,
    });
  }
  return res
    .status(error.statusCode || 500)
    .json({ status: error.status || httpStatus.ERROR, message: error.message });
});
app.listen(port, () => {
  console.log(` app listening on port ${port}`);
});
