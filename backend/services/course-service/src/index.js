import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import courseRoutes from "./routes/course.route.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();


app.use("/", courseRoutes);

const PORT = process.env.PORT || 4001;

app.get("/", (req, res) => {
  res.send(`Course Service running on port ${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Course Service running on port ${PORT}`);
});

//docker run -p 4001:4001 \-v ${PWD}:/app \--env-file .env \course-service \npm run dev
