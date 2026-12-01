# Vishnu Kumar L S — Full-Stack Developer Portfolio

A modern, dark-themed, database-driven personal portfolio website built with **React.js**, **Tailwind CSS**, **Framer Motion**, **Node.js**, **Express.js**, and **MySQL**, complete with a secure **Admin Dashboard** for dynamic content management.

## Tech Stack

- **Frontend:** React 18 (Vite), Tailwind CSS, Framer Motion, Lucide React, React Router
- **Backend:** Node.js, Express.js, JWT Authentication, bcryptjs, express-validator, Helmet, CORS
- **Database:** MySQL 8.0+ (`mysql2/promise`)
- **Deployment:** Vercel (Frontend), Render (Backend), Cloud MySQL (Aiven / TiDB Cloud / Railway / Azure)

## Project Structure

```text
personalportfolio/
├── backend/
│   ├── config/db.js              # MySQL connection pool (local & SSL cloud support)
│   ├── controllers/              # Auth, About, Contact, and reusable CRUD factory
│   ├── database/
│   │   ├── schema.sql            # MySQL schema
│   │   └── seed.js               # Idempotent schema + initial data + admin seeder
│   ├── middleware/               # JWT auth, validation, and error handling
│   ├── routes/                   # REST API route definitions
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/client.js         # Fetch wrapper with JWT header injection
│   │   ├── components/           # Reusable portfolio & admin UI components
│   │   ├── pages/                # Home, AdminLogin, AdminDashboard
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── vercel.json               # SPA rewrite rules for Vercel
│   └── package.json
├── render.yaml                   # Render blueprint for backend deployment
└── README.md
```

---

## Local Setup & Installation

### 1. Prerequisites
- Node.js `>= 18.0.0`
- MySQL `8.0+` running locally (or a cloud MySQL instance)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your MySQL credentials, a strong `JWT_SECRET`, and initial admin credentials (`ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).

Create the database tables and seed initial portfolio data:
```bash
npm run seed
```

Start the backend API server:
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Ensure `VITE_API_BASE_URL=http://localhost:5000` (or leave empty to use the Vite dev proxy).

Start the frontend dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser. Visit `http://localhost:5173/admin` to log into the Admin Dashboard.

---

## Deployment Guide

### 1. Cloud MySQL
Provision a managed MySQL database (e.g., **Aiven**, **TiDB Cloud**, **Railway**, or **Azure Database for MySQL**).
Run `backend/database/schema.sql` against your cloud database, or set your cloud `DB_*` variables in `backend/.env` with `DB_SSL=true` and run `npm run seed` once from your machine.

### 2. Backend on Render
1. Push this repository to GitHub.
2. In Render, create a **New Web Service** (or use `render.yaml` Blueprint).
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Set Environment Variables in Render:
   - `NODE_ENV=production`
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `DB_SSL=true`
   - `JWT_SECRET` (random 32+ char secret)
   - `CORS_ORIGIN=https://your-vercel-domain.vercel.app`

### 3. Frontend on Vercel
1. In Vercel, import the repository and set **Root Directory** to `frontend`.
2. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
3. Add Environment Variable:
   - `VITE_API_BASE_URL=https://your-render-service.onrender.com`
4. Deploy. `frontend/vercel.json` handles client-side routing for `/admin` and `/admin/dashboard`.

---

## REST API Documentation

### Public Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server & MySQL connectivity check |
| `GET` | `/api/portfolio` | Aggregated portfolio payload (about, skills, projects, certifications, achievements, education) |
| `GET` | `/api/about` | Fetch About Me & social links |
| `GET` | `/api/skills` | List all skills |
| `GET` | `/api/projects` | List all projects |
| `GET` | `/api/certifications` | List all certifications |
| `GET` | `/api/achievements` | List all achievements |
| `GET` | `/api/education` | List all education timeline entries |
| `POST` | `/api/contact` | Submit a contact message (`name`, `email`, `subject`, `message`) |

### Authentication Endpoints
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | Authenticate admin (`identifier`, `password`) and receive JWT |
| `GET` | `/api/auth/me` | Bearer JWT | Verify current admin session |
| `PUT` | `/api/auth/password` | Bearer JWT | Change admin password (`currentPassword`, `newPassword`) |

### Protected Admin Endpoints (`Authorization: Bearer <token>`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `PUT` | `/api/about` | Update About Me, Hero text, and social links |
| `POST` / `PUT` / `DELETE` | `/api/projects` (`/:id`) | Create, update, or delete projects |
| `POST` / `PUT` / `DELETE` | `/api/skills` (`/:id`) | Create, update, or delete skills |
| `POST` / `PUT` / `DELETE` | `/api/certifications` (`/:id`) | Create, update, or delete certifications |
| `POST` / `PUT` / `DELETE` | `/api/achievements` (`/:id`) | Create, update, or delete achievements |
| `POST` / `PUT` / `DELETE` | `/api/education` (`/:id`) | Create, update, or delete education entries |
| `GET` | `/api/contact` | List all contact submissions |
| `PATCH` | `/api/contact/:id/read` | Mark message read/unread |
| `DELETE` | `/api/contact/:id` | Delete a contact message |
