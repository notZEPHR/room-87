import {pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {roles} from "@/drizzle/enums";

export const user = pgTable("user", {
  id: uuid().defaultRandom().primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text().unique().notNull(),
  role: roles().notNull(),
  store: text().default("Room 87").notNull(),
  phone: text(),
  image: text(),
  passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
});