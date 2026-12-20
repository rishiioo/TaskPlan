# Mini Social Post App

A full-stack social media application built with React (Vite) frontend and Node.js/Express backend.

## 🚀 Features

### Frontend
- **Modern Design**: Custom dark theme inspired by TaskPlanet Social page
- **Responsive UI**: Mobile-first design with smooth transitions and hover effects
- **Authentication**: JWT-based login/signup with protected routes
- **Interactive Feed**: Create posts, like/unlike with optimistic UI, comment system
- **Filtering**: Sort posts by latest, most liked, or most commented
- **Pagination**: Infinite scroll with IntersectionObserver
- **Floating Action Button**: Quick access to post creation
- **Notifications**: Snackbar feedback for all actions

### Backend
- **REST API**: RESTful endpoints for authentication and posts
- **Database**: MongoDB with Mongoose ORM
- **Security**: Bcrypt password hashing, JWT authentication (7-day expiry)
- **Error Handling**: Centralized error middleware with stack traces in development
- **CORS**: Configured for frontend communication

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- Bcryptjs for password hashing
- Dotenv for environment variables
- Cors for CORS management
- Nodemon for development

### Frontend
- React 18 + Vite
- Material-UI (MUI) for components and theming
- React Router DOM for routing
- Axios for API calls
- Emotion for styled components
- MUI Icons for icons

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                  # Database connection
├── controllers/
│   ├── authController.js       # Authentication logic
│   └── postController.js       # Post management logic
├── middleware/
│   ├── auth.js                 # JWT verification middleware
│   └── errorHandler.js         # Global error handling
├── models/
│   ├── User.js                 # User model
│   └── Post.js                 # Post model with validation
├── routes/
│   ├── authRoutes.js           # Authentication routes
│   └── postRoutes.js           # Post routes
├── utils/
│   └── errorResponse.js        # Error response utility
├── .env.example                # Environment variables
├── server.js                   # Main entry point
├── package.json
└── .gitignore

frontend/
├── src/
│   ├── components/
│   │   ├── CreatePost.jsx       # Post creation form
│   │   ├── PostCard.jsx         # Individual post display
│   │   ├── CommentSection.jsx   # Comments UI
│   │   ├── Navbar.jsx           # Navigation bar
│   │   ├── ProtectedRoute.jsx   # Route protection
│   │   └── utils/               # Shared utilities
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication state
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Feed.jsx             # Main feed page
│   │   └── TestAuth.jsx         # Testing component
│   ├── theme/
│   │   └── theme.js             # Custom MUI theme
│   ├── api/
│   │   └── axios.js            # Configured axios instance
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
└── .gitignore
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- MongoDB (local or Atlas with IP whitelisting)

### Backend Setup
```bash
cd backend
npm install
# Copy .env.example to .env and configure:
cp .env.example .env
# The .env now uses local MongoDB by default:
# MONGO_URI=mongodb://localhost:27017/socialpost
npm start  # Production mode
# or npm run dev  # Development mode (nodemon)
# Backend runs on port 5000
```

### Frontend Setup
```bash
cd frontend
npm install
# Copy .env.example to .env and set VITE_API_URL
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (default)
npm run dev  # Development server (Vite, port 5173)
# Frontend runs on port 5173
```

### Build Production
```bash
# Frontend production build
cd frontend
npm run build  # Creates dist/ folder

# Backend production mode
cd backend
npm start
```

## 🔧 Environment Variables

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/socialpost

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Client URL for CORS
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```env
# API URL
VITE_API_URL=http://localhost:5000/api
```

## 🌐 Live Deployment

*Replace with your actual deployment URLs when deployed:*

- **Backend**: `https://your-backend-url.com/api`
- **Frontend**: `https://your-frontend-url.com`

## 📝 License

This project is open source. Feel free to contribute!

---

*Built with ❤️ using React, Node.js, and MongoDB*
