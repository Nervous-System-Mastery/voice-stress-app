# Voice Stress Assessment

A web app that analyzes stress levels through voice using Hume AI's Expression Measurement API.

## Features

- **Voice Recording**: In-browser audio recording with visual feedback
- **AI Analysis**: Hume AI analyzes speech prosody and language for emotional markers
- **Stress Breakdown**: Multi-dimensional results showing stress, calm, and fatigue indicators
- **History Tracking**: Anonymous session-based history of past assessments
- **Beautiful UI**: Dark mode interface with smooth animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Vercel Postgres
- **AI**: Hume AI Expression Measurement API
- **Styling**: Tailwind CSS

## Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/voice-stress-app)

### Manual Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create voice-stress-app --public --push
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repo
   - Add environment variables (see below)
   - Deploy

3. **Add Vercel Postgres**
   - In your Vercel project dashboard, go to Storage
   - Create a new Postgres database
   - It will auto-populate the POSTGRES_* environment variables

4. **Add Hume API Key**
   - Go to Settings → Environment Variables
   - Add `HUME_API_KEY` with your key from [platform.hume.ai](https://platform.hume.ai)

5. **Initialize Database**
   ```bash
   npm run db:push
   ```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `HUME_API_KEY` | Your Hume AI API key |
| `POSTGRES_URL` | Auto-set by Vercel Postgres |
| `POSTGRES_PRISMA_URL` | Auto-set by Vercel Postgres |
| `POSTGRES_URL_NO_SSL` | Auto-set by Vercel Postgres |
| `POSTGRES_URL_NON_POOLING` | Auto-set by Vercel Postgres |

## Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your keys

# Push database schema
npm run db:push

# Start dev server
npm run dev
```

## How It Works

1. User speaks into microphone about how they're feeling
2. Audio is sent to Hume AI Expression Measurement API
3. API returns emotional scores for 48+ dimensions
4. App calculates composite stress score from:
   - **High stress markers**: Distress, Anxiety, Fear, Tension
   - **Calm markers**: Calmness, Contentment, Relief
   - **Fatigue markers**: Tiredness, Boredom, Sadness
5. Results are stored in Postgres and displayed to user

## API Costs

Hume AI charges $0.0639 per minute of audio for audio-only analysis.
A typical 30-second assessment costs about $0.03.

---

Built with Hume AI Expression Measurement API
