import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db";
import bookingRoutes from "./routes/bookingRoutes";

dotenv.config();

const app = express();
app.use(cors());

// Middleware
app.use(express.json());

// Connect Database
connectDB();

app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use("/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
