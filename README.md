# 🎓 Scholarship Provider Portal (Backend)

A scalable backend service for a Scholarship Provider Portal that helps students discover scholarship opportunities through a secure and organized platform. The backend is built using **Node.js**, **Express.js**, and **MongoDB**, following the **MVC Architecture** and **RESTful API** principles.

> **Project Status:** 🚧 Backend (Phase 1) Completed | Frontend & Automation Pipeline In Progress

---

# 📌 Overview

The Scholarship Provider Portal is designed to simplify the process of discovering and managing scholarship opportunities.

It provides secure REST APIs for user authentication and scholarship management while maintaining a modular and scalable architecture. The project is being developed with future integration of a React frontend and an automated scholarship collection pipeline.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Secure Password Handling

---

## 🎓 Scholarship Management

- Create Scholarship
- Read Scholarship Details
- Update Scholarship Information
- Delete Scholarship
- RESTful CRUD Operations

---

## ⚙️ Backend Features

- MVC Architecture
- Modular Routing
- Middleware-Based Request Handling
- Error Handling Middleware
- MongoDB Database Integration
- Environment Variable Configuration

---

# 🛠️ Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- MongoDB Atlas

### Authentication

- JSON Web Token (JWT)

### Developer Tools

- Git
- GitHub
- VS Code
- Postman

---

# 🚀 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth/register` | Register User |
| POST | `/auth/login` | Login User |

---

## Scholarships

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/scholarships` | Get All Scholarships |
| GET | `/scholarships/:id` | Get Scholarship by ID |
| POST | `/scholarships` | Create Scholarship |
| PUT | `/scholarships/:id` | Update Scholarship |
| DELETE | `/scholarships/:id` | Delete Scholarship |

---

## Configure Environment Variables

Create a `.env` file in the root directory.

Example:

```env
PORT=5000

MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING

ACCESS_TOKEN_SECRET=YOUR_ACCESS_SECRET

REFRESH_TOKEN_SECRET=YOUR_REFRESH_SECRET
```

# 📈 Development Progress

## ✅ Phase 1 (Completed)

- Express Server Setup
- MongoDB Atlas Integration
- MVC Architecture
- JWT Authentication
- Scholarship CRUD APIs
- Protected Routes
- Middleware Integration

---

## 🚧 Phase 2 (In Progress)

- React.js Frontend
- Tailwind CSS UI
- Dashboard
- Scholarship Search & Filtering

---

## 🔜 Planned Features

- Automated Scholarship Collection Pipeline
- Scheduled Background Jobs
- Scholarship Source Validation
- Email Notifications
- Bookmark Scholarships
- Admin Dashboard
- Advanced Search & Filtering

---

# 🎯 Learning Outcomes

This project helped strengthen my understanding of:

- Backend Development with Node.js
- Express.js
- REST API Development
- MongoDB Database Design
- JWT Authentication
- MVC Architecture
- Middleware
- Clean Code Practices
- Scalable Backend Development

---

# 👨‍💻 Author

**Sparsh Sachdeva**

**LinkedIn:**  
https://www.linkedin.com/in/sparsh-sachdeva

**GitHub:**  
https://github.com/sparsh-sachdeva

---
