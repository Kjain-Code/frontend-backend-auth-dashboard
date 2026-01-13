# Frontend Developer Assignment – Auth Dashboard

This project is a full-stack web application built as part of a Frontend Developer Intern assignment.  
It demonstrates authentication, protected routes, dashboard functionality, and frontend-backend integration.

---

##  Tech Stack

### Frontend
- React.js (Vite)
- Custom CSS (Flexbox-based responsive layout)
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcrypt for password hashing

---

##  Features

### Authentication
- User Registration
- User Login
- JWT-based Authentication
- Protected Dashboard Route
- Logout functionality

### Dashboard
- Create tasks
- View tasks
- Delete tasks
- Protected access (login required)

### Security
- Password hashing using bcrypt
- JWT token validation middleware
- Secure API routes

---

##  Project Structure

Task/
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── api/
│ │ └── auth.css
│ └── package.json
│
├── backend/
│ ├── routes/
│ ├── models/
│ ├── middleware/
│ ├── server.js
│ └── package.json


---

##  API Endpoints

### Auth
- `POST /api/auth/register` – Register user
- `POST /api/auth/login` – Login user

### Tasks
- `GET /api/tasks` – Fetch user tasks
- `POST /api/tasks` – Create new task
- `DELETE /api/tasks/:id` – Delete task

---

##  How to Run Locally

### Backend
```bash
cd backend
npm install
node server.js

### Frontend 

cd frontend
npm install
npm run dev

