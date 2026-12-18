import {date, index, integer, pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {expenseType} from "@/drizzle/enums";
import {isNull} from "drizzle-orm";

export const expense = pgTable("expense", {
    id: uuid().defaultRandom().primaryKey(),
    type: expenseType().notNull(),
    date: date().notNull(),
    receiver: text(),
    amount: integer().notNull(),
    description: text(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("expense_date_idx").on(t.type, t.date).where(isNull(t.deletedAt)),
    ]);