# BFHL API - Bajaj Finserv Health Challenge

## Overview
REST API with 5 operations: Fibonacci, Prime filtering, LCM, HCF, and AI-powered Q&A using Google Gemini.

## Quick Start

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Environment
Create `.env` file:
```env
PORT=5000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
```

**Get Google API Key:** [Google AI Studio](https://makersuite.google.com/app/apikey)

### 3. Run Server
```bash
# Development
pnpm dev

# Production
pnpm build && pnpm start
```

### 4. Test
```bash
pnpm test:all
```

## API Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

### POST /bfhl
Main functional endpoint. Requires exactly ONE operation key.

## Operations

### 1. Fibonacci
Generate Fibonacci series.

**Request:**
```json
{
  "fibonacci": 7
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

### 2. Prime
Filter prime numbers from array.

**Request:**
```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 7, 11]
}
```

### 3. LCM
Calculate Least Common Multiple.

**Request:**
```json
{
  "lcm": [12, 18, 24]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

### 4. HCF
Calculate Highest Common Factor.

**Request:**
```json
{
  "hcf": [24, 36, 60]
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

### 5. AI (Google Gemini)
Ask questions, get single-word AI answers.

**Request:**
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

## Error Handling

### Validation Error
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "message": "Request must contain exactly one operation key"
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Validation Rules

### Fibonacci
- Must be non-negative integer
- Returns array of n numbers

### Prime
- Must be array of integers
- Empty arrays allowed
- Returns filtered primes

### LCM
- Must be array of positive integers
- Cannot be empty
- Returns single number

### HCF
- Must be array of positive integers
- Cannot be empty
- Returns single number

### AI
- Must be non-empty string
- Returns single word
- Falls back to "Unknown" on error

## Requirements Met

✅ Strict response structure  
✅ Correct HTTP status codes  
✅ Robust input validation (Zod)  
✅ Graceful error handling  
✅ Security guardrails (CORS, headers, limits)  
✅ Public accessibility  
✅ Boundary condition handling  
✅ Structure consistency  

## Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **Validation:** Zod
- **AI:** Google Gemini (via Vercel AI SDK)
- **CORS:** Enabled for public access

## Scripts

```bash
pnpm dev          # Development server
pnpm build        # Build for production
pnpm start        # Production server
pnpm test         # Run basic tests
pnpm test:edge    # Run edge case tests
pnpm test:all     # Run all tests
```

## Project Structure

```
src/
├── controllers/
│   └── bfhl.controller.ts    # Business logic
├── routes/
│   └── bfhl.routes.ts        # Route definitions
├── schemas/
│   ├── bfhl.request.ts       # Request validation
│   ├── bfhl.response.ts      # Response types
│   └── common.response.ts    # Common types
└── index.ts                  # App entry point
```

## Security Features

- CORS enabled for public APIs
- Request size limits (10MB)
- Security headers (X-Frame-Options, X-XSS-Protection)
- Type-safe validation with Zod
- Environment variable configuration
- Error message sanitization

## Testing

### Basic Test
```bash
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```

### Test Suite
- 6 basic functionality tests
- 23 edge case tests
- Validation error tests
- Boundary condition tests
- Type error tests
- Security tests

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

**Supported Platforms:**
- Render
- Railway
- Heroku
- Vercel
- DigitalOcean
- Azure
- AWS

## AI Integration

The API uses **Google Gemini AI** for intelligent question answering.

**Setup:**
1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to `.env` as `GOOGLE_GENERATIVE_AI_API_KEY`
3. Restart server

See [GEMINI_SETUP.md](GEMINI_SETUP.md) for detailed AI integration guide.

**Features:**
- Single-word responses
- Fallback error handling
- Temperature control (0.3)
- Response cleaning
- Rate limit aware

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 5000) |
| `OFFICIAL_EMAIL` | Yes | Your Chitkara email |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Yes | Google API key for AI |

## Troubleshooting

### Server won't start
- Check if port 5000 is available
- Verify `.env` file exists
- Ensure all dependencies installed

### AI returns "Unknown"
- Check API key is set correctly
- Verify API key is valid
- Check Google API quota/limits
- Review console logs for errors

### Tests failing
- Ensure server is running
- Check API key is configured
- Verify all dependencies installed

## Examples

### cURL Examples

```bash
# Health check
curl http://localhost:5000/health

# Fibonacci
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 10}'

# Prime
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [1,2,3,4,5,6,7,8,9,10]}'

# LCM
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [4, 6, 8]}'

# HCF
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [48, 18]}'

# AI
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of France?"}'
```

## License

ISC

## Support

For issues or questions, check:
- Console logs for errors
- Environment variables are set
- Dependencies are installed
- Server is running on correct port

---

**Remember to set up your Google API key before using the AI endpoint!**
