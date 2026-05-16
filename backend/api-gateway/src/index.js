import express from "express";
import cors from "cors";
import morgan from "morgan";
import studentProxy from "./routes/student.proxy.js";
import courseProxy from "./routes/course.proxy.js";
import enrollmentProxy from "./routes/enrollment.proxy.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/students", studentProxy);
app.use("/api/courses", courseProxy);
app.use("/api/enrollments", enrollmentProxy);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("API Gateway Running");
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
