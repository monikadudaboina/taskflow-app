# TaskFlow — Full-Stack Task Management App

A full-stack task management application built for the Monika's assignment.

## Features
- **User Authentication** — Register/Login with JWT tokens & bcrypt password hashing
- **CRUD Tasks** — Create, Read, Update, Delete tasks
- **Real-time Updates** — WebSocket server broadcasts task changes live
- **Kanban Board** — Drag tasks across To Do / In Progress / Completed columns
- **List View** — Table view with sorting and filtering
- **Filters** — Filter by status, priority, and search by title
- **Responsive** — Works on mobile, tablet, and desktop

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT + bcryptjs |
| Real-time | WebSockets (ws library) |
| Deploy | Vercel / Render / Railway |

## Project Structure
```
taskflow/
├── models/
│   ├── User.js          # User schema with password hashing
│   └── Task.js          # Task schema
├── routes/
│   ├── auth.js          # Register, Login, Get Profile
│   └── tasks.js         # CRUD task endpoints
├── middleware/
│   └── auth.js          # JWT protect middleware
├── public/
│   └── index.html       # Full SPA frontend
├── server.js            # Express + WebSocket server
├── package.json
└── .env.example
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login & get token |
| GET | /api/auth/me | Get current user |

### Tasks (all protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks (supports ?status, ?priority, ?search) |
| POST | /api/tasks | Create task |
| GET | /api/tasks/:id | Get single task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Setup & Run

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/monikadudaboina/taskflow-app.git
cd taskflow-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB URI and a secret key

# 4. Start MongoDB locally (skip if using Atlas)
mongod

# 5. Run the app
npm run dev       # development (with nodemon)
npm start         # production
```

Open **http://localhost:5000** in your browser.

## Deploy to Render (Free)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set environment variables:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = any long random string
5. Build command: `npm install`
6. Start command: `node server.js`

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=change_this_to_something_long_and_random
JWT_EXPIRE=7d
```

---
Built by **D. Satya Sai Naga Monika** · SITE Tadepalligudem · CSE '28
