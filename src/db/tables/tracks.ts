import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import type z from "zod";

const TABLE_NAME = "tracks";

export const tracks = sqliteTable("tracks", {
  // identifier
  _idx: int().primaryKey({ autoIncrement: true }),

  // meta
  _table: text("_table").notNull().default(TABLE_NAME),

  // data
  path: text().unique().notNull(),
});

export const trackInputSchema = createInsertSchema(tracks);
export type NewTrack = z.input<typeof trackInputSchema>;

export type Track = typeof tracks.$inferInsert;
