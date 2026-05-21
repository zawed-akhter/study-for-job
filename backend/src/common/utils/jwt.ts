import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { env } from "../../config/env.js";

interface JwtPayload {
    userId: string;
    role: string;
}

// Generate Access Token
export const generateAccessToken = (payload: JwtPayload) => {
    const secret: Secret = env.JWT_ACCESS_SECRET as Secret;
    const options: SignOptions = {
        expiresIn: env.JWT_ACCESS_EXPIRES as unknown as SignOptions["expiresIn"],
    };

    return jwt.sign(payload, secret, options);
};

// Generate Refresh Token
export const generateRefreshToken = (payload: JwtPayload) => {
    const secret: Secret = env.JWT_REFRESH_SECRET as Secret;
    const options: SignOptions = {
        expiresIn: env.JWT_REFRESH_EXPIRES as unknown as SignOptions["expiresIn"],
    };

    return jwt.sign(payload, secret, options);
};