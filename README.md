# 🍚 RiceRush – Food Ordering System (Backend)

RiceRush Backend is a RESTful API developed for the RiceRush food ordering web application. It handles authentication, food management, customer orders, contact messages, and database operations.

## 🚀 Live API

**Backend URL:** https://ricerushback.vercel.app

## ✨ Features

- RESTful API development using Express.js.
- MongoDB database integration with Mongoose.
- User authentication and authorization.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Food management (Create, Read, Update, Delete).
- Food availability management.
- Image uploads using Multer and Cloudinary.
- Customer order management.
- Contact message management.
- Protected API routes.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Cloudinary
- Axios (Frontend API integration)

## 📂 Project Structure

```text
backend/
│
├── config/
│   └── cloudinary.js
│
├── controllers/
│   ├── foodController.js
│   └── ...
│
├── middleware/
│   ├── uploadFoodImage.js
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│
├── routes/
│   ├── foodRoute.js
│   ├── orderRoute.js
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── contactRoute.js
│
├── scripts/
│   └── createAdmin.js
│
├── server.js
└── package.json
```



## ☁️ Image Storage

Cloudinary is used to store uploaded food images. Multer handles incoming image files, and Cloudinary returns secure image URLs that are stored in MongoDB.

## 🗄️ Database

MongoDB is used as the primary database, with Mongoose providing database models and data management.

## 🌐 Deployment

The backend API is deployed using Vercel.

**Production URL:** https://ricerushback.vercel.app

## 🔗 Frontend Repository

[ RiceRush Frontend Repository](https://github.com/kavishka-dishan/rice_rush_front)

## 👨‍💻 Developer

**Kavishka Dishan**

GitHub: [kavishka-dishan](https://github.com/kavishka-dishan)

---

*RiceRush – Fresh Food, Easy Ordering! 🍚*
