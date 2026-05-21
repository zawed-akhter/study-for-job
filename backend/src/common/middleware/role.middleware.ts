import { Request, Response, NextFunction } from "express";
import { UserRole } from "../../modules/user/user.types.js";

const roleMiddleware = (...allowedRoles: UserRole[]) => (req: Request, res: Response, next: NextFunction) => {
    try {

        const request = req as any;

        // Check User
        if (!request.user) {
            return res.status(401).json({ success: false, message: "Unauthorized access" });
        }

        //  Check Role
        if (!allowedRoles.includes(request.user.role)) return res.status(403).json({ success: false, message: "Access denied" });

        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: "Something went wrong" });
    }
};

export default roleMiddleware;