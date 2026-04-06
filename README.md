# 💰 Finance Dashboard Backend

A backend system for managing financial records with role-based access control and dashboard analytics. This project demonstrates API design, authentication, data modeling, and backend architecture.

---

## 🚀 Features

* 🔐 **Authentication (JWT)**
* 👥 **User & Role Management**

  * Admin
  * Analyst
  * Viewer
* 🛡️ **Role-Based Access Control**
* 💰 **Financial Records Management (CRUD)**
* 🔍 **Filtering (type, category)**
* 📊 **Dashboard Summary API**

  * Total Income
  * Total Expense
  * Net Balance
  * Category Breakdown

---

## 🧠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Authentication:** JSON Web Tokens (JWT)

---

## 📁 Project Structure

```
backend/
│
├── models/
├── routes/
├── controllers/
├── middleware/
├── services/
|
│
├── server.js
└── .env
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```
git clone <your-repo-url>
cd finance-backend
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Create `.env` File

```
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=secret123
```

---

### 4. Start MongoDB

Make sure MongoDB is running locally.

---

### 5. Run Server

```
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

## 🔐 Authentication

Login to get JWT token:

### POST `/api/auth/login`

```
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Use token in headers:

```
Authorization: <your_token>
```

---

## 📌 API Endpoints

### 🔹 Auth

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

---

### 🔹 Users (Admin Only)

* `GET /api/users` → Get all users
* `PUT /api/users/:id` → Update role/status
* `DELETE /api/users/:id` → Delete user

---

### 🔹 Records

* `POST /api/records` → Create record (**Admin only**)
* `GET /api/records` → Get all records (**Analyst/Admin**)
* `DELETE /api/records/:id` → Delete record (**Admin only**)

---

### 🔹 Filtering

* `GET /api/records?type=income`
* `GET /api/records?category=food`

---

### 🔹 Dashboard Summary (🔥 Main Feature)

* `GET /api/records/summary`

#### Example Response:

```
{
  "totalIncome": 8000,
  "totalExpense": 2000,
  "netBalance": 6000,
  "categoryBreakdown": {
    "salary": 5000,
    "food": 2000,
    "freelance": 3000
  }
}
```

---

## 🛡️ Role-Based Access Control

| Role    | Permissions                |
| ------- | -------------------------- |
| Admin   | Full access (CRUD + users) |
| Analyst | View records + summary     |
| Viewer  | Limited / view only        |

---

## ⚠️ Error Handling

* `401 Unauthorized` → Missing/invalid token
* `403 Forbidden` → Access denied
* `400 Bad Request` → Invalid input

---

## 📊 Sample Data

```
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "note": "monthly salary"
}
```

---

## 🧪 Testing

Use Postman to test APIs:

1. Register user
2. Login → get token
3. Add token in headers
4. Test all endpoints

---

## 💡 Assumptions

* Single currency system
* Local MongoDB instance used
* JWT used for authentication
* No frontend included

---

## 🚀 Future Improvements

* Pagination for records
* Input validation (Joi)
* API documentation (Swagger)
* Unit & integration tests
* Deployment (Render / Railway)

---

## 👨‍💻 Author

**Tarun Prajapat**

---

## 📌 Conclusion

This project demonstrates backend fundamentals including authentication, role-based access control, data processing, and API design for a finance dashboard system.
