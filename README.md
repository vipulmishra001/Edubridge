# HopeBridge NGO — Student Management System

A modern, full-stack NGO Student Management System built with React, Node.js, Express, MongoDB, and JWT authentication. Manage student records, view analytics, and operate from a professional admin dashboard.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-Express-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8)

## Features

- **Landing Page** — Professional NGO homepage with Hero, About, Services, and Contact sections
- **JWT Authentication** — Secure admin login with protected routes
- **Admin Dashboard** — Statistics cards, charts (bar, pie, line), and recently added students
- **Student CRUD** — Add, edit, delete, view, and search students
- **Modern UI** — Blue & white theme, sidebar navigation, Framer Motion animations, toast notifications
- **Form Validation** — Client and server-side validation with error handling
- **Responsive Design** — Works on desktop, tablet, and mobile

## Project Structure

```
SIP website/
├── client/                 # React frontend (Vite)
│   ├── public/
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # Auth context
│       ├── pages/          # Page components
│       ├── services/       # API service layer
│       └── utils/          # Validators
├── server/                 # Express backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers (MVC)
│   ├── middleware/         # Auth & error middleware
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   └── utils/              # Helpers & seed script
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local install or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm or yarn

## Installation Guide

### 1. Clone or navigate to the project

```bash
cd "SIP website"
```

### 2. Set up the backend

```bash
cd server
npm install
```

Copy the environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo_student_management
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@ngo.org
ADMIN_PASSWORD=admin123
```

Seed the default admin user:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`

### 3. Set up the frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:3000`

### 4. Access the application

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | NGO Landing Page |
| `http://localhost:3000/login` | Admin Login |
| `http://localhost:3000/dashboard` | Admin Dashboard (protected) |

**Default Admin Credentials:**
- Email: `admin@ngo.org`
- Password: `admin123`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/login` | Admin login | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Students

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/students` | Get all students (supports `?search=`) | Yes |
| GET | `/api/students/stats` | Dashboard statistics | Yes |
| GET | `/api/students/:id` | Get student by ID | Yes |
| POST | `/api/students` | Create student | Yes |
| PUT | `/api/students/:id` | Update student | Yes |
| DELETE | `/api/students/:id` | Delete student | Yes |

## Database Collections

### Users
```js
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "admin",
  timestamps
}
```

### Students
```js
{
  fullName: String,
  age: Number,
  gender: "Male" | "Female" | "Other",
  class: String,
  schoolName: String,
  parentName: String,
  parentContact: String,
  address: String,
  timestamps
}
```

## Production Build

### Frontend
```bash
cd client
npm run build
```
Serve the `client/dist` folder with any static file server.

### Backend
```bash
cd server
npm start
```

Set `NODE_ENV=production` and use a strong `JWT_SECRET` in production.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Validation | express-validator |

## License

MIT License — free to use for educational and NGO purposes.
