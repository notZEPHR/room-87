import { jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { roles } from "@/drizzle/enums";
import type { RolePermissions } from "@/lib/permissions/catalog";
import {user} from "@/drizzle/schema/user-schema";
import { isNull } from "drizzle-orm";

export const role = pgTable("role", {
    id: uuid().defaultRandom().primaryKey(),
    slug: roles().notNull().unique(),
    name: text().notNull(),
    description: text(),
    permissions: jsonb().$type<RolePermissions>().notNull().default({}),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("role_slug_uidx").on(t.slug).where(isNull(t.deletedAt)),
    ]);