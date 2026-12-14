# PrepAI — AI Assessment Suite

PrepAI is a full-stack educational assessment platform built with **React**, **Vite**, **Tailwind CSS**, **Express**, and **SQLite**. It enables educators to generate calibrated assessments, administer interactive tests, automatically grade both objective and descriptive responses, and track student readiness and curriculum milestones.

---

## Features

- **Authentication & Educator Accounts**
  - Email/password authentication backed by SQLite (`better-sqlite3`) with per-user salted `scrypt` password hashes and 7-day JWT Bearer tokens.
  - Automatic account creation on login when an email is not yet registered.
  - Pre-seeded demo educator account (`sarah.jenkins@university.edu` / `password123`) with a 1-click demo login button on the landing screen.
- **AI Test Generator**
  - Supports **MCQ**, **True/False**, and **Descriptive** question types across **Easy**, **Medium**, and **Hard** difficulties (1–50 questions per test).
  - Integrates with **OpenRouter** (`OPENROUTER_API_KEY`) for LLM-based question generation and descriptive answer grading, with an automatic curriculum/rubric fallback when no API key is configured.
  - Credit-based generation system (25 credits per generated assessment).
- **Interactive Test Runner & Auto-Grading**
  - Take generated or repository tests directly in the browser.
  - Instant scoring for objective items and rubric/LLM evaluation with detailed feedback for descriptive answers.
- **Dashboard & Analytics Views**
  1. **Educator Dashboard** (`OverviewView`): Summary KPIs, score progression (`7D`, `30D`, `90D`, `12M`), and question-type distribution.
  2. **AI Test Generator** (`TestGeneratorView`): Configure and generate new assessments or take an active test.
  3. **Assessments Bank** (`AssessmentsRepoView`): Search, filter by difficulty, and launch saved tests.
  4. **Student Diagnostics** (`DiagnosticsView`): Readiness index, accuracy rate, topic mastery breakdown, diagnostic event log, and cohort audit trigger.
  5. **Curriculum Goals** (`MilestonesView`): Curriculum milestone progress and recent team/student activity feed.
  6. **Exam Schedule** (`ExamScheduleView`): Question bank browser, difficulty filtering, and custom question creation.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Lucide React
- **Backend:** Node.js (ESM), Express 4, `better-sqlite3`, `jsonwebtoken`, `dotenv`, `cors`
- **AI Integration (Optional):** OpenRouter Chat Completions API

---

## Project Structure

```text
ui-ux-dashboard/
├── .env.example                # Environment variable template
├── .gitignore                  # Excludes dependencies, build output, secrets, and runtime DBs
├── index.html                  # Vite HTML entry
├── package.json                # Dependencies and npm scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Tailwind theme and palette configuration
├── vite.config.js              # Vite dev server (:3000) and /api proxy to :5000
├── start.js                    # Unified launcher for backend (:5000) and frontend (:3000)
├── start.bat                   # Windows one-click launcher
├── server/
│   ├── auth.js                 # SQLite user store, scrypt hashing, JWT middleware & auth routes
│   ├── db.js                   # JSON store loader/saver with initial seed data
│   └── index.js                # Express API server, LLM integration, grading & static dist serving
└── src/
    ├── App.jsx                 # Auth gate, view router, and dashboard shell
    ├── main.jsx                # React root mount
    ├── index.css               # Tailwind directives and custom styles
    ├── api/
    │   └── client.js           # Frontend API client with Bearer token handling
    ├── data/
    │   └── mockData.js         # UI fallback/reference data
    └── components/
        ├── common/             # Charts, Header, RobotMascot, Sidebar
        └── views/              # LandingView, OverviewView, TestGeneratorView,
                                # AssessmentsRepoView, DiagnosticsView, MilestonesView,
                                # ExamScheduleView, AnalyticsView, SprintOperationsView,
                                # TransactionView
```

---

## Getting Started

### Prerequisites

- **Node.js 18+** (uses built-in `fetch` and `AbortSignal.timeout`)
- **npm**

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env` if you want to enable OpenRouter AI generation/grading or customize server settings:

```bash
cp .env.example .env
```

> **Note:** The application runs without a `.env` file. If `OPENROUTER_API_KEY` is not set, PrepAI automatically uses its built-in curriculum generator and rubric grading fallback. If `JWT_SECRET` is not set, the server generates and persists a secret locally in `server/data/.jwt_secret`.

### 3. Run the Application

**Full-stack development mode (recommended):**

```bash
npm start
```

This runs `start.js`, starting:
- Express backend on `http://localhost:5000`
- Vite frontend on `http://localhost:3000` (with `/api` proxied to `:5000`)

**On Windows**, you can also double-click `start.bat` to open `http://localhost:3000/` and launch both servers.

**Run backend and frontend separately:**

```bash
npm run server   # Starts Express API on :5000
npm run dev      # Starts Vite dev server on :3000
```

**Production build:**

```bash
npm run build    # Builds frontend into dist/
npm run server   # Serves API and static files from dist/ on :5000
```

---

## Environment Variables

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `OPENROUTER_API_KEY` | No | *(empty)* | API key for OpenRouter LLM test generation and descriptive grading |
| `OPENROUTER_MODEL` | No | `openai/gpt-4o-mini` | Model identifier sent to OpenRouter |
| `OPENROUTER_BASE_URL` | No | `https://openrouter.ai/api/v1/chat/completions` | OpenRouter chat completions endpoint |
| `OPENROUTER_SITE_URL` | No | `http://localhost:3000` | `HTTP-Referer` header sent to OpenRouter |
| `OPENROUTER_APP_NAME` | No | `PrepAI` | `X-Title` header sent to OpenRouter |
| `PORT` | No | `5000` | Port for the Express backend server |
| `JWT_SECRET` | No | Auto-generated in `server/data/.jwt_secret` | Secret used to sign and verify JWT session tokens |

---

## API Endpoints

### Public
- `GET /api/health` — Backend health check
- `POST /api/auth/signup` — Create a new educator account
- `POST /api/auth/login` — Authenticate and receive a JWT token

### Authenticated (`Authorization: Bearer <token>`)
- `GET /api/auth/me` — Fetch the current authenticated user
- `GET /api/overview` — Dashboard summary KPIs and question distribution
- `GET /api/overview/series?range=7D|30D|90D|12M` — Score progression time series
- `GET /api/analytics` — User attempt history and subject performance
- `GET /api/generator/credits` — Remaining generation credits and totals
- `POST /api/generator/create` — Generate a new assessment (deducts 25 credits)
- `GET /api/tests` — List assessments (supports `q` search and `difficulty` filter)
- `GET /api/tests/:id` — Retrieve a test (answer keys stripped)
- `POST /api/tests/:id/submit` — Submit answers for automated grading
- `DELETE /api/tests/:id` — Delete an assessment
- `GET /api/attempts` & `GET /api/attempts/:id` — Retrieve graded test attempts
- `GET /api/diagnostics` & `POST /api/diagnostics/audit` — Student diagnostics and cohort audit
- `GET /api/milestones` — Curriculum milestones and activity log
- `GET /api/questions` & `POST /api/questions` — Question bank list and creation

---

## Runtime Data & Security

- Local runtime files are created automatically under `server/data/` (`prepai.sqlite`, `prepai.sqlite-shm`, `prepai.sqlite-wal`, `store.json`, and `.jwt_secret`).
- All runtime databases, JSON stores, `.env` files, `.jwt_secret`, `node_modules/`, and `dist/` are excluded from version control via `.gitignore`.
