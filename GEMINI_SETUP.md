# Google Gemini AI Integration Guide

## Overview
The BFHL API now uses **Google Gemini AI** via the Vercel AI SDK to provide intelligent single-word responses to questions.

## Setup Instructions

### 1. Get Your Google API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API key"** or **"Create API key"**
4. Copy your API key

### 2. Configure Environment Variable

Update your `.env` file:

```env
PORT=5000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GOOGLE_GENERATIVE_AI_API_KEY=your_actual_api_key_here
```

**Important:** Replace `your_actual_api_key_here` with your real Google API key.

### 3. Verify Integration

The API will automatically use Google Gemini for the AI endpoint. No code changes needed.

## How It Works

### API Request
```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

### Response Flow
1. Request received at `POST /bfhl`
2. Question sent to Google Gemini with instruction to respond in one word
3. AI generates answer
4. First word extracted and cleaned
5. Response returned:

```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

## AI Configuration

### Model
- **Model:** `gemini-1.5-flash` (fast, efficient, cost-effective)
- **Temperature:** 0.3 (deterministic, consistent answers)
- **Prompt Engineering:** Instructs AI to respond with single word only

### Response Processing
1. AI response is trimmed
2. Split by whitespace
3. First word extracted
4. Punctuation removed
5. Fallback to "Unknown" on error

## Error Handling

The AI integration includes robust error handling:

- **API Key Missing:** Returns "Unknown"
- **Network Error:** Returns "Unknown"
- **Rate Limit:** Returns "Unknown"
- **Invalid Response:** Returns "Unknown"

All errors are logged to console for debugging.

## Cost & Limits

### Google Gemini Free Tier
- **15 requests per minute**
- **1,500 requests per day**
- **1 million free tokens per month**

For production with high traffic, consider:
- Upgrading to paid tier
- Implementing rate limiting
- Adding caching for common questions
- Using retry logic

## Testing

### Test AI Endpoint
```bash
curl -X POST http://localhost:5000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

Expected response:
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

### Run Test Suite
```bash
pnpm test:all
```

**Note:** Tests require valid API key in `.env` file.

## Troubleshooting

### "Unknown" Response
1. Check API key is set in `.env`
2. Verify API key is valid
3. Check API quota/limits
4. Review console logs for errors

### API Key Error
```
Error: Invalid API key
```
**Solution:** Get new key from Google AI Studio

### Rate Limit Error
```
Error: Resource exhausted
```
**Solution:** Wait or upgrade to paid tier

### Network Error
```
Error: connect ECONNREFUSED
```
**Solution:** Check internet connection

## Security Best Practices

✅ **DO:**
- Keep API key in `.env` file
- Add `.env` to `.gitignore`
- Use environment variables in production
- Rotate keys periodically
- Monitor usage

❌ **DON'T:**
- Commit API keys to Git
- Share API keys publicly
- Hardcode keys in source code
- Use keys client-side

## Alternative Models

### Switch to Different Gemini Model

Edit `src/controllers/bfhl.controller.ts`:

```typescript
// For better quality (slower, more expensive)
model: google("gemini-1.5-pro")

// For fastest response (current)
model: google("gemini-1.5-flash")
```

### Model Comparison

| Model | Speed | Quality | Cost |
|-------|-------|---------|------|
| gemini-1.5-flash | ⚡ Fast | ✓ Good | $ Low |
| gemini-1.5-pro | 🐢 Slower | ✓✓ Better | $$ High |

## Production Recommendations

1. **Add Caching:** Cache common questions
2. **Rate Limiting:** Limit requests per user
3. **Timeout:** Set request timeout (5s recommended)
4. **Monitoring:** Track AI response times
5. **Fallback:** Implement backup response logic
6. **Retry:** Add retry logic for transient errors

## Advanced Configuration

### Custom Timeout
```typescript
const { text } = await generateText({
  model: google("gemini-1.5-flash"),
  prompt: question,
  temperature: 0.3,
  abortSignal: AbortSignal.timeout(5000), // 5 second timeout
});
```

### Multiple Word Responses
To allow multi-word responses, modify prompt:

```typescript
prompt: `Answer the following question briefly:\n\nQuestion: ${question}`
```

And remove first word extraction.

## Support

For Google Gemini issues:
- [Google AI Studio](https://makersuite.google.com/)
- [Gemini API Documentation](https://ai.google.dev/)
- [AI SDK Documentation](https://sdk.vercel.ai/)

---

**Remember:** You must set `GOOGLE_GENERATIVE_AI_API_KEY` in `.env` before running!
