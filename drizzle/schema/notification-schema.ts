import {index, pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {notificationType} from "@/drizzle/enums";
import {user} from "@/drizzle/schema/user-schema";

export const notification = pgTable("notification", {
    id: uuid().primaryKey().defaultRandom(),
    type: notificationType().notNull(),
    href: text().notNull(),
    message: text().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
},
    (t) => [
        index("notification_created_at_idx").on(t.createdAt),
        index("notification_created_by_idx").on(t.createdBy),
    ])