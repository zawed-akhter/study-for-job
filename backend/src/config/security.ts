import rateLimit from "express-rate-limit";
import cors from 'cors'
import mongoSanitize from 'express-mongo-sanitize'

/*
|--------------------------------------------------------------------------
| Rate Limiter
|--------------------------------------------------------------------------
*/
export const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: "Too many requests from this IP. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false,
})


/*
|--------------------------------------------------------------------------
| CORS Config
|--------------------------------------------------------------------------
*/
export const corsOptions = cors({
    origin: ["http://localhost:3000"],

    credentials: true,
});


/*
|--------------------------------------------------------------------------
| Mongo Sanitize
|--------------------------------------------------------------------------
*/
export const mongoSanitizeMiddleware = mongoSanitize();