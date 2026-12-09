const fs = require("fs");
const path = require("path");

// Load quotes from JSON file
function loadQuotes() {
  const quotesPath = path.join(__dirname, "../../data/quotes.json");
  const data = fs.readFileSync(quotesPath, "utf8");
  return JSON.parse(data);
}

// Get today's daily quote
function getDailyQuote() {
  const quotes = loadQuotes();
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
  );
  const quoteIndex = dayOfYear % quotes.length;
  return {
    ...quotes[quoteIndex],
    isTodaysQuote: true,
  };
}

// Get random quote
function getRandomQuote() {
  const quotes = loadQuotes();
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// Get quote by category
function getQuoteByCategory(category) {
  const quotes = loadQuotes();
  const filteredQuotes = quotes.filter(
    (q) => q.category.toLowerCase() === category.toLowerCase()
  );

  if (filteredQuotes.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  return filteredQuotes[randomIndex];
}

// Get all quotes with pagination
function getAllQuotes(page = 1, limit = 10) {
  const quotes = loadQuotes();
  const totalQuotes = quotes.length;
  const totalPages = Math.ceil(totalQuotes / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  return {
    quotes: quotes.slice(startIndex, endIndex),
    pagination: {
      currentPage: page,
      totalPages,
      totalQuotes,
      quotesPerPage: limit,
    },
  };
}

// Get API statistics
function getStats() {
  const quotes = loadQuotes();
  const categories = [...new Set(quotes.map((q) => q.category))];

  return {
    totalQuotes: quotes.length,
    totalCategories: categories.length,
    categories: categories,
    uptime: process.uptime(),
  };
}

module.exports = {
  loadQuotes,
  getDailyQuote,
  getRandomQuote,
  getQuoteByCategory,
  getAllQuotes,
  getStats,
};
