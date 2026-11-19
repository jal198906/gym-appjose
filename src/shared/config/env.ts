import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DB_HOST: z.string().default("localhost"),
  DB_PORT: z.coerce.number().int().positive().default(5432),
  DB_NAME: z.string().default("gym_db"),
  DB_USER: z.string().default("postgres"),
  DB_PASSWORD: z.string().default("postgres"),
  PORT: z.coerce.number().int().positive().default(3000),
  JWT_ACCESS_SECRET: z.string().default("clave_secreta_jwt_para_desarrollo_local_gym_2026"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Variables de entorno inválidas:", parsed.error.flatten().fieldErrors);
  throw new Error("Configuración de entorno inválida");
}

const vars = parsed.data;

export const env = {
  ...vars,
  DATABASE_URL: `postgresql://${vars.DB_USER}:${vars.DB_PASSWORD}@${vars.DB_HOST}:${vars.DB_PORT}/${vars.DB_NAME}?schema=public`,
};
