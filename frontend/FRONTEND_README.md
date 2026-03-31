# Email Verification System - Frontend

A modern, responsive React application with user authentication and email verification.

## 🚀 Features

- **User Registration** with comprehensive validation
  - Name, Email, Phone, Password fields
  - Password strength requirements (alphanumeric + special characters)
  - Privacy policy acknowledgement checkbox
  
- **User Login** with email and password
  - Remember me option
  - Secure JWT token-based authentication
  
- **Email Verification**
  - Beautiful verification page with status indicators
  - Automatic redirect after verification
  
- **Protected Dashboard**
  - Accessible only to authenticated users
  - Clean, modern UI with account status
  
- **Responsive Design**
  - Works seamlessly on desktop, tablet, and mobile devices
  - Smooth animations and transitions

## 🛠️ Tech Stack

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Modern CSS** - Custom styling with gradients and animations

## 📦 Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Signup.jsx          # User registration page
│   │   ├── Login.jsx           # User login page
│   │   ├── Dashboard.jsx       # Protected dashboard
│   │   ├── VerifyEmail.jsx     # Email verification page
│   │   ├── Auth.css            # Styles for auth pages
│   │   └── Dashboard.css       # Dashboard styles
│   ├── App.jsx                 # Main app component with routing
│   ├── App.css                 # Global app styles
│   ├── index.css               # Base CSS reset and variables
│   └── main.jsx                # App entry point
├── public/                     # Static assets
├── index.html                  # HTML template
└── package.json                # Dependencies and scripts
```

## 🎨 Pages

### 1. Signup Page (`/signup`)
- Full name input
- Email address (validated format)
- Phone number (10 digits)
- Password with requirements:
  - Minimum 8 characters
  - At least 1 uppercase letter
  - At least 1 lowercase letter
  - At least 1 number
  - At least 1 special character (@$!%*?&#)
- Confirm password field
- Privacy policy checkbox (required)
- Real-time validation with error messages

### 2. Login Page (`/login`)
- Email address input
- Password input
- Remember me checkbox
- Forgot password link (placeholder)
- Link to signup page

### 3. Email Verification (`/verify/:token`)
- Automatic verification on page load
- Loading spinner during verification
- Success/error status with icons
- Automatic redirect to login on success

### 4. Dashboard (`/dashboard`)
- Welcome message
- Account status cards
- Statistics grid
- Logout functionality
- Protected route (requires authentication)

## 🔐 Authentication Flow

1. **Signup**
   - User fills registration form
   - Frontend validates all fields
   - POST request to `/api/auth/signup`
   - Success message displayed
   - Verification email sent
   - Auto-redirect to login after 3 seconds

2. **Email Verification**
   - User clicks link in email
   - Redirects to `/verify/:token`
   - Frontend makes GET request to `/api/auth/verify/:token`
   - Backend marks email as verified
   - Success message shown
   - Auto-redirect to login

3. **Login**
   - User enters credentials
   - POST request to `/api/auth/login`
   - JWT token received and stored in localStorage
   - Redirect to dashboard

4. **Dashboard Access**
   - Check for token in localStorage
   - Include token in Authorization header
   - If invalid/missing, redirect to login
   - Display user information

## 🎯 API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/verify/:token` | Verify email |
| GET | `/api/auth/dashboard` | Get dashboard data |

## 🎨 Styling

The application features:
- **Color Scheme**: Purple gradient theme (#667eea to #764ba2)
- **Modern UI**: Clean cards with shadows and rounded corners
- **Animations**: Smooth slide-ups, fade-ins, and hover effects
- **Responsive**: Mobile-first approach with breakpoints
- **Typography**: System fonts for fast loading

## 🚦 Running the Application

### Development Mode

```bash
npm run dev
```

Starts Vite dev server with hot module replacement.

### Production Build

```bash
npm run build
```

Creates optimized production build in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing.

## 🔧 Configuration

### Environment Variables

If needed, create `.env` file in frontend root:

```env
VITE_API_URL=http://localhost:3000
```

Use in code:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
fetch(`${API_URL}/api/auth/signup`, ...);
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## ⚠️ Important Notes

1. **Backend Required**: This frontend requires the backend server running on `http://localhost:3000`
2. **Token Storage**: JWT tokens are stored in localStorage
3. **CORS**: Backend must allow CORS from frontend origin
4. **Email Service**: Backend must be configured with email service for verification

## 🐛 Common Issues

### Backend Connection Failed
- Ensure backend server is running on port 3000
- Check CORS configuration in backend
- Verify API endpoints are correct

### Email Not Received
- Check backend email configuration
- Verify EMAIL and EMAIL_PASS in backend .env
- Check spam/junk folder

### Token Errors
- Clear localStorage: `localStorage.clear()`
- Login again to get new token
- Check JWT_SECRET is set in backend

## 📄 License

This project is part of an email verification system.

## 👨‍💻 Development

Built with ❤️ using React and modern web technologies.
