import {index, integer, pgTable, timestamp, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {gamePackages} from "@/drizzle/enums";

export const packages = pgTable("packages", {
    id: uuid().defaultRandom().primaryKey(),
    type: gamePackages().notNull(),
    duration: integer().notNull(),
    price: integer().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        index("game_package_idx").on(t.type),
    ]);