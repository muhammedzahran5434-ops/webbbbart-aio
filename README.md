# webArt AI

AI-Powered Coding & Cybersecurity Platform with real-time chat, full courses, and Google authentication.

## Features

- 🤖 **AI Chat** — Ask anything about coding, cybersecurity, or any topic
- 📚 **5 Full Courses** — Python, JavaScript/TypeScript, React/Next.js, Ethical Hacking, Bug Bounty
- 🔐 **Google OAuth** — Real Gmail sign-in with Google
- ☁️ **Firebase Sync** — Chat history & progress persisted to database
- 🌙 **Dark Mode** — Full dark/light theme support
- ⚡ **Fast Responses** — AI answers in under 10 seconds

## Setup

### 1. Create a free PostgreSQL database

Go to [Neon](https://neon.tech) → Sign up → Create project → Copy the connection string

### 2. Set up Google OAuth (optional)

Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials):
- Create OAuth 2.0 Client ID (Web application)
- Add redirect URI: `https://your-app.vercel.app/api/auth/callback/google`

### 3. Install & Run

```bash
git clone https://github.com/YOUR_USERNAME/webart-ai.git
cd webart-ai
npm install
cp .env.example .env
# Edit .env with your DATABASE_URL, NEXTAUTH_SECRET, and Google OAuth credentials
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub
2. Go to [Vercel](https://vercel.com) → Import your GitHub repo
3. Add environment variables:
   - `DATABASE_URL` — your PostgreSQL connection string
   - `NEXTAUTH_SECRET` — any random string
   - `NEXTAUTH_URL` — `https://your-app.vercel.app`
   - `GOOGLE_CLIENT_ID` — from Google Cloud Console
   - `GOOGLE_CLIENT_SECRET` — from Google Cloud Console
4. Deploy!

## Tech Stack

- **Next.js 16** — React framework
- **Prisma** — Database ORM
- **NextAuth.js** — Authentication
- **Tailwind CSS + shadcn/ui** — Styling
- **Framer Motion** — Animations
- **z-ai-web-dev-sdk** — AI chat

## License

MIT