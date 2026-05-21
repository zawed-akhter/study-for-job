import { Request, Response } from "express"
import userServices from "./user.services.js"
import { env } from "@/config/env.js";


const register = async (req: Request, res: Response) => {

    try {

        const { name, email, password, role, } = req.body;

        //--------------------------------------------------------------------------
        // Required Fields Validation
        //--------------------------------------------------------------------------
        if (!name) return res.status(400).json({ success: false, message: "Name is required" })
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!password) return res.status(400).json({ success: false, message: "Password is required" })

        //--------------------------------------------------------------------------
        // Email Format validation
        //--------------------------------------------------------------------------
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return res.status(400).json({ success: false, message: "Invalid email format", })

        //--------------------------------------------------------------------------
        // Password length required
        //--------------------------------------------------------------------------
        if (password.length < 6) return res.status(400).json({ success: false, message: "Password must be at least 6 characters" })


        //--------------------------------------------------------------------------
        // Create user
        //--------------------------------------------------------------------------
        const result = await userServices.registerUser(req.body);

        res.status(201).json({ success: true, message: "User registered successfully", data: result })
    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong" })
    }
}

const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        // Required fields validation
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!password) return res.status(400).json({ success: false, message: "Password is required" })

        // Login User
        const result = await userServices.loginUser(email, password);

        // Set refresh token in Cookies
        res.cookie("refreshToken", result.refreshToken, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        // Send Response
        res.status(200).json({ success: true, message: "Login successful", data: { accessToken: result.accessToken, user: result.user } });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
};


const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;

        // validation
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!otp) return res.status(400).json({ success: false, message: "Otp is required" })

        // Verify otp
        await userServices.verifyOtp(email, otp)

        res.status(200).json({ success: true, message: "Email verified successfully", });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong" })

    }
}


const refreshToken = async (req: Request, res: Response) => {
    try {

        const refreshToken = req.cookies.refreshToken;

        const result = await userServices.refreshAccessToken(refreshToken);

        res.status(200).json({ success: true, message: "Access token refreshed", data: result, });


    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}


const logout = async (req: Request, res: Response) => {
    try {
        const userId = req.body.userId;

        await userServices.logoutUser(userId);

        res.clearCookie("refreshToken");

        res.status(200).json({ success: true, message: "Logged out successfully", });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
};

const googleLogin = async (req: Request, res: Response) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ success: false, message: "Google token is required" });

        const result = await userServices.googleLoginUser(token);

        res.cookie("refreshToken", result.refreshToken, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({ success: true, message: "Google login successful", data: { accessToken: result.accessToken, user: result.user } });
    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
};

const forgotPassword = async (req: Request, res: Response) => {
    try {

        const { email } = req.body;

        if (!email) return res.status(400).json({ success: false, message: "Email is required" })

        await userServices.forgotPassword(email); // Otp send

        res.status(200).json({ success: true, message: "Forgot password OTP sent successfully" })

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}


const verifyForgotPasswordOtp = async (req: Request, res: Response) => {
    try {

        const { email, otp } = req.body;

        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!otp) return res.status(400).json({ success: false, message: "OTP is required" })

        await userServices.verifyForgotPasswordOtp(email, otp);

        res.status(200).json({ success: true, message: "OTP verified successfully" });

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}


const resetPassword = async (req: Request, res: Response) => {
    try {

        const { email, otp, newPassword } = req.body;

        // Required fields validation
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!otp) return res.status(400).json({ success: false, message: "OTP is required" })
        if (!newPassword) return res.status(400).json({ success: false, message: "New Password is required" })

        // New password length check
        if (newPassword.length < 6) return res.status(400).json({ success: false, message: "Password must be at least 6 characters" })

        await userServices.resetPassword(email, otp, newPassword);

        res.status(200).json({ success: true, message: "Password reset successfully" })

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}

const createAdmin = async (req: Request, res: Response) => {
    try {

        const { name, email, password } = req.body;

        // Required fiels validation 
        if (!name) return res.status(400).json({ success: false, message: "Name is required" })
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!password) return res.status(400).json({ success: false, message: "Password is required" })

        // Create Admin
        const admin = await userServices.createAdmin({ name, email, password })

        res.status(201).json({ success: true, message: "Admin created successfully", data: admin })

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}

const createTeacher = async (req: Request, res: Response) => {
    try {

        const { name, email, password } = req.body;

        // Required fiels validation 
        if (!name) return res.status(400).json({ success: false, message: "Name is required" })
        if (!email) return res.status(400).json({ success: false, message: "Email is required" })
        if (!password) return res.status(400).json({ success: false, message: "Password is required" })

        // Create Admin
        const teacher = await userServices.createTeacher({ name, email, password })

        res.status(201).json({ success: true, message: "Teacher created successfully", data: teacher })

    } catch (error: any) {
        res.status(error.statusCode || 500).json({ success: false, message: error.message || "Something went wrong", });
    }
}


export default { register, login, verifyOtp, refreshToken, logout, googleLogin, forgotPassword, verifyForgotPasswordOtp, resetPassword, createAdmin, createTeacher }