const express = require("express");
const router = express.Router();
const quoteController = require("../controllers/quoteController");

// Get today's daily quote
router.get("/today", (req, res) => {
  try {
    const quote = quoteController.getDailyQuote();
    res.json({
      success: true,
      data: quote,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get random quote
router.get("/random", (req, res) => {
  try {
    const quote = quoteController.getRandomQuote();
    res.json({
      success: true,
      data: quote,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get quote by category
router.get("/category/:category", (req, res) => {
  try {
    const quote = quoteController.getQuoteByCategory(req.params.category);

    if (!quote) {
      return res.status(404).json({
        success: false,
        error: `No quotes found for category: ${req.params.category}`,
      });
    }

    res.json({
      success: true,
      data: quote,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get all quotes with pagination
router.get("/", (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = quoteController.getAllQuotes(page, limit);

    res.json({
      success: true,
      data: result.quotes,
      pagination: result.pagination,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
