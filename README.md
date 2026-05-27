# 🎓 AuraLearn — Online Learning & Course Recommendation Platform

A modern Full Stack MERN-based EdTech platform that allows learners to explore courses, receive personalized recommendations, enroll in learning programs, and track their progress in real-time.

AuraLearn demonstrates industry-level Full Stack Development concepts including authentication, REST APIs, MongoDB schema design, recommendation systems, modular frontend architecture, and responsive UI engineering.

---

# 🚀 Live Project Overview

AuraLearn is designed to simulate a real-world EdTech platform similar to Udemy, Coursera, or LinkedIn Learning.

The platform helps learners:
- Discover relevant courses
- Get personalized recommendations
- Track learning progress
- Build skill-based learning paths

---

# 📌 Problem Statement

Most learners face these issues:

- Too many irrelevant courses
- No personalized learning path
- Difficulty tracking progress
- Lack of structured dashboards
- Poor engagement in learning systems

AuraLearn solves this using:
- Personalized recommendation logic
- Progress tracking system
- Skill and interest-based filtering
- Interactive learner dashboard

---

# ✨ Key Features

## 🔐 Authentication System
- User Registration
- User Login
- JWT-based Authentication
- Protected Routes
- Password Hashing using bcryptjs

---

## 📚 Course Management
- Browse All Courses
- Course Details Page
- Course Categories
- Course Tags & Skills
- Search & Filter Functionality

---

## 🤖 Recommendation Engine
- Interest-based recommendations
- Skill-based recommendations
- Category matching
- Tag matching
- Excludes already enrolled courses

---

## 🧠 Learner Dashboard
- Personalized Dashboard
- Recommended Courses Section
- Enrolled Courses Section
- Learning Progress Visualization

---

## 📈 Progress Tracking
- Track lesson completion
- Percentage-based progress
- Real-time updates

---

## 🎨 Modern UI/UX
- Responsive Design
- Glassmorphism Interface
- Mobile-Friendly Layout
- Smooth Navigation
- Clean Component Architecture

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS / Custom CSS
- Lucide React Icons

---

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

## Database
- MongoDB Atlas

---

# 🏗️ System Architecture

```text
React Frontend
       │
       ▼
Axios API Requests
       │
       ▼
Node.js + Express Backend
       │
 ┌───────────────┐
 │ Authentication│
 │ Courses API   │
 │ Enrollments   │
 │ Recommendations│
 └───────────────┘
       │
       ▼
MongoDB Database
```

---

# 📂 Project Structure

```text
Online-Learning-Course-Recommendation-Platform/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── README.md
├── .gitignore
└── docs/
```

---

# 🧩 Database Collections

## User Collection

```js
{
  name,
  email,
  password,
  interests: [],
  skills: []
}
```

---

## Course Collection

```js
{
  title,
  description,
  category,
  tags: [],
  lessons: []
}
```

---

## Enrollment Collection

```js
{
  userId,
  courseId,
  enrolledAt
}
```

---

## Progress Collection

```js
{
  userId,
  courseId,
  completedLessons: [],
  progressPercentage
}
```

---

# 🔌 API Endpoints

# Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/auth/me | Get User Profile |

---

# Course APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses | Get All Courses |
| GET | /api/courses/:id | Get Single Course |

---

# Enrollment APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/enrollments | Enroll in Course |
| GET | /api/enrollments/my | Get My Courses |

---

# Recommendation APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/recommendations | Get Personalized Recommendations |

---

# 🧠 Recommendation System Logic

The recommendation engine works using:

## 1. Interest Matching
Matches:
- AI
- Web Development
- Cybersecurity
- Data Science

against course categories.

---

## 2. Skill Matching
Matches:
- React
- Node.js
- Python
- AWS

against course tags.

---

## 3. Enrollment Filtering
Already enrolled courses are automatically removed from recommendations.

---

## 4. Scoring Logic

```text
Category Match = +5 points
Skill Match = +3 points
Interest Match = +2 points
```

Courses with highest score appear first.

---

# ⚙️ Installation Guide

# 1️⃣ Clone Repository

```bash
git clone YOUR_REPOSITORY_LINK
```

---

# 2️⃣ Backend Setup

```bash
cd server
npm install
```

---

# 3️⃣ Create Environment Variables

Create `.env` file inside server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=your_secret_key
```

---

# 4️⃣ Start Backend Server

```bash
npm run dev
```

Backend Runs On:

```text
http://localhost:5000
```

---

# 5️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend Runs On:

```text
http://localhost:5173
```

---

# 🧪 Sample Test User

```text
Email: student@test.com
Password: 123456
```

---

# 📊 Sample Features Demonstration

## Learner Workflow

```text
Register
   ↓
Login
   ↓
Select Interests & Skills
   ↓
Browse Courses
   ↓
Receive Recommendations
   ↓
Enroll in Course
   ↓
Track Progress
```

---

# 📸 Screenshots To Include

Add screenshots inside:

```text
/docs/screenshots/
```

Recommended screenshots:
- Register Page
- Login Page
- Dashboard
- Recommended Courses
- Course Details
- Enrolled Courses
- Progress Tracking
- MongoDB Collections
- API Testing (Postman)
- GitHub Repository

---

# 🔒 Security Features

- Password Hashing using bcryptjs
- JWT Authentication
- Protected APIs
- Environment Variables
- Secure Middleware Validation

---

# 🧠 Learning Outcomes

This project demonstrates:

✅ MERN Stack Development  
✅ REST API Development  
✅ MongoDB Schema Design  
✅ Authentication & Authorization  
✅ Recommendation System Logic  
✅ Full Stack Integration  
✅ Frontend Routing  
✅ API Integration  
✅ State Management  
✅ Real-World Project Architecture

---

# 🚀 Future Improvements

Potential advanced upgrades:

- AI-powered recommendations
- Payment gateway integration
- Video streaming support
- Admin dashboard
- Instructor panel
- Course reviews & ratings
- Certificate generation
- Docker deployment
- Cloud hosting

---

# 🧑‍💻 Author

## Sarthak Dhumal

Full Stack MERN Developer | EdTech Project Builder

---

# 📌 GitHub Repository Tags

```text
mern
react
nodejs
mongodb
express
jwt
recommendation-system
edtech
fullstack
software-engineering
```

---

# ⭐ Final Notes

This project was built to demonstrate:
- Real-world MERN stack development
- Recommendation engine implementation
- Scalable backend architecture
- Professional frontend engineering
- GitHub portfolio proof

If you found this project useful, consider giving it a ⭐ on GitHub.