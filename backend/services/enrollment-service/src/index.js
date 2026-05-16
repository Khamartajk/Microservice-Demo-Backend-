import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import enrollmentRoutes from "./routes/enrollment.route.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", enrollmentRoutes);

app.get("/", (req, res) => {
  res.send(`Enrollment Service running on port ${process.env.PORT}`);
});

app.listen(process.env.PORT, () => {
  console.log(`Enrollment Service running on port ${process.env.PORT}`);
});

