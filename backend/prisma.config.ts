// backend/prisma.config.ts
import { defineConfig } from "prisma/config";
import { config } from "dotenv";

// Explicitly load environment variables from .env file
config();

// Verify DATABASE_URL is set
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not set. Please check your .env file.");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
});