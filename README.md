# Daily Quote API

A beginner-friendly backend API that serves daily quotes. Built with Node.js and Express, featuring multiple quote sources, caching, and easy deployment.

## Project Overview

**Project Duration:** April 2026 - May 2026

Daily Quote API is a lightweight, beginner-friendly REST API that delivers inspiring daily quotes. Perfect for learning backend development basics including routing, middleware, caching, and API design.

## Features

- **Daily Quote Endpoint:** Get today's featured quote
- **Random Quote Endpoint:** Fetch a random quote from the database
- **Quote by Category:** Filter quotes by category (inspiration, success, motivation, etc.)
- **Quote Database:** Pre-loaded with 100+ quotes
- **Caching:** Daily quotes cached to improve performance
- **CORS Support:** Enable cross-origin requests
- **Error Handling:** Comprehensive error management
- **Logging:** Request logging with timestamps
- **Environment Configuration:** Easy setup with .env files
- **API Documentation:** Built-in route documentation

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **JavaScript/TypeScript** - Programming language
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

### Database
- **JSON File Storage** - Simple quote database (for beginners)
- **Optional: SQLite** - Lightweight database

### Development
- **Nodemon** - Auto-reload during development
- **Morgan** - HTTP request logger

## Installation

```bash
# Clone repository
git clone https://github.com/naguditricia880-max/Daily-Quote-API.git

# Navigate to project
cd Daily-Quote-API

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Server runs on `http://localhost:3000`

## API Endpoints

### Get Today's Quote
```
GET /api/quote/today
```
Returns the daily featured quote

### Get Random Quote
```
GET /api/quote/random
```
Returns a random quote from the database

### Get Quote by Category
```
GET /api/quote/category/:category
```
Returns a random quote from specified category

### Get All Quotes
```
GET /api/quotes
```
Returns all available quotes (with pagination)

### Get Quote Stats
```
GET /api/stats
```
Returns API statistics

## Example Response

```json
{
  "id": 1,
  "quote": "The only way to do great work is to love what you do.",
  "author": "Steve Jobs",
  "category": "inspiration",
  "date": "2026-04-01"
}
```

## Project Structure

```
Daily-Quote-API/
├── src/
│   ├── server.js
│   ├── routes/
│   │   └── quotes.js
│   ├── controllers/
│   │   └── quoteController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   └── data/
│       └── quotes.json
├── .env.example
├── package.json
└── README.md
```

## Environment Variables

```env
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
CACHE_DURATION=86400
```

## Running with Startup Script

To run this API automatically when you log in:

**Windows:**
1. Create a task in Task Scheduler
2. Set trigger: "At log on"
3. Set action: Run `npm start` from this directory

**Linux/Mac:**
Add to crontab:
```
@reboot cd /path/to/Daily-Quote-API && npm start
```

## Learning Outcomes

This project teaches you:
- Express.js routing and middleware
- RESTful API design
- Error handling in Node.js
- Environment configuration
- File-based data management
- CORS and security basics
- Request/response handling

## License

MIT - Open source

---

**Developed by:** Tricia Nagudi
