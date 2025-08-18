# AI Content Hub Backend

A Node.js backend service for AI-powered content analysis and image generation.

## Features

- 📝 Text analysis using OpenAI GPT-4
- 🎨 AI-generated illustrations based on content
- 🔒 Secure API key management
- 🚀 Production-ready with health checks
- 📱 CORS enabled for frontend integration

## Tech Stack

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js
- **AI Services**: OpenAI GPT-4 & DALL-E
- **Deployment**: Render.com

## API Endpoints

### POST /api/analyze
Analyzes text and generates an AI illustration.

**Request Body:**
```json
{
  "text": "Your text to analyze"
}
```

**Response:**
```json
{
  "success": true,
  "analysis": {
    "message": "AI analysis of your text"
  },
  "imageUrl": "https://generated-image-url.com"
}
```

### GET /healthz
Health check endpoint for deployment monitoring.

## Environment Variables

Create a `.env` file with:
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=production
```

## Local Development

```bash
npm install
npm run dev
```

## Production Deployment

The service is configured for deployment on Render.com with:
- Auto-deploy on Git push
- Health check monitoring
- Environment variable management

## Project Structure

```
backend/
├── routes/          # API route handlers
├── services/        # Business logic & AI integration
├── utils/           # Utility functions
├── server.js        # Main application entry point
├── package.json     # Dependencies & scripts
└── render.yaml      # Render deployment config
```
