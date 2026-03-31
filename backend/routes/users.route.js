import express from 'express';
import {signupController, verifyEmailController, loginController, dashboardController, logoutController} from '../controllers/user.controller.js';
import {authMiddleware} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/logout", authMiddleware, logoutController);

// Debug endpoint to check pending verifications
router.get("/debug/pending-verifications", async (req, res) => {
    try {
        const User = (await import('../models/user.model.js')).default;
        const pendingUsers = await User.find({ isVerified: false }).select('email verificationToken isVerified');
        return res.json({ count: pendingUsers.length, users: pendingUsers });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

router.get("/verify/:token", verifyEmailController);

router.get("/dashboard", authMiddleware, dashboardController);

export { router as userRoutes};