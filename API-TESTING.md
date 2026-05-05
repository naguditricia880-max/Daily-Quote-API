# API Testing Guide

## Using cURL

### Get Today's Quote
```bash
curl http://localhost:3000/api/quote/today
```

### Get Random Quote
```bash
curl http://localhost:3000/api/quote/random
```

### Get Quote by Category
```bash
curl http://localhost:3000/api/quote/category/motivation
```

### Get All Quotes (with pagination)
```bash
curl http://localhost:3000/api/quote?page=1&limit=10
```

### Get API Stats
```bash
curl http://localhost:3000/api/stats
```

### Health Check
```bash
curl http://localhost:3000/health
```

## Using Postman

1. Import the endpoints into Postman
2. Create collection "Daily Quote API"
3. Add requests:
   - GET /api/quote/today
   - GET /api/quote/random
   - GET /api/quote/category/motivation
   - GET /api/quote
   - GET /api/stats

## Using Python

```python
import requests

# Get today's quote
response = requests.get('http://localhost:3000/api/quote/today')
print(response.json())

# Get random quote
response = requests.get('http://localhost:3000/api/quote/random')
print(response.json())

# Get by category
response = requests.get('http://localhost:3000/api/quote/category/success')
print(response.json())
```

## Using JavaScript/Node.js

```javascript
const axios = require('axios');

// Get today's quote
axios.get('http://localhost:3000/api/quote/today')
  .then(response => console.log(response.data))
  .catch(error => console.error(error));

// Get random quote
axios.get('http://localhost:3000/api/quote/random')
  .then(response => console.log(response.data))
  .catch(error => console.error(error));
```

## Expected Response Format

```json
{
  "success": true,
  "data": {
    "id": 1,
    "quote": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs",
    "category": "inspiration"
  },
  "timestamp": "2026-04-01T12:00:00.000Z"
}
```
