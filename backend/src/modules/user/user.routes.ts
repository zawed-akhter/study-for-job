import { Router } from "express";
import userController from "./user.controller.js";
import authMiddleware from "@/common/middleware/auth.middleware.js";
import roleMiddleware from "@/common/middleware/role.middleware.js";
import { UserRole } from "./user.types.js";

const router = Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/verify-otp", userController.verifyOtp);
router.post("/refresh-token", userController.refreshToken);
router.post("/logout", userController.logout);
router.post("/forgot-password", userController.forgotPassword);
router.post("/verify-forgot-otp", userController.verifyForgotPasswordOtp);
router.post("/reset-password", userController.resetPassword);
router.post("/google-login", userController.googleLogin);

router.post("/create-admin", authMiddleware, roleMiddleware(UserRole.SUPER_ADMIN), userController.createAdmin);

router.post("/create-teacher", authMiddleware, roleMiddleware(UserRole.SUPER_ADMIN, UserRole.ADMIN), userController.createTeacher);

export default router;