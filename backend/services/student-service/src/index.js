import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/student.route.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/", studentRoutes);

app.get("/", (req, res) => {
  res.send(`Student Service application Running on port : ${PORT}`);
});

const PORT = process.env.PORT || 4002;

app.listen(PORT, () => {
  console.log(`Student Service running on port ${PORT}`);
});
