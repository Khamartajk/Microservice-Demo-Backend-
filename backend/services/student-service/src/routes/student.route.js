import express from "express";
import {
  createStudent,
  getStudents
} from "../controllers/student.controller.js";

const router = express.Router();

router.post("/add", createStudent);
router.get("/fetch", getStudents);

export default router; 
