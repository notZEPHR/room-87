import {index, pgTable, timestamp, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {customer} from "@/drizzle/schema/customer-schema";
import {isNull} from "drizzle-orm";

export const gameSession = pgTable("game_session", {
    id: uuid().defaultRandom().primaryKey(),
    customerId: uuid("customer_id").references(() => customer.id),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("game_session_customer_idx").on(t.customerId).where(isNull(t.deletedAt)),
        index("game_session_started_at_idx").on(t.startedAt).where(isNull(t.deletedAt)),
    ]);