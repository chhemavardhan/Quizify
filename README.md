# Quizify - Making Learning Interactive Through Quizzes

Quizify is a full stack **MERN** quiz platform with a glowing blue and white glassmorphism UI.
Students take timed quizzes, get instant feedback, earn points and compete on a leaderboard.
Admins can create and manage quizzes and users.

## Features

**Students**
- Register / login with JWT authentication (passwords hashed with bcrypt)
- Dashboard with points, average score, rank, category progress and recent activity
- Quiz categories, search and difficulty filters
- Timed quizzes with a live countdown and auto-submit when time ends
- Instant feedback (correct answer + explanation) after every question
- Server-side scoring (points = 10 per correct answer, +20 bonus for a perfect score)
- Result page with a full answer review
- Leaderboard (all quizzes or a single quiz)
- Profile page with quiz history, name and password update

**Admin**
- Admin dashboard with statistics
- Create, edit, publish/hide and delete quizzes (dynamic question editor)
- View users, change roles, delete users

**Quality**
- Fully responsive (desktop, tablet, mobile with slide-in menu)
- Plain CSS3 with reusable CSS variables and components (no CSS framework)
- Input validation on both frontend and backend, clean error handling
- 18 sample quizzes (all categories and difficulties) are created automatically; new ones are added on restart

## Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | React 18, Vite, React Router, Axios, CSS3   |
| Backend   | Node.js, Express                            |
| Database  | MongoDB with Mongoose                       |
| Auth      | JSON Web Tokens (JWT), bcryptjs             |

## Folder Structure

```
project-quizplus/
├── README.md
├── Quizify_Setup_Guide.pdf        step by step guide (VS Code + database)
├── server/                        BACKEND
│   ├── server.js                  starts the server, connects DB, seeds data
│   ├── app.js                     Express app, routes and middlewares
│   ├── seed.js                    "npm run seed" (reset sample data)
│   ├── .env.example               copy to .env
│   ├── config/                    db.js, constants.js (categories)
│   ├── models/                    User.js, Quiz.js, Result.js
│   ├── controllers/               auth, quiz, result, leaderboard, admin
│   ├── routes/                    API route files
│   ├── middleware/                authMiddleware.js, errorMiddleware.js
│   └── utils/                     generateToken, gradeQuiz, validateQuiz, sample data
└── client/                        FRONTEND
    ├── index.html
    ├── vite.config.js             dev proxy: /api -> http://127.0.0.1:5000
    ├── .env.example
    └── src/
        ├── main.jsx, App.jsx      entry point and routes
        ├── styles/                variables.css, base.css, components.css, layout.css, pages.css
        ├── components/            Button, Card, Input, Modal, QuizCard, Sidebar ...
        ├── layouts/               DashboardLayout.jsx
        ├── context/               AuthContext.jsx, ToastContext.jsx
        ├── services/              api.js (Axios + JWT interceptor)
        ├── utils/                 helpers.js
        └── pages/                 Landing, Login, Register, Dashboard, Quizzes,
                                   QuizPlay, Result, Leaderboard, Profile, admin/*
```

## Quick Start

You need **Node.js 18+** and **MongoDB** (local or MongoDB Atlas).

### 1. Backend

```bash
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev
```

You should see `MongoDB connected` and `Quizify API running ... on http://localhost:5000`.

### 2. Frontend (new terminal)

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173**

### Demo accounts (created automatically)

| Role    | Email               | Password   |
|---------|---------------------|------------|
| Admin   | admin@quizify.com   | Admin@123  |
| Student | aarav@quizify.com   | Demo@123   |

You can also register your own account on the Register page.

To reset the database to the original sample data run `npm run seed` inside `server`
(this deletes all existing data).

## Environment Variables

`server/.env`

| Variable         | Description                                   | Default                              |
|------------------|-----------------------------------------------|--------------------------------------|
| PORT             | API port                                      | 5000                                 |
| MONGO_URI        | MongoDB connection string                     | mongodb://127.0.0.1:27017/quizify    |
| JWT_SECRET       | Secret used to sign tokens                    | (change it!)                         |
| JWT_EXPIRES_IN   | Token lifetime                                | 7d                                   |
| CLIENT_URL       | Allowed frontend origin(s) for CORS           | http://localhost:5173                |
| AUTO_SEED        | Add sample data when the database is empty    | true                                 |
| ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME | Default admin account | admin@quizify.com / Admin@123 |

`client/.env` (optional): `VITE_API_URL=/api`

## API Overview

| Method | Endpoint                          | Access  | Purpose                          |
|--------|-----------------------------------|---------|----------------------------------|
| POST   | /api/auth/register                | Public  | Create account                   |
| POST   | /api/auth/login                   | Public  | Login, returns JWT               |
| GET    | /api/auth/me                      | User    | Current user                     |
| PUT    | /api/auth/me                      | User    | Update name / password           |
| GET    | /api/quizzes                      | User    | List published quizzes           |
| GET    | /api/quizzes/categories           | User    | Categories with quiz counts      |
| GET    | /api/quizzes/:id                  | User    | Quiz questions (no answers)      |
| POST   | /api/quizzes/:id/check            | User    | Instant feedback for a question  |
| POST   | /api/quizzes/:id/submit           | User    | Submit answers, get result id    |
| GET    | /api/results/my                   | User    | Quiz history                     |
| GET    | /api/results/stats                | User    | Dashboard numbers                |
| GET    | /api/results/:id                  | User    | Result with answer review        |
| GET    | /api/leaderboard?quiz=            | User    | Rankings                         |
| GET    | /api/admin/stats                  | Admin   | Admin statistics                 |
| CRUD   | /api/admin/quizzes                | Admin   | Manage quizzes                   |
| PATCH  | /api/admin/quizzes/:id/publish    | Admin   | Publish / hide quiz              |
| GET    | /api/admin/users                  | Admin   | List users                       |
| PATCH  | /api/admin/users/:id/role         | Admin   | Change role                      |
| DELETE | /api/admin/users/:id              | Admin   | Delete user                      |

Correct answers are never sent to the browser while a quiz is being played. The server
checks every answer and calculates the final score itself.

## Troubleshooting

- **MongoDB connection error** - make sure MongoDB is running (or your Atlas string/IP access is correct).
- **Port 5000 already in use** - change `PORT` in `server/.env` and the proxy target in `client/vite.config.js`.
- **"Cannot reach the server"** - the backend is not running; start it with `npm run dev` in `server`.
- More help is in `Quizify_Setup_Guide.pdf`.
