# Daily Quote API

A small REST API that serves daily, random, and category-filtered quotes. It is built with Node.js and Express.

## Quote source

Quotes are stored locally in `data/quotes.json`. The API does not depend on an external quote service or database. The daily endpoint selects a quote from this file using the day of the year; the random and category endpoints choose from the matching local quotes.

## Run the API

Requirements: Node.js and npm.

```sh
npm install
npm start
```

By default, the server listens at `http://localhost:3000`. To use another port, set `PORT` in a `.env` file (for example, `PORT=3001`). The server loads values from this file.

There is currently no frontend; use the API URLs below directly or call them from your own application.

## Endpoints

| Method and path | Description |
| --- | --- |
| `GET /` | Welcome message and endpoint list |
| `GET /health` | Server status, timestamp, and uptime |
| `GET /api/quote/today` | Quote selected for today |
| `GET /api/quote/random` | A randomly selected quote |
| `GET /api/quote/category/:category` | A random quote in the requested category |
| `GET /api/quote?page=1&limit=10` | Paginated quotes |
| `GET /api/stats` | Total quotes, categories, and uptime |

Category matching is case-insensitive. For example:

```sh
curl http://localhost:3000/api/quote/category/Motivation
```

## Quote response

Successful quote endpoints return JSON with `success`, `data`, and a response `timestamp`. For example:

```json
{
  "success": true,
  "data": {
    "id": 4,
    "quote": "It is during our darkest moments that we must focus to see the light.",
    "author": "Aristotle",
    "category": "motivation",
    "isTodaysQuote": true
  },
  "timestamp": "2026-12-09T11:51:41.793Z"
}
```

The `isTodaysQuote` field is included in the daily quote response.

The list endpoint returns the quotes in `data` and pagination details in `pagination`. `page` defaults to `1`, and `limit` defaults to `10`:

```sh
curl "http://localhost:3000/api/quote?page=1&limit=10"
```

## Errors

An unknown category or route returns HTTP `404` and a JSON error. For example:

```json
{
  "success": false,
  "error": "No quotes found for category: unknown"
}
```

If the API process is not running or cannot be reached, the client receives a connection error rather than an API JSON response. Server-side quote-loading errors are returned as HTTP `500` JSON responses.
