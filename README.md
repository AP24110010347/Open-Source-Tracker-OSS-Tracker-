# 🚀 Open Source Contribution Tracker

A full-stack MERN application built with **Vite + React** that lets developers track, analyze, and visualize their open-source contributions across GitHub repositories.

---

## 📸 Features

- **GitHub OAuth 2.0** — Secure login via GitHub
- **Dashboard Analytics** — Charts for activity trends, language breakdown, contribution types
- **Repository Browser** — Filter by language, search by name
- **Contribution Table** — Commits, PRs, and Issues per repo with sorting
- **Activity Timeline** — Chronological log of all GitHub events with type filtering
- **Profile Page** — GitHub stats, OAuth scope info, account details
- **One-click Sync** — Fetches latest data from GitHub API on demand

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | React 18, Vite, React Router v6     |
| UI/Charts    | Recharts, Lucide React, CSS Modules |
| Backend      | Node.js, Express.js                 |
| Database     | MongoDB + Mongoose                  |
| Auth         | GitHub OAuth 2.0 + JWT              |
| External API | GitHub REST API v3                  |

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/oss-tracker.git
cd oss-tracker
```

### 2. Create a GitHub OAuth App

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **"New OAuth App"**
3. Fill in:
   - **Application name**: OSS Tracker
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:5000/api/auth/github/callback`
4. Copy your **Client ID** and **Client Secret**

### 3. Configure environment variables

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/oss-tracker
GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here
JWT_SECRET=any_long_random_string_here
CLIENT_URL=http://localhost:5173
```

### 4. Install all dependencies

```bash
# From root directory
npm run install:all
```

### 5. Start the development servers

```bash
# From root directory — starts both backend (5000) and frontend (5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
oss-tracker/
├── client/                        # Vite + React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx         # Sidebar navigation shell
│   │   │   ├── StatCard.jsx       # Reusable metric card
│   │   │   └── PageHeader.jsx     # Page title + action slot
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx      # Landing + GitHub OAuth button
│   │   │   ├── AuthCallback.jsx   # Token capture after OAuth redirect
│   │   │   ├── DashboardPage.jsx  # Main analytics dashboard
│   │   │   ├── RepositoriesPage.jsx
│   │   │   ├── ContributionsPage.jsx
│   │   │   ├── ActivityPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state
│   │   ├── utils/
│   │   │   └── api.js             # Axios instance with JWT interceptor
│   │   ├── App.jsx                # Routes + protected routes
│   │   ├── main.jsx
│   │   └── index.css              # Global CSS variables + base styles
│   ├── index.html
│   └── vite.config.js             # Vite config + API proxy
│
├── server/                        # Express.js backend
│   ├── models/
│   │   ├── User.js
│   │   ├── Repository.js
│   │   ├── Contribution.js
│   │   └── ActivityLog.js
│   ├── routes/
│   │   ├── auth.js                # GitHub OAuth + /me endpoint
│   │   ├── github.js              # Sync, repos, contributions, activity, stats
│   │   └── user.js                # Profile + account management
│   ├── middleware/
│   │   └── auth.js                # JWT authentication middleware
│   ├── index.js                   # Express app entry point
│   └── .env.example
│
├── package.json                   # Root scripts (concurrently)
└── README.md
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/github` | Redirect to GitHub OAuth |
| GET | `/api/auth/github/callback` | OAuth callback — issues JWT |
| GET | `/api/auth/me` | Get current user profile |
| POST | `/api/auth/logout` | Logout |

### GitHub Data
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/github/sync` | Sync all repos, contributions & activity |
| GET | `/api/github/repos` | List all tracked repositories |
| GET | `/api/github/contributions` | Contribution stats per repo |
| GET | `/api/github/activity` | Paginated activity log (supports `?type=&page=`) |
| GET | `/api/github/stats` | Aggregated dashboard stats |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get user profile |
| DELETE | `/api/user/account` | Delete account |

---

## 🗄️ Database Collections

| Collection | Purpose |
|------------|---------|
| `users` | GitHub profile, access token, sync timestamp |
| `repositories` | Repo metadata (name, language, stars, forks) |
| `contributions` | Commits / PRs / Issues count per repo |
| `activitylogs` | Timeline of push, PR, issue, fork events |

---

## 🔒 Security Notes

- GitHub `accessToken` is stored in MongoDB but never sent to the frontend
- All protected routes require a valid JWT in the `Authorization: Bearer <token>` header
- JWT expires in 7 days
- CORS is restricted to `CLIENT_URL` only

---

## 🚀 Optional Enhancements (from spec)

- [ ] Real-time sync with GitHub webhooks
- [ ] Contribution streak tracking
- [ ] Weekly/monthly email reports
- [ ] Leaderboard for contributors
- [ ] PDF/CSV export
- [ ] Dark/light mode toggle
- [ ] Multi-account support
- [ ] AI-based contribution insights (Claude API)

---

## 📋 Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- GitHub account with OAuth App credentials

---

## 📄 License

MIT
