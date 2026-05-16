import express from "express";
import {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  deleteEnrollment
} from "../controllers/enrollment.controller.js";

const router = express.Router();

router.post("/add", createEnrollment);
router.get("/fetch", getAllEnrollments);
router.get("/search/:id", getEnrollmentById);
router.delete("/delete/:id", deleteEnrollment);

export default router;
