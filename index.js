import express from "express";
import authorRoutes from "./routers/authorRouter.js";
import categoryRoutes from "./routers/categoryRouter.js";
import postRoutes from "./routers/postRouter.js";
import commentRoutes from "./routers/commentRouter.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

import usersRouter from "./routers/users.js";
import studentsRouter from "./routers/students.js";

import connectDB from "./config/mongodb.js";

connectDB();

app.use((req, res, next) => {
  console.log("Request URL:", process.env.DBNAME);
  next();
});

// app.use("/users", usersRouter);
// app.use("/students", studentsRouter);

app.use("/authors", authorRoutes);
app.use("/categories", categoryRoutes);
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
