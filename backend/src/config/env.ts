import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = [
  "PORT",
  "NODE_ENV",
  "MONGODB_URI",
];

requiredEnvVariables.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(
      `Missing required environment variable: ${key}`
    );
  }
});

export const env = {
  PORT: process.env.PORT || 5000,

  NODE_ENV: process.env.NODE_ENV || "development",

  MONGODB_URI: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/skillgrow",

  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string,

  JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES as string,

  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,

  JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES as string,

  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",

  EMAIL_USER: process.env.EMAIL_USER || "",

  EMAIL_PASS: process.env.EMAIL_PASS || "",
};