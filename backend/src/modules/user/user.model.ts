import mongoose, { Schema } from "mongoose";

import { UserRole } from "./user.types.js";

export interface IUser extends Document {
    name: string;

    email: string;

    password: string;

    role: UserRole;

    isEmailVerified: boolean;

    otp?: string;

    otpExpiry?: Date;

    forgotPasswordOtp?: string;

    forgotPasswordOtpExpiry?: Date;

    refreshToken : string;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,

            required: true,

            trim: true,
        },

        email: {
            type: String,

            required: true,

            unique: true,

            lowercase: true,

            trim: true,
        },

        password: {
            type: String,

            required: true,

            minlength: 6,

            select: false,
        },

        role: {
            type: String,

            enum: Object.values(UserRole),

            default: UserRole.STUDENT,
        },

        isEmailVerified: {
            type: Boolean,

            default: false,
        },

        otp: {
            type: String,
        },

        otpExpiry: {
            type: Date,
        },

        forgotPasswordOtp: {
            type: String,
        },

        forgotPasswordOtpExpiry: {
            type: Date,
        },
        refreshToken: {
            type: String,
        },
    },

    {
        timestamps: true,
    }
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;