import {pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {consoles, stationStatus} from "@/drizzle/enums";
import {isNull} from "drizzle-orm";

export const station = pgTable("station", {
    id: uuid().defaultRandom().primaryKey(),
    name: text("name").notNull(),
    console: consoles().notNull(),
    status: stationStatus("status").notNull().default("available"),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("station_name_uidx").on(t.name).where(isNull(t.deletedAt)),
    ]);