import app from './app.js'
import { env } from "./config/env.js"
import connectDB from './config/db.js'
import logger from './config/logger.js'
import seedSuperAdmin from './database/seeds/superAdmin.seed.js'



const startServer = async () => {
    try {
        await connectDB();

        // await seedSuperAdmin();

        app.listen(env.PORT, () => {
            logger.info(`Server running on Port ${env.PORT}`)
        })

    } catch (error) {
        logger.error(error)
        process.exit(1)
    }
}

startServer()