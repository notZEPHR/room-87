import {index, integer, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {ageGroup} from "@/drizzle/enums";
import {isNull} from "drizzle-orm";

export const customer = pgTable("customer", {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    phone: text().notNull(),
    ageGroup: ageGroup("age_group").notNull(),
    visits: integer().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("customer_phone_uidx").on(t.phone).where(isNull(t.deletedAt)),
        index("customer_created_at_idx").on(t.createdAt),
    ]);