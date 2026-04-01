require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const quoteRoutes = require("./routes/quotes");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");
const quoteController = require("./controllers/quoteController");

// Initialize app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("combined"));

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Daily Quote API",
    version: "1.0.0",
    description: "Get inspired with daily quotes",
    endpoints: {
      "GET /api/quote/today": "Get today's featured quote",
      "GET /api/quote/random": "Get a random quote",
      "GET /api/quote/category/:category": "Get quote by category",
      "GET /api/quote": "Get all quotes with pagination",
      "GET /api/stats": "Get API statistics",
    },
  });
});

// Health check route
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

// Quote routes
app.use("/api/quote", quoteRoutes);

// Stats route
app.get("/api/stats", (req, res) => {
  try {
    const stats = quoteController.getStats();
    res.json({
      success: true,
      data: stats,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║    Daily Quote API Server Running    ║
╠══════════════════════════════════════╣
║  🚀 Server: http://localhost:${PORT}       ║
║  📡 API: http://localhost:${PORT}/api  ║
║  ❤️  Health: http://localhost:${PORT}/health║
╚══════════════════════════════════════╝
  `);
});

module.exports = app;
