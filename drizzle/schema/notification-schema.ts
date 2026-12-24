import {index, pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {notificationType} from "@/drizzle/enums";

export const notification = pgTable("notification", {
    id: uuid().primaryKey().defaultRandom(),
    type: notificationType().notNull(),
    message: text().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
},
    (t) => [
        index("notification_created_at_idx").on(t.createdAt)
    ])