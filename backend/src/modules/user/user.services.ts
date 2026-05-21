import ApiError from "@/common/errors/ApiError.js";
import userRepository from "./user.repository.js"
import bcrypt from "bcryptjs";
import { UserRole } from "./user.types.js";
import { generateAccessToken, generateRefreshToken } from "@/common/utils/jwt.js";
import sendEmail from "@/common/utils/sendEmail.js";
import jwt from "jsonwebtoken"
import { env } from "@/config/env.js";



export const registerUser = async (payload: any) => {


    const existingUser = await userRepository.findUserWithoutPassword(payload.email);

    if (existingUser) {
        throw new ApiError(400, "User Already exists")
    }

    //--------------------------------------------------------------------------
    // Hash Password
    //--------------------------------------------------------------------------
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    //--------------------------------------------------------------------------
    // Generate OTP
    //--------------------------------------------------------------------------
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)

    //--------------------------------------------------------------------------
    // Create User
    //--------------------------------------------------------------------------
    const user = await userRepository.createUser({ ...payload, password: hashedPassword, otp, otpExpiry, role: UserRole.STUDENT })

    await sendEmail({
        to: user.email,

        subject: "Verify Your Email",

        html: `
    <h2>Email Verification OTP</h2>

    <p>Your OTP is:</p>

    <h1>${otp}</h1>

    <p>This OTP will expire in 10 minutes.</p>
  `,
    });

    return { user, otp };
}

const loginUser = async (email: string, password: string) => {
    const user = await userRepository.findUserByEmail(email);

    if (!user) {
        throw new ApiError(401, "Invalid credentials")
    }

    //--------------------------------------------------------------------------
    // Compase Password
    //--------------------------------------------------------------------------
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new ApiError(401, "Invalid credentials")
    }

    //--------------------------------------------------------------------------
    // Email Verification 
    //--------------------------------------------------------------------------
    if (!user.isEmailVerified) {
        throw new ApiError(401, "Please verify your email first")
    }

    //--------------------------------------------------------------------------
    // Generate Access Token
    //--------------------------------------------------------------------------
    const accessToken = generateAccessToken({ userId: user._id.toString(), role: user.role });

    // Generate Refresh Token
    const refreshToken = generateRefreshToken({ userId: user._id.toString(), role: user.role })

    // Save refresh token
    await userRepository.updateRefreshToken(user._id.toString(), refreshToken);

    return {
        accessToken, refreshToken, user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}

const verifyOtp = async (email: string, otp: string) => {
    const user = await userRepository.findUserByEmailOnly(email)

    if (!user) throw new ApiError(404, "User not found")

    // Check Otp
    if (user.otp !== otp) throw new ApiError(400, "Invalid Otp");

    // Check Expiry
    if (!user.otpExpiry || user.otpExpiry < new Date()) throw new ApiError(400, "Otp expired")

    // Otp Verify
    user.isEmailVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await userRepository.saveUser(user)

    return user;
}

const refreshAccessToken = async (refreshToken: string) => {
    if (!refreshToken) throw new ApiError(401, "Refresh token missing");

    // Verify Refresh Token
    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as any;

    // Find User
    const user = await userRepository.findUserById(decoded.userId)

    if (!user) throw new ApiError(401, "User not found");

    // Match refresh token
    if (user.refreshToken !== refreshToken) throw new ApiError(401, "Invalid refresh token")

    // Generate New Access token
    const newAccessToken = generateAccessToken({ userId: user._id.toString(), role: user.role });

    return { accessToken: newAccessToken }
}

const logoutUser = async (userId: string) => {
    await userRepository.updateRefreshToken(userId, "");
};

// Otp send
const forgotPassword = async (email: string) => {
    // Find User
    const user = await userRepository.findUserWithoutPassword(email);

    if (!user) throw new ApiError(404, "User not found");

    // Generate Otp
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)


    // Save Otp
    await userRepository.updateUser(user._id.toString(), { forgotPasswordOtp: otp, forgotPasswordOtpExpiry: otpExpiry })

    // Send Mail
    await sendEmail({
        to: user.email,

        subject: "Forgot Password OTP",

        html: `<h2>Reset Password OTP</h2>
                <p>Your OTP is:</p>
                 <h1>${otp}</h1>
                <p>This OTP will expire in 10 minutes.</p>`,
    });


    return true;

}

const verifyForgotPasswordOtp = async (email: string, otp: string) => {
    const user = await userRepository.findUserWithoutPassword(email);

    if (!user) throw new ApiError(404, "User not found");


    // Check Otp
    if (user.forgotPasswordOtp !== otp) throw new ApiError(400, "Invalid OTP");


    // Check Expiry
    if (!user.forgotPasswordOtpExpiry || user.forgotPasswordOtpExpiry < new Date()) throw new ApiError(400, "OTP expired");

    return true;
};

const resetPassword = async (email: string, otp: string, newPassword: string) => {
    const user = await userRepository.findUserByEmail(email);

    if (!user) throw new ApiError(404, "User not found")

    // Check Otp
    if (user.forgotPasswordOtp !== otp) throw new ApiError(400, "Invalid OTP");

    // Check Otp Expiry
    if (!user.forgotPasswordOtpExpiry || user.forgotPasswordOtpExpiry < new Date()) throw new ApiError(400, "OTP Expired ")

    // Hash Password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update New Password
    await userRepository.updateUser(user._id.toString(), { password: hashedPassword, forgotPasswordOtp: undefined, forgotPasswordOtpExpiry: undefined })

    return true;

}

const googleLoginUser = async (token: string) => {
    const googleClientId = env.GOOGLE_CLIENT_ID;
    if (!googleClientId) throw new ApiError(500, "Google client id is not configured");

    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${token}`);
    if (!response.ok) throw new ApiError(400, "Invalid Google token");

    const profile = await response.json() as any;
    if (profile.aud !== googleClientId) throw new ApiError(401, "Google token audience mismatch");
    if (profile.email_verified !== "true" && profile.email_verified !== true) throw new ApiError(401, "Google email not verified");

    const email = profile.email;
    const name = profile.name || email.split("@")[0];

    let user = await userRepository.findUserWithoutPassword(email);
    if (!user) {
        const randomPassword = Math.random().toString(36).slice(-10);
        const hashedPassword = await bcrypt.hash(randomPassword, 10);

        user = await userRepository.createUser({
            name,
            email,
            password: hashedPassword,
            role: UserRole.STUDENT,
            isEmailVerified: true,
        });
    } else if (!user.isEmailVerified) {
        user.isEmailVerified = true;
        await userRepository.saveUser(user);
    }

    const accessToken = generateAccessToken({ userId: user._id.toString(), role: user.role });
    const refreshToken = generateRefreshToken({ userId: user._id.toString(), role: user.role });
    await userRepository.updateRefreshToken(user._id.toString(), refreshToken);

    return {
        accessToken,
        refreshToken,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};

const createAdmin = async (payload: any) => {

    // Check existing user
    const existingUser = await userRepository.findUserWithoutPassword(payload.email)

    if (existingUser) throw new ApiError(400, "User already exists")

    // Hashed Password
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // Create Admin
    const admin = await userRepository.createUser({
        name: payload.name,
        email: payload.email,
        password: hashedPassword,
        role: UserRole.ADMIN,
        isEmailVerified: true,
    })

    return admin;
}

const createTeacher = async (payload: any) => {

    // Check Existing user
    const existingUser = await userRepository.findUserWithoutPassword(payload.email)
    if (existingUser) throw new ApiError(400, "User already exists")

    // Hashed Password
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    // Create Teacher
    const teacher = await userRepository.createUser({
        name: payload.name,
        email: payload.email,
        password: hashedPassword,
        role: UserRole.TEACHER,
        isEmailVerified: true,
    })

    return teacher
}



export default { registerUser, loginUser, verifyOtp, refreshAccessToken, logoutUser, forgotPassword, verifyForgotPasswordOtp, resetPassword, googleLoginUser, createAdmin, createTeacher }