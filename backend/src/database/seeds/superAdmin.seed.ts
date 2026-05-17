import bcrypt from "bcryptjs";
import User from "../../modules/user/user.model.js";
import { UserRole } from "../../modules/user/user.types.js";
import logger from "../../config/logger.js";

const seedSuperAdmin = async () => {
    try {
        /*
        |--------------------------------------------------------------------------
        | Check Existing Super Admin
        |--------------------------------------------------------------------------
        */

        const existingSuperAdmin =
            await User.findOne({
                role: UserRole.SUPER_ADMIN,
            });

        if (existingSuperAdmin) {
            logger.info(
                "Super Admin already exists"
            );

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | Hash Password
        |--------------------------------------------------------------------------
        */

        const hashedPassword =
            await bcrypt.hash(
                "123456",
                10
            );

        /*
        |--------------------------------------------------------------------------
        | Create Super Admin
        |--------------------------------------------------------------------------
        */

        await User.create({
            name: "Super Admin",

            email:
                "sartaj9806@gmail.com",

            password: hashedPassword,

            role: UserRole.SUPER_ADMIN,

            isEmailVerified: true,
        });

        logger.info(
            "Super Admin created successfully"
        );
    } catch (error) {
        logger.error(error);
    }
};

export default seedSuperAdmin;