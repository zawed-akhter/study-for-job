import { env } from "@/config/env.js";
import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'


const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {

        // Get Authorization Header
        const authHeader = req.headers.authorization;

        if (!authHeader) return res.status(401).json({ success: false, message: "Authorization token missing" })

        // Extract Token
        const token = authHeader.split(" ")[1];
        if (!token) return res.status(401).json({ success: false, message: "Invalid token format" })

        // Verify token
        const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET as jwt.Secret) as any;
        const request = req as any;

        // Attach User to request
        request.user = {
            userId: decoded.userId,
            role: decoded.role,
        };

        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}

export default authMiddleware;