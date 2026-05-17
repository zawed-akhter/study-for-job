import express from 'express'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import hpp from 'hpp'
import globalErrorHandler from './common/middleware/error.middleware.js'
import notFoundHandler from './common/middleware/notFound.middleware.js'
import { corsOptions, mongoSanitizeMiddleware, rateLimiter } from './config/security.js'
import userRoutes from "./modules/user/user.routes.js";



const app = express()

/*
|--------------------------------------------------------------------------
| Security Middlewares
|--------------------------------------------------------------------------
*/
app.use(helmet());
app.use(corsOptions);
app.use(rateLimiter);
app.use(hpp());
app.use(mongoSanitizeMiddleware);


/*
|--------------------------------------------------------------------------
| Body Parsers
|--------------------------------------------------------------------------
*/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());


/*
|--------------------------------------------------------------------------
| Health Check Route
|--------------------------------------------------------------------------
*/
app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello Digitals Daddy",
    });
});

//--------------------------------------------------------------------------
// User Routes
//--------------------------------------------------------------------------
app.use("/api/v1/users", userRoutes);


/*
|--------------------------------------------------------------------------
| 404 Handler
|--------------------------------------------------------------------------
*/
app.use(notFoundHandler)


/*
|--------------------------------------------------------------------------
| Global Error Handler
|--------------------------------------------------------------------------
*/
app.use(globalErrorHandler)



export default app;


