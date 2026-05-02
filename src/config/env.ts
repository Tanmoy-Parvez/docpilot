import dotenv from "dotenv";
dotenv.config();

const requiredEnv = ["PORT", "MONGO_URI", "OPENROUTER_API_KEY"] as const;

const missingEnv = requiredEnv.filter(
  (key) => !process.env[key] || process.env[key]?.trim() === "",
);

if (missingEnv.length > 0) {
  throw new Error(
    `Missing required environment variables:\n` +
      missingEnv.map((key) => ` - ${key}`).join("\n"),
  );
}

const env = {
  PORT: process.env.PORT!,
  MONGO_URI: process.env.MONGO_URI!,
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY!,
};

export default env;
