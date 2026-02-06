import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
    PORT: z.string().transform(Number).default("3000"),
    DATABASE_URL: z.string().min(5, "DATABASE_URL is required"),
    NODE_ENV: z.enum(["dev", "prod", "test"], {
        message: "NODE_ENV deve ser 'dev', 'prod' ou 'test'"
    }).default("dev"),
})

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
    console.error("Variaveis de amhiente INVALIDAS!");
    process.exit(1);;
}

export const env = _env.data;