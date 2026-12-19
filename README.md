# Signalist: Trading Platform

Signalist is a web-based stock market platform built with Next.js. It combines live market views, stock detail pages with charts and financials, search, account authentication, and personalized market email digests in one dark, responsive interface.

## Features

- **Live market dashboard:** market overview, stock heatmap, top stories, and market quotes (TradingView widgets).
- **Stock detail pages:** symbol summary, advanced candlestick and baseline charts, technical analysis, company profile, and financials.
- **Stock search:** command palette search (`Ctrl + K` or `⌘ K`) powered by Finnhub.
- **Accounts:** email and password sign-up and sign-in with Better Auth, stored in MongoDB.
- **User profile:** your name, username, email, account date, and status, shown only to you.
- **Market emails:** welcome email on sign-up and a daily news summary, sent through Inngest and Nodemailer, with summaries written by Google Gemini.
- **Design:** a black and green theme across the app, with market graphs on the dashboard and motion that respects the reduced-motion setting.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4, Radix UI, lucide-react icons |
| Auth | Better Auth (email and password) |
| Database | MongoDB Atlas with Mongoose |
| Background jobs | Inngest |
| Email | Nodemailer (Gmail) |
| Market data | Finnhub API, TradingView embedded widgets |
| AI summaries | Google Gemini |

## Getting started

### Prerequisites

- Node.js 20 or newer
- A MongoDB Atlas cluster (free tier works)
- A Finnhub API key
- A Gmail address with an app password
- A Google Gemini API key

### 1. Install

```bash
cd signalist-trading-platform
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Purpose | Where to get it |
| --- | --- | --- |
| `MONGODB_URI` | Database connection string | Atlas → Connect → Drivers |
| `BETTER_AUTH_SECRET` | Signs sessions. Use any long random string. | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `BETTER_AUTH_URL` | App URL | `http://localhost:3000` for local development |
| `NEXT_PUBLIC_FINNHUB_API_KEY` | Market data (browser) | https://finnhub.io |
| `FINNHUB_API_KEY` | Market data (server) | https://finnhub.io (same key) |
| `NODEMAILER_EMAIL` | Sender address | Your Gmail address |
| `NODEMAILER_PASSWORD` | Gmail app password | https://myaccount.google.com/apppasswords (requires 2-Step Verification) |
| `GEMINI_API_KEY` | AI news summaries | https://aistudio.google.com/app/apikey |

Never commit `.env` to version control. It is already listed in `.gitignore`.

### 3. Run

```bash
npm run dev
```

Open http://localhost:3000, create an account, and sign in.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run test:db` | Check the MongoDB connection |

## Project structure

```
app/                  Routes: (auth) sign-in and sign-up, (root) dashboard, profile, stock pages
components/           Shared UI, forms, navigation and market widgets
lib/actions/          Server actions for auth, market data and watchlist
lib/better-auth/      Authentication configuration
lib/inngest/          Background jobs and email prompts
lib/nodemailer/      Email templates and transport
database/             Mongoose connection and models
public/               Logo, icons and images
```

## Known limitations

- The watchlist button does not yet save to the database. Only reading the watchlist is connected.
- Profile editing and password change are not available yet. The profile page is read-only.
- Market data widgets are embedded from TradingView and load from their servers, so they need an internet connection.
- This project has no brokerage, portfolio, or trading features, and no real account balances.
- The Google Fonts used by the layout need internet access when building.

## Contributing

Issues and pull requests are welcome. Please keep secrets out of commits and test sign-up and sign-in before submitting changes.

## License

No license has been added yet. Add a `LICENSE` file before publishing, so others know how they may use the code.
