import { Request, Response, NextFunction } from "express";

import ApiError from "../errors/ApiError.js";

const globalErrorHandler = (err: ApiError, _req: Request, res: Response, _next: NextFunction) => {
    const statusCode = err.statusCode || 500;

    const message = err.message || "Something went wrong";

    return res.status(statusCode).json({
        success: false,

        message,

        errors: err.errors || [],

        stack:
            process.env.NODE_ENV === "development"
                ? err.stack
                : undefined,
    });
};

export default globalErrorHandler;