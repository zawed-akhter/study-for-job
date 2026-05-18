import mongoose, { Schema, Document } from "mongoose";
import { CourseLevel, CourseStatus } from "./course.types.js";


export interface ICourse extends Document {
    title: string;
    subtitle?: string;
    description: string;
    thumbnail: string;
    trailerVideo?: string;
    slug: string;
    teacher: mongoose.Types.ObjectId;
    category?: mongoose.Types.ObjectId;
    language: string;
    level: CourseLevel;
    price: number;
    discountPrice?: number;
    isFree: boolean;
    requirements: string[];
    benefits: string[];
    tags: string[];
    durationInHours?: number;
    totalLectures: number;
    totalStudents: number;
    averageRating: number;
    totalReviews: number;
    status: CourseStatus;
    isPublished: boolean;
    isFeatured: boolean;
    isActive: boolean;
}


const courseSchema = new Schema<ICourse>(
    {
        // Basic Information
        title: {
            type: String,
            required: true,
            trim: true,
        },
        subtitle: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        thumbnail: {
            type: String,
            required: true,
        },
        trailerVideo: {
            type: String,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        // Teahcer & Category
        teacher: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category"
        },

        // Course Details
        language: {
            type: String,
            default: "English",
        },
        level: {
            type: String,
            enum: Object.values(CourseLevel),
            default: CourseLevel.BEGINNER,
        },

        // Pricing
        price: {
            type: Number,
            default: 0,
        },
        discountPrice: {
            type: Number,
        },
        isFree: {
            type: Boolean,
            default: false,
        },

        // Requirements & Benefits
        requirements: [
            {
                type: String
            }
        ],
        benefits: [
            {
                type: String,
            }
        ],
        tags: [
            {
                type: String,
            }
        ],

        // Course Statistics
        durationInHours: {
            type: Number,
            default: 0
        },
        totalLectures: {
            type: Number,
            default: 0,
        },
        totalStudents: {
            type: Number,
            default: 0,
        },
        averageRating: {
            type: Number,
            default: 0,
        },
        totalReviews: {
            type: Number,
            default: 0,
        },

        // Course Status
        status: {
            type: String,
            enum: Object.values(CourseStatus),
            default: CourseStatus.DRAFT,
        },
        isPublished: {
            type: Boolean,
            default: false,
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
)


courseSchema.index({ slug: 1 })
courseSchema.index({ teacher: 1 })
courseSchema.index({ category: 1 })
courseSchema.index({ status: 1 })

const Course = mongoose.model<ICourse>("Course", courseSchema)

export default Course