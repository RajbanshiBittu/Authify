import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import {userRoutes} from './routes/users.route.js';
import {connectDB} from './config/db.config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

// Debug: Verify environment variables are loaded
// console.log('Environment variables loaded:');
// console.log('PORT:', process.env.PORT);
// console.log('MONGO_URI:', process.env.MONGO_URI ? '✓ Set' : '✗ Missing');
// console.log('EMAIL:', process.env.EMAIL ? '✓ Set' : '✗ Missing');
// console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✓ Set' : '✗ Missing');
// console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✓ Set' : '✗ Missing');

const application = express();
const PORT = process.env.PORT || 3000;

connectDB();

// Enable CORS for frontend
application.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
}));

application.use(express.json());

// Log all incoming requests for debugging
application.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

application.use("/api/auth", userRoutes);

// 404 handler - must be after all routes
application.use((req, res) => {
    console.log(`404 - Route not found: ${req.method} ${req.url}`);
    res.status(404).json({ 
        error: 'Route not found', 
        method: req.method,
        url: req.url,
        availableRoutes: {
            auth: '/api/auth/*'
        }
    });
});

application.listen(process.env.PORT, () => {
    console.log(`Server is running at localhost:${PORT}`);
})