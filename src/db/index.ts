import { BetterSQLite3Database, drizzle } from "drizzle-orm/better-sqlite3";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";
import "dotenv/config";
import Database from "better-sqlite3";

const envSchema = z.object({
  DB_FILE_NAME: z.string().min(1),
});

const globalDb = globalThis as unknown as { __db?: BetterSQLite3Database };

type Options = z.infer<typeof envSchema>;

export function database(options?: Options) {
  try {
    const parsed = envSchema.parse(options ?? process.env);

    if (!globalDb.__db) {
      const sqlite = Database(process.env.DB_FILE_NAME);

      globalDb.__db = drizzle({ client: sqlite }) as BetterSQLite3Database;
    }

    return globalDb.__db;
  } catch (err) {
    if (err instanceof z.ZodError) throw fromZodError(err);
    throw err;
  }
}
