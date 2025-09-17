# 📊 Quant Portal (MERN Stack)

A full-stack **MERN** implementation of the Quant Portal trainee assignment.  
This project provides a **Strategies** module with **CRUD**, **server-side pagination**, and **status filtering**.

---

## 🚀 Tech Stack

- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Frontend:** React.js, Material-UI (MUI), React Hook Form
- **Testing:** Jest, Supertest, React Testing Library
- **Dev Tools:** Nodemon, Concurrently, Docker (optional)

---

## ⚙️ Local Setup & Run

### 1️⃣ Clone & Install
```bash
git clone <your-repo-url>
cd quant-portal
npm install
```

### 2️⃣ Environment Variables
Create a .env file inside backend/:
```
MONGO_URI=mongodb://localhost:27017/quant_portal
PORT=5000
```
Optional .env in frontend/ (only if not using CRA proxy):
```
REACT_APP_API_URL=http://localhost:5000
```

### 3️⃣ Start Development (Backend + Frontend Together)

From the root folder:
```
npm run dev
```

This will run:

Backend: http://localhost:5000

Frontend: http://localhost:3000

### 4️⃣ Seed Database (Optional)
```
npm run seed
```
Populates MongoDB with 10 sample strategies for testing.


## 🛠 Features

### ✅ Strategies Module

DataGrid with server-side pagination (page size = 10)

Status filter (Active, Paused, Disabled)

Create/Edit strategy (dialog form with validation)

Delete strategy (confirmation popup)

Snackbar notifications after actions

### ✅ Backend

RESTful CRUD APIs using Express

Mongoose model with timestamps

Pagination & filtering support

Jest + Supertest tests (create, filter)

### ✅ Frontend

React + MUI DataGrid

React Hook Form validation

Unit test verifying strategy fetch

## 🌐 API Endpoints

| Method | Endpoint                        | Description              |
| ------ | ------------------------------- | ------------------------ |
| GET    | `/api/strategies?page=1`        | Get paginated strategies |
| GET    | `/api/strategies?status=Active` | Filter by status         |
| POST   | `/api/strategies`               | Create a strategy        |
| PUT    | `/api/strategies/:id`           | Update a strategy        |
| DELETE | `/api/strategies/:id`           | Delete a strategy        |


Sample Request (POST):
```
{
  "name": "Mean Reversion",
  "description": "Buys when price drops below average and sells when above.",
  "status": "Active"
}
```

## 🧪 Running Tests
Backend Tests
```
npm run test:backend
```

Frontend Tests
```
npm run test:frontend
```

## 🌍 Live Deployment

Frontend: https://your-frontend-link.com

Backend API: https://your-backend-link.com/api/strategies

GitHub Repo: https://github.com/yourusername/quant-portal

## ⏱ Time Taken

Approx. 6–8 hours (development + debugging + documentation)

## 👨‍💻 Git Workflow

Branch: feature/strategies-module

Commits: atomic and descriptive (e.g. feat: add CRUD routes, test: add filter test)

Pull Request: merged into main after testing

## 📚 Future Improvements

✅ Auth + JWT for strategy management

✅ Search by name

✅ Unit tests for frontend forms & dialogs

✅ CI/CD with GitHub Actions



---
