import express from "express";
import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} from "../controllers/course.controller.js";

const router = express.Router();

router.post("/add", createCourse);
router.get("/fetch", getCourses);
router.get("/search/:id", getCourseById);
router.put("/update/:id", updateCourse);
router.delete("/delete/:id", deleteCourse);

export default router;

