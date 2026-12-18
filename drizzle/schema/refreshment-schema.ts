import {index, integer, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {refreshmentType} from "@/drizzle/enums";
import { isNull } from "drizzle-orm";

export const refreshment = pgTable("refreshment", {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    type: refreshmentType().notNull(),
    sku: text().notNull(),
    stock: integer().notNull(),
    price: integer().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("refreshment_name_uidx").on(t.name).where(isNull(t.deletedAt)),
        uniqueIndex("refreshment_sku_uidx").on(t.sku).where(isNull(t.deletedAt)),
        index("refreshment_type_idx").on(t.type).where(isNull(t.deletedAt)),
        index("refreshment_created_at_idx").on(t.createdAt),
    ]);