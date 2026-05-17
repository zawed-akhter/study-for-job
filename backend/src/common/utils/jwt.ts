import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

interface JwtPayload {
    userId: string;
    role: string;
}

// Generate Access Token
export const generateAccessToken = (payload: JwtPayload) => {
    return jwt.sign(
        payload,
        env.JWT_ACCESS_SECRET,
        {
            expiresIn: env.JWT_ACCESS_EXPIRES,
        }
    );
};

// Generate Refresh Token
export const generateRefreshToken = (payload: JwtPayload) => {
    return jwt.sign(
        payload,
        env.JWT_REFRESH_SECRET,
        {
            expiresIn: env.JWT_REFRESH_EXPIRES
        }

    )
}