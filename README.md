# 📈 SIGNALIST — Intelligent Stock Market Platform

<p align="center">
  <img src="https://img.shields.io/badge/Signalist-Stock%20Market%20Platform-16A34A?style=for-the-badge&logo=stockx&logoColor=white" />
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Active%20Development-22C55E?style=for-the-badge" />
</p>

<h3 align="center">
  Market Intelligence. Real-Time Insights. Smarter Decisions.
</h3>

<p align="center">
  A modern stock market intelligence platform designed to make financial market information more accessible through live market data, interactive stock analytics, company insights, and AI-powered news summaries.
</p>

<p align="center">
  <a href="https://github.com/ayushi857-dev/signalist-trading-platform">
    <img src="https://img.shields.io/badge/Explore%20Repository-000000?style=for-the-badge&logo=github&logoColor=white" />
  </a>
  <a href="#-features">
    <img src="https://img.shields.io/badge/Explore%20Features-16A34A?style=for-the-badge" />
  </a>
  <a href="#-getting-started">
    <img src="https://img.shields.io/badge/Quick%20Start-2563EB?style=for-the-badge" />
  </a>
  <a href="#-connect-with-the-developer">
    <img src="https://img.shields.io/badge/Meet%20the%20Developer-7C3AED?style=for-the-badge" />
  </a>
</p>

---

## 🌟 About the Project

**Signalist** is a full-stack stock market platform built to bring market information, company research, and financial news together in one streamlined experience.

The platform combines modern web technologies with financial data integrations and AI-powered summaries to help users explore market movements and understand company information.

Rather than presenting scattered financial information, Signalist aims to provide a unified interface for discovering stocks, exploring company fundamentals, and following market news.

### 🎯 Project Vision

Build a modern, accessible, and intelligent financial information platform that combines:

- Real-time market information
- Interactive stock analytics
- Company fundamentals
- AI-assisted financial news summaries
- Secure user authentication
- Personalized user experiences

---

## ✨ Features

### 📊 1. Live Market Dashboard
- Market overview and stock quotes.
- Stock market heatmap.
- Top financial stories.
- Market-focused dashboard experience.

### 📈 2. Detailed Stock Analysis
- Individual stock detail pages.
- Advanced interactive charts.
- Technical analysis.
- Company profiles.
- Financial information.

### 🔍 3. Instant Stock Search
- Quickly discover stocks.
- Keyboard-powered search.
- `Ctrl + K` / `⌘ + K` shortcut support.

### 🔐 4. Secure Authentication
- Email and password registration.
- User sign-in functionality.
- Better Auth integration.
- MongoDB-backed user data.

### 👤 5. Personalized User Profiles
- Personal account information.
- Name and username.
- Email and account details.

### 🤖 6. AI-Powered Financial News
- Google Gemini integration.
- AI-generated daily news summaries.
- Welcome email on registration.
- Automated daily market-news emails.

### 🎨 7. Premium User Interface
- Modern green-accented design.
- Responsive interface.
- Smooth motion and transitions.
- Reduced-motion accessibility support.


## ⚙️ Technology Stack

Signalist is built using a modern full-stack development ecosystem.

| Category | Technologies |
|---|---|
| Frontend | React 19, Next.js 15 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI, lucide-react |
| Authentication | Better Auth |
| Database | MongoDB Atlas, Mongoose |
| Background Jobs | Inngest |
| Email Services | Nodemailer, Gmail |
| Market Data | Finnhub API |
| Charts & Widgets | TradingView |
| AI Integration | Google Gemini |

---

## 🏗️ Project Architecture

```text
signalist-trading-platform/
│
├── app/
│   ├── sign-in/
│   ├── sign-up/
│   ├── dashboard/
│   ├── profile/
│   └── stocks/
│
├── components/
│   ├── ui/
│   ├── forms/
│   ├── navigation/
│   └── widgets/
│
├── database/
│   ├── models/
│   └── connections/
│
├── lib/
│   ├── actions/
│   ├── better-auth/
│   ├── inngest/
│   └── nodemailer/
│
├── hooks/
├── middleware/
├── public/
├── scripts/
├── types/
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run Signalist locally.

### Prerequisites

Make sure you have:

- Node.js 20 or newer
- npm
- MongoDB Atlas account
- Finnhub API key
- Gmail account with an App Password
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/ayushi857-dev/signalist-trading-platform.git
```

### 2. Navigate to the Project

```bash
cd signalist-trading-platform
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create your local environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, you can also use:

```powershell
Copy-Item .env.example .env
```

Add your own credentials to `.env`:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `BETTER_AUTH_SECRET` | Authentication secret |
| `BETTER_AUTH_URL` | Application URL |
| `NEXT_PUBLIC_FINNHUB_API_KEY` | Client-side market data key |
| `FINNHUB_API_KEY` | Server-side market data key |
| `NODEMAILER_EMAIL` | Email sender address |
| `NODEMAILER_PASSWORD` | Gmail App Password |
| `GEMINI_API_KEY` | Google Gemini API key |

**Security Notice:** Never commit `.env` or expose API keys, database credentials, authentication secrets, or email passwords in your repository.

### 5. Start the Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

Create an account and explore the platform.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test:db` | Test MongoDB connection |

---

## 🛣️ Future Improvements

Signalist is an evolving project. Potential improvements include:

- [ ] Persistent database-backed watchlists.
- [ ] Profile editing and password management.
- [ ] Portfolio tracking and analytics.
- [ ] Advanced financial dashboards.
- [ ] Improved market alert functionality.
- [ ] More comprehensive financial analytics.
- [ ] Additional AI-powered market research tools.

---

## ⚠️ Current Project Scope

Signalist is currently a stock market information and analytics platform, not a brokerage or live-trading application.

Some functionality is still under development:

- Watchlist saving is not yet connected to persistent database storage.
- Profile editing and password changes are not yet available.
- TradingView widgets require an internet connection.
- Brokerage execution, real portfolios, and account balances are not implemented.

Market information should not be treated as personalized investment advice.

---

## 👩‍💻 Connect With the Developer

### Ayushi Shukla

**AI/ML Practitioner | Technology Builder | Full-Stack Developer**

I am passionate about building technology-driven products and exploring the intersection of Artificial Intelligence, Machine Learning, software engineering, and business.

My interests include:

- Artificial Intelligence and Machine Learning
- Generative AI and AI Agents
- Full-Stack Web Development
- Data Analytics and Intelligent Systems
- Building practical, user-focused technology products

I enjoy learning by building, experimenting with modern technologies, and turning ideas into functional software experiences.

**My goal:** Build impactful technology products that solve real-world problems.

<p align="center">
  <a href="https://github.com/ayushi857-dev">
    <img src="https://img.shields.io/badge/GitHub-Follow%20My%20Work-181717?style=for-the-badge&logo=github" />
  </a>
</p>


<p align="center">
  <b>Built with passion for technology, financial data, and intelligent software.</b>
  <br />
  <br />
  ⭐ If you find Signalist interesting, consider starring the repository!
  <br />
  <br />
  <a href="https://github.com/ayushi857-dev/signalist-trading-platform">
    <img src="https://img.shields.io/badge/⭐%20Star%20Signalist-16A34A?style=for-the-badge" />
  </a>
</p>
