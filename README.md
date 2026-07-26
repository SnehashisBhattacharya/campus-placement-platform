# 🚀 CS CAMPUS — Gamified Learning Platform

<div align="center">
  <h3>Level Up. Get Placed.</h3>
  <p>A production-grade gamified learning platform inspired by Duolingo, Discord, Linear & GitHub</p>
</div>

---

## ⚡ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 14, React, TypeScript, Tailwind CSS, Framer Motion, Zustand, React Query |
| **Backend** | Django 5, Django REST Framework, PostgreSQL, Redis, Celery |
| **Auth** | Firebase Authentication, JWT (SimpleJWT) |
| **DevOps** | Docker, Docker Compose, NGINX, Gunicorn |

## 📁 Project Structure

```
cs-campus/
├── frontend/          # Next.js App Router
│   ├── src/app/       # Pages (dashboard, courses, quests, etc.)
│   ├── src/components/ # Reusable UI components
│   ├── src/hooks/     # Custom React hooks
│   ├── src/services/  # API service layer
│   ├── src/store/     # Zustand state management
│   ├── src/lib/       # Utilities, Firebase config
│   ├── src/types/     # TypeScript definitions
│   └── src/styles/    # Global CSS with design tokens
├── backend/           # Django REST API
│   ├── config/        # Settings, URLs, WSGI, Celery
│   └── apps/          # Modular Django apps
│       ├── users/     # Custom user model, Firebase auth
│       ├── xp_system/ # XP transactions
│       ├── courses/   # Courses, modules, enrollments
│       ├── quests/    # Daily/weekly quests
│       ├── leaderboard/ # Global rankings
│       ├── roadmap/   # Learning paths
│       ├── projects/  # Portfolio projects
│       ├── achievements/ # Badges & achievements
│       └── activity/  # Activity feed
├── docker/            # Dockerfiles, NGINX config
├── docker-compose.yml # Full stack orchestration
└── .env               # Environment variables
```

## 🚀 Quick Start

### Frontend (Development)
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:3000
```

### Backend (Development)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
# API at http://localhost:8000
```

### Docker (Full Stack)
```bash
docker-compose up --build
# App at http://localhost (NGINX)
# API at http://localhost/api/
# Admin at http://localhost/admin/
```

## 🎮 Features

- **XP & Leveling System** — Earn XP from quests, courses, and projects
- **Daily Streak Tracker** — Maintain streaks for bonus XP
- **Leaderboard** — Compete globally with animated rankings
- **Learning Roadmaps** — Structured skill trees with unlockable nodes
- **AI Chat Mentor** — Get personalized learning advice
- **Quest System** — Daily/weekly challenges with rewards
- **Achievement Badges** — Unlock badges for milestones
- **Project Portfolio** — Build and showcase projects

## 📡 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/auth/firebase-verify/` | POST | Verify Firebase token |
| `/api/v1/auth/me/` | GET/PATCH | User profile |
| `/api/v1/courses/` | GET | List courses |
| `/api/v1/quests/` | GET | List quests |
| `/api/v1/leaderboard/` | GET | Global rankings |
| `/api/v1/roadmaps/` | GET | Learning paths |
| `/api/v1/projects/` | GET | Projects list |
| `/api/v1/achievements/` | GET | Achievements |
| `/api/v1/activity/` | GET | Activity feed |
| `/api/docs/` | GET | Swagger API docs |

## 🎨 Design System

- **Theme**: Futuristic dark with neon blue/purple accents
- **Cards**: Glassmorphism with backdrop blur
- **Animations**: Framer Motion throughout
- **Typography**: Inter + Space Grotesk + JetBrains Mono

---

Built with ❤️ by Snehasish
