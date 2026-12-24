import {boolean, index, pgTable, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {notification} from "@/drizzle/schema/notification-schema";
import {user} from "@/drizzle/schema/user-schema";

export const userNotification = pgTable("user_notification", {
    id: uuid().defaultRandom().primaryKey(),
    notificationId: uuid("notification_id").references(() => notification.id, { onDelete: "cascade" }).notNull(),
    userId: uuid("user_id").references(() => user.id, { onDelete: "set null" }).notNull(),
    read: boolean().default(false).notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    dismissedAt: timestamp("dismissed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().$onUpdate(() => new Date()).notNull(),
}, (t) => [
    index("user_notification_user_id_idx").on(t.userId),
    index("user_notification_notification_id_idx").on(t.notificationId),
    uniqueIndex("userNotification_user_notification_uidx").on(t.userId, t.notificationId),
    index("user_notification_user_id_read_idx").on(t.userId, t.read),
])