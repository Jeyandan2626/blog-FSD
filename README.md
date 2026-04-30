# Modern Blog - MERN Stack Application

A full-featured blog platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring user authentication, blog post management, comments, likes, and more.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Express.js](https://img.shields.io/badge/Backend-Express.js-lightgrey)
![React](https://img.shields.io/badge/Frontend-React-blue)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-green)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Authentication
- ✅ User registration with email and password
- ✅ Secure login system
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes

### Blog Features
- ✅ Create, read, update, and delete blog posts
- ✅ Rich text content support
- ✅ Cover image support (URL-based)
- ✅ Categories and tags
- ✅ Author information display
- ✅ Post creation and update timestamps

### Interactive Features
- ✅ Like/Unlike posts
- ✅ Comment system
- ✅ Delete comments (author only)
- ✅ Search functionality
- ✅ Category filtering
- ✅ Pagination

### User Profile
- ✅ View and edit user profile
- ✅ User bio
- ✅ View user's posts
- ✅ Member since date

### UI/UX
- ✅ Responsive design (mobile and desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling
- ✅ 404 page

## 🛠 Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Icons
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt.js** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Blog-App-MERN/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   └── postController.js  # Post management logic
│   ├── middleware/
│   │   └── auth.js            # JWT verification middleware
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Post.js            # Post schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   └── postRoutes.js      # Post endpoints
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── BlogCard.jsx
│   │   │   ├── BlogEditor.jsx
│   │   │   ├── CommentSection.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Loading.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── EditPost.jsx
│   │   │   ├── PostDetail.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── postService.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas account)
- npm or yarn

### Clone Repository
```bash
git clone https://github.com/yourusername/blog-mern-app.git
cd blog-mern-app
```

### Backend Setup
```bash
cd backend
npm install
```

### Frontend Setup
```bash
cd frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the backend directory:
```bash
cd backend
cp .env.example .env
```

2. Edit `.env` with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
```

### Frontend Configuration

1. Create a `.env` file in the frontend directory:
```bash
cd frontend
cp .env.example .env
```

2. Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB locally
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/blog-app`

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## 🏃‍♂️ Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend Development Server
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

### Run Both Concurrently
You can use a tool like `concurrently` to run both servers:

```bash
# Install concurrently globally
npm install -g concurrently

# From root directory
concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API endpoints.

### Quick Reference

#### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get profile (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

#### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (Protected)
- `PUT /api/posts/:id` - Update post (Protected)
- `DELETE /api/posts/:id` - Delete post (Protected)
- `PUT /api/posts/:id/like` - Like/Unlike post (Protected)
- `POST /api/posts/:id/comments` - Add comment (Protected)
- `DELETE /api/posts/:id/comments/:commentId` - Delete comment (Protected)

## 📸 Screenshots

*(Add screenshots of your application here)*

## 🌐 Deployment

### Backend Deployment (Render/Railway/Heroku)

1. Create account on deployment platform
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Create account on Vercel/Netlify
2. Import repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variables
6. Deploy

### Environment Variables for Production

**Backend:**
- `NODE_ENV=production`
- `MONGODB_URI=your_production_mongodb_uri`
- `JWT_SECRET=your_production_secret`
- `PORT=5000`

**Frontend:**
- `VITE_API_URL=your_production_api_url`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- MongoDB documentation
- Express.js documentation
- React documentation
- Tailwind CSS documentation
- Stack Overflow community

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

---

**Happy Coding! 🚀**
