import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import hpp from 'hpp'
import globalErrorHandler from './common/middleware/error.middleware.js'
import notFoundHandler from './common/middleware/notFound.middleware.js'



const app = express()

/*
|--------------------------------------------------------------------------
| Global Middlewares
|--------------------------------------------------------------------------
*/

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(helmet())
app.use(compression())
app.use(cookieParser())
app.use(hpp())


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


