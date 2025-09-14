import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({
  path: [".env.development", ".env"],
});

const envSchema = z.object({
  APP_PORT: z.coerce.number().default(3001),
});

export const env = envSchema.safeParse(process.env);
if (env.error) {
  console.error("❌ Invalid environment variables:", env.error);
  throw new Error("Invalid environment variables");
}

export default env.data!;
