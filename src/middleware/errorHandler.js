// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${new Date().toISOString()}: ${err.message}`);

  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal Server Error",
    timestamp: new Date(),
  });
};

// 404 handler
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    endpoint: req.originalUrl,
    availableEndpoints: [
      "GET /api/quote/today",
      "GET /api/quote/random",
      "GET /api/quote/category/:category",
      "GET /api/quote",
      "GET /api/stats",
    ],
  });
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
