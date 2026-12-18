import {pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {user} from "@/drizzle/schema/user-schema";
import {genres} from "@/drizzle/enums";
import {isNull} from "drizzle-orm";

export const game = pgTable("game", {
    id: uuid().defaultRandom().primaryKey(),
    name: text("name").notNull(),
    genre: genres().notNull(),
    createdBy: uuid("created_by").references(() => user.id).notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    deletedBy: uuid("deleted_by").references(() => user.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("game_name_uidx").on(t.name).where(isNull(t.deletedAt)),
    ]);