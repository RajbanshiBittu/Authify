# 📧 Email Verification System

A full-stack MERN application with user authentication and email verification functionality.

## 🌟 Features

### Frontend
- ✨ Modern, responsive React UI with beautiful gradient design
- 🔐 Secure user registration and login
- ✅ Email verification with visual feedback
- 🎨 Smooth animations and transitions
- 📱 Mobile-friendly responsive design
- 🛡️ Protected routes and JWT authentication

### Backend
- 🚀 RESTful API built with Express.js
- 🗄️ MongoDB database with Mongoose
- 📧 Email verification system using Nodemailer
- 🔒 Password hashing with bcrypt
- 🎫 JWT-based authentication
- ✉️ Gmail SMTP integration

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router DOM
- Vite
- Modern CSS with animations

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- Bcrypt
- Nodemailer
- Dotenv

## 📋 Prerequisites

Before you begin, ensure you have installed:
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- Gmail account for SMTP (with App Password enabled)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Task-9-3-26
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the following and update with your credentials:
```

Create `backend/.env`:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/Email_Verification_System
EMAIL=your-email@gmail.com
EMAIL_PASS=your-app-password
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

**Important: Gmail App Password**
1. Go to Google Account Security settings
2. Enable 2-Factor Authentication
3. Generate App Password for "Mail"
4. Use that 16-character password in `EMAIL_PASS`

```bash
# Start the backend server
npm run dev
```

Backend will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
# Open new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### 4. Start Using the Application

1. Open browser and go to `http://localhost:5173`
2. Click "Sign up here" to create an account
3. Fill in the registration form with valid details
4. Check your email for verification link
5. Click the verification link
6. Login with your credentials
7. Access the dashboard

## 📁 Project Structure

```
Task-9-3-26/
├── backend/
│   ├── config/
│   │   └── db.config.js          # MongoDB connection
│   ├── controllers/
│   │   └── user.controller.js    # User logic (signup, login, verify)
│   ├── middleware/
│   │   └── auth.middleware.js    # JWT authentication middleware
│   ├── models/
│   │   └── user.model.js         # User schema
│   ├── routes/
│   │   └── users.route.js        # API routes
│   ├── utils/
│   │   └── sendEmail.js          # Email sending utility
│   ├── .env                      # Environment variables
│   ├── server.js                 # Express app entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Signup.jsx        # Registration page
    │   │   ├── Login.jsx         # Login page
    │   │   ├── Dashboard.jsx     # Protected dashboard
    │   │   ├── VerifyEmail.jsx   # Email verification
    │   │   ├── Auth.css          # Auth pages styling
    │   │   └── Dashboard.css     # Dashboard styling
    │   ├── App.jsx               # Main app with routing
    │   ├── App.css               # Global styles
    │   ├── index.css             # Base CSS
    │   └── main.jsx              # Entry point
    ├── index.html
    └── package.json
```

## 🔗 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/auth/` | Home route | No |
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/verify/:token` | Verify email | No |
| GET | `/api/auth/dashboard` | Get dashboard data | Yes |

## 🔐 Password Requirements

Passwords must contain:
- Minimum 8 characters
- At least 1 uppercase letter (A-Z)
- At least 1 lowercase letter (a-z)
- At least 1 number (0-9)
- At least 1 special character (@$!%*?&#)

Example valid password: `MyPass123!`

## 🎯 User Flow

### Registration Flow
1. User visits `/signup`
2. Fills registration form
3. Frontend validates all fields
4. Password is hashed with bcrypt
5. Verification token generated (crypto)
6. User saved to MongoDB
7. Verification email sent
8. Success message shown
9. Auto-redirect to login

### Verification Flow
1. User receives email
2. Clicks verification link
3. Redirects to `/verify/:token`
4. Frontend makes API call
5. Backend marks user as verified
6. Success message displayed
7. Auto-redirect to login

### Login Flow
1. User enters credentials
2. Backend validates email/password
3. Checks if email is verified
4. Generates JWT token
5. Token sent to frontend
6. Token stored in localStorage
7. Redirect to dashboard

### Dashboard Access
1. User navigates to `/dashboard`
2. Frontend checks for token
3. Token sent in Authorization header
4. Backend validates JWT
5. Dashboard data returned
6. User info displayed

## 🎨 Design Features

- **Purple Gradient Theme**: Modern purple color scheme
- **Card-based Layout**: Clean, organized UI
- **Form Validation**: Real-time error messages
- **Loading States**: Loading indicators during API calls
- **Success/Error Messages**: Visual feedback for all actions
- **Animations**: Smooth transitions and hover effects
- **Responsive Design**: Works on all devices

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
```
Solution: Ensure MongoDB is running
- Check: mongo --version
- Start: mongod
```

**Email Not Sending**
```
Solution: Verify Gmail App Password
1. Check EMAIL and EMAIL_PASS in .env
2. Ensure App Password is 16 characters (no spaces)
3. 2FA must be enabled on Gmail account
```

**Port Already in Use**
```
Solution: Kill process or change port
- Windows: netstat -ano | findstr :3000
- Kill: taskkill /PID <process-id> /F
```

### Frontend Issues

**Cannot Connect to Backend**
```
Solution: Check backend is running on port 3000
- Verify: http://localhost:3000/api/auth/
- Check CORS is enabled in backend
```

**Token Invalid/Expired**
```
Solution: Clear localStorage and login again
- Open DevTools > Application > Local Storage
- Clear all or remove 'token' key
- Login again
```

## 📊 Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String,
  password: String (required, hashed),
  isVerified: Boolean (default: false),
  verificationToken: String,
  timestamps: true
}
```

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token authentication
- ✅ Email verification required before login
- ✅ Protected API routes with middleware
- ✅ Input validation on both frontend and backend
- ✅ CORS configuration
- ✅ Environment variables for sensitive data

## 📝 Environment Variables

### Backend (.env)
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/Email_Verification_System
EMAIL=your-gmail@gmail.com
EMAIL_PASS=your-16-char-app-password
JWT_SECRET=your-secret-key-min-32-chars
```

### Frontend (optional)
```env
VITE_API_URL=http://localhost:3000
```

## 🧪 Testing

### Test Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "password": "Test123!@#"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!@#"
  }'
```

## 📦 NPM Scripts

### Backend
```bash
npm run dev     # Start with nodemon (auto-restart)
npm start       # Start server normally
```

### Frontend
```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
1. Set environment variables
2. Ensure MongoDB URI is production URL
3. Deploy from GitHub or CLI

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy `dist/` folder
3. Set environment variable for API URL

## 📄 License

This project is for educational purposes.

## 👨‍💻 Developer

Built as a complete email verification system demo.

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

## ⭐ Support

If you find this helpful, please give it a star!

---

**Happy Coding! 🎉**
