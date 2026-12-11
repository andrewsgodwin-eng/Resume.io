const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const { connectDB, getStatus } = require("./config/db");
const resumeRoutes = require("./routes/resumeRoutes");
const aiRoutes = require("./routes/aiRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// Connect to Database
connectDB();

// API Routes
app.use("/api/resumes", resumeRoutes);
app.use("/api/ai", aiRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    database: getStatus() ? "connected" : "fallback_mode",
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "your-openai-api-key")
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("[Unhandled Error]:", err.stack);
  res.status(500).json({
    success: false,
    error: err.message || "Internal Server Error"
  });
});

const server = app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(` Resume Builder Server Running on port ${PORT}`);
  console.log(` http://localhost:${PORT}/api/health`);
  console.log(`=========================================`);
});

module.exports = { app, server };
