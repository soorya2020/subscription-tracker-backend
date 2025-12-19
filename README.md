# 📦 Subscription Tracker API

A RESTful API for managing user subscriptions, tracking billing cycles, renewal dates, and subscription status.  
Built to help users avoid missed renewals and better manage recurring payments.

---

## 🚀 Features

- User authentication (JWT-based)
- Create, update, and delete subscriptions
- Track renewal dates and billing cycles
- Subscription status management (active, expired, cancelled)
- Automated reminders / workflows (if applicable)
- Secure and scalable API design

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB, Mongoose  
- **Authentication:** JWT  
- **Workflow / Jobs:** Upstash / Cron (if used)  
- **Validation:** Mongoose / Zod / Joi  
- **Environment:** dotenv  

---

## 📁 Project Structure

```text
src/
├── controllers/
├── models/
├── routes/
├── middlewares/
├── utils/
├── config/
└── app.js
````

---

## ⚙️ Installation & Setup

1. Clone the repository

```bash
git clone https://github.com/your-username/subscription-tracker-api.git
cd subscription-tracker-api
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. Start the server

```bash
npm run dev
```

Server will run at:

```
http://localhost:5000
```

---

## 🔐 Authentication

This API uses **JWT-based authentication**.

Include the token in headers:

```http
Authorization: Bearer <your_token>
```

---

## 📌 API Endpoints (Overview)

### Auth Routes

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Subscription Routes

| Method | Endpoint                 | Description            |
| ------ | ------------------------ | ---------------------- |
| POST   | `/api/subscriptions`     | Create a subscription  |
| GET    | `/api/subscriptions`     | Get all subscriptions  |
| GET    | `/api/subscriptions/:id` | Get subscription by ID |
| PUT    | `/api/subscriptions/:id` | Update subscription    |
| DELETE | `/api/subscriptions/:id` | Delete subscription    |

---

## 🧾 Sample Request (Create Subscription)

```http
POST /api/subscriptions
```

```json
{
  "name": "Netflix",
  "price": 499,
  "billingCycle": "monthly",
  "renewalDate": "2025-01-15"
}
```

---

## 🧪 Error Handling

Standard HTTP status codes are used:

* `200` – Success
* `201` – Created
* `400` – Bad Request
* `401` – Unauthorized
* `404` – Not Found
* `500` – Server Error

Error response format:

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🔒 Security

* Passwords are hashed before storage
* Protected routes using JWT middleware
* Environment variables for sensitive data

---

## 📈 Future Enhancements

* Email / push notifications for renewals
* Subscription analytics
* Payment provider integration
* Admin dashboard

---

## 🤝 Contributing

Contributions are welcome.
Feel free to open issues or submit pull requests.

---
