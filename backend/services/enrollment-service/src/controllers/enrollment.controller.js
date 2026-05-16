import axios from "axios";
import Enrollment from "../models/enrollment.model.js";

/* ==============================
   CREATE ENROLLMENT
================================= */
export const createEnrollment = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    if (!studentId || !courseId) {
      return res.status(400).json({
        message: "studentId and courseId are required"
      });
    }

    // Call Student Service
    const studentResponse = await axios.get(
      `${process.env.STUDENT_SERVICE_URL}/students/${studentId}`
    );

    // Call Course Service
    const courseResponse = await axios.get(
      `${process.env.COURSE_SERVICE_URL}/courses/${courseId}`
    );

    const student = studentResponse.data;
    const course = courseResponse.data;

    // Save Snapshot
    const enrollment = await Enrollment.create({
      studentId: student._id,
      studentName: student.name,
      courseId: course.id,
      courseTitle: course.title
    });

    res.status(201).json(enrollment);

  } catch (error) {
    res.status(500).json({
      message: "Enrollment failed",
      error: error.message
    });
  }
};

/* ==============================
   GET ALL ENROLLMENTS
================================= */
export const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find();
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ==============================
   GET ENROLLMENT BY ID
================================= */
export const getEnrollmentById = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ==============================
   DELETE ENROLLMENT
================================= */
export const deleteEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.json({ message: "Enrollment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
